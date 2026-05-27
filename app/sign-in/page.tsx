"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { insforge } from "@/lib/insforge";
import { useAuth } from "@/lib/auth-context";

export default function SignInPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);

    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");

    if (!email || !password) {
      setError("E-mail e senha são obrigatórios.");
      setPending(false);
      return;
    }

    const { data, error: authError } = await insforge.auth.signInWithPassword({
      email,
      password,
    });

    setPending(false);

    if (authError) {
      if (authError.statusCode === 403) {
        setError("E-mail não verificado. Verifique sua caixa de entrada.");
        return;
      }
      setError(authError.message ?? "Falha ao entrar.");
      return;
    }

    if (data?.user) {
      await refreshUser();
      router.push("/dashboard");
    } else {
      setError("Falha ao entrar. Nenhum usuário retornado.");
    }
  }

  async function handleOAuth(provider: string) {
    setError("");
    await insforge.auth.signInWithOAuth({
      provider: provider as "google" | "github",
      redirectTo: `${window.location.origin}/dashboard`,
    });
  }

  return (
    <div className="relative min-h-screen bg-[#030207] text-[#f8f7fa] font-sans overflow-hidden flex flex-col justify-between">
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none overflow-hidden opacity-70">
        <iframe
          src="https://my.spline.design/orb-kPsOin4mC7cdegkksLjDRhnr/"
          frameBorder="0"
          width="100%"
          height="100%"
          className="w-full h-full scale-105 border-0"
          style={{ border: "none" }}
        />
      </div>
      <div className="absolute inset-0 bg-grid-dots opacity-50 pointer-events-none z-[2]" />
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh] rounded-full bg-purple-900/10 blur-[130px] pointer-events-none z-[1]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vh] rounded-full bg-purple-950/15 blur-[120px] pointer-events-none z-[1]" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[55vw] h-[55vh] rounded-full bg-purple-800/15 blur-[140px] pointer-events-none z-[1]" />

      <main className="relative flex-1 w-full flex items-center justify-center z-10 px-6">
        <div className="w-full max-w-md">
          <div className="glass-panel p-8 md:p-10 rounded-3xl flex flex-col gap-8">
            <div className="text-center flex flex-col gap-2">
              <h1 className="text-3xl font-semibold tracking-tight text-white">
                Bem-vindo de volta
              </h1>
              <p className="text-zinc-400 text-sm font-light">
                Entre na sua conta Verdex
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-xs text-zinc-400 font-medium uppercase tracking-wider"
                >
                    E-mail
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="voce@exemplo.com"
                  className="w-full bg-[#0a0815]/60 border border-purple-500/25 px-4 py-3 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-sm tracking-wide transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="password"
                  className="text-xs text-zinc-400 font-medium uppercase tracking-wider"
                >
                    Senha
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  className="w-full bg-[#0a0815]/60 border border-purple-500/25 px-4 py-3 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-sm tracking-wide transition-all"
                />
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">
                  <p className="text-red-400 text-xs font-medium">{error}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={pending}
                className="glass-button-active w-full py-3.5 rounded-full text-sm font-semibold tracking-wide disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {pending ? "Entrando..." : "Entrar"}
              </button>
            </form>

            <div className="relative flex items-center gap-3">
              <div className="flex-1 h-[1px] bg-white/5" />
              <span className="text-xs text-zinc-500 font-medium">ou continue com</span>
              <div className="flex-1 h-[1px] bg-white/5" />
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => handleOAuth("google")}
                className="flex-1 flex items-center justify-center gap-2 glass-button-outline py-3 rounded-full text-sm font-semibold tracking-wide cursor-pointer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google
              </button>
              <button
                type="button"
                onClick={() => handleOAuth("github")}
                className="flex-1 flex items-center justify-center gap-2 glass-button-outline py-3 rounded-full text-sm font-semibold tracking-wide cursor-pointer"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                </svg>
                GitHub
              </button>
            </div>

            <p className="text-center text-xs text-zinc-500">
              Não tem uma conta?{" "}
              <Link
                href="/sign-up"
                className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
              >
                Cadastre-se
              </Link>
            </p>
          </div>
        </div>
      </main>

      <footer className="relative w-full z-10 py-8 flex flex-col items-center">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent z-0" />
        <div className="relative z-10 text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">
          Verdex Climate Labs © 2026
        </div>
      </footer>
    </div>
  );
}
