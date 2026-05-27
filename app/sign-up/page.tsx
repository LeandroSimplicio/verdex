"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { insforge } from "@/lib/insforge";
import { useAuth } from "@/lib/auth-context";
import { resendCode } from "@/app/auth/actions";

type Step = "signup" | "verify";

export default function SignUpPage() {
  const router = useRouter();
  const { refreshUser } = useAuth();
  const [step, setStep] = useState<Step>("signup");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [pending, setPending] = useState(false);

  async function handleSignUp(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");
    setPending(true);

    const form = new FormData(e.currentTarget);
    const emailVal = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const name = String(form.get("name") ?? "").trim();

    if (!emailVal || !password) {
      setError("E-mail e senha são obrigatórios.");
      setPending(false);
      return;
    }

    if (password.length < 6) {
      setError("A senha deve ter pelo menos 6 caracteres.");
      setPending(false);
      return;
    }

    const { data, error: authError } = await insforge.auth.signUp({
      email: emailVal,
      password,
      name: name || undefined,
      redirectTo: `${window.location.origin}/sign-in`,
    });

    setPending(false);

    if (authError) {
      setError(authError.message ?? "Falha ao cadastrar.");
      return;
    }

    if (data?.requireEmailVerification) {
      setEmail(emailVal);
      setMessage("Código de verificação enviado para seu e-mail.");
      setStep("verify");
      return;
    }

    if (data?.user) {
      router.push("/dashboard");
      router.refresh();
    }
  }

  async function handleVerify(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setMessage("");
    setPending(true);

    const form = new FormData(e.currentTarget);
    const otp = String(form.get("otp") ?? "").trim();

    if (!otp) {
      setError("Código de verificação é obrigatório.");
      setPending(false);
      return;
    }

    const { data, error: verifyError } = await insforge.auth.verifyEmail({
      email,
      otp,
    });

    setPending(false);

    if (verifyError) {
      setError(verifyError.message ?? "Falha na verificação.");
      return;
    }

    if (data?.user) {
      await refreshUser();
      router.push("/dashboard");
    }
  }

  async function handleResend() {
    setError("");
    setMessage("");
    setPending(true);

    const form = new FormData();
    form.set("email", email);
    const result = await resendCode(form);
    setPending(false);

    if (result.success) {
      setMessage(result.message ?? "Code resent.");
    } else {
      setError(result.error ?? "Failed to resend.");
    }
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
            {step === "signup" ? (
              <>
                <div className="text-center flex flex-col gap-2">
                  <h1 className="text-3xl font-semibold tracking-tight text-white">
                    Criar conta
                  </h1>
                  <p className="text-zinc-400 text-sm font-light">
                    Junte-se à plataforma Verdex
                  </p>
                </div>

                <form onSubmit={handleSignUp} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="name"
                      className="text-xs text-zinc-400 font-medium uppercase tracking-wider"
                    >
                      Nome (opcional)
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="John Doe"
                      className="w-full bg-[#0a0815]/60 border border-purple-500/25 px-4 py-3 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-sm tracking-wide transition-all"
                    />
                  </div>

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
                  autoComplete="new-password"
                  placeholder="Mínimo de 6 caracteres"
                      className="w-full bg-[#0a0815]/60 border border-purple-500/25 px-4 py-3 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-sm tracking-wide transition-all"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">
                      <p className="text-red-400 text-xs font-medium">{error}</p>
                    </div>
                  )}

                  {message && (
                    <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-4 py-3">
                      <p className="text-emerald-400 text-xs font-medium">{message}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={pending}
                    className="glass-button-active w-full py-3.5 rounded-full text-sm font-semibold tracking-wide disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {pending ? "Criando conta..." : "Criar Conta"}
                  </button>
                </form>

                <p className="text-center text-xs text-zinc-500">
                  Já tem uma conta?{" "}
                  <Link
                    href="/sign-in"
                    className="text-purple-400 hover:text-purple-300 font-medium transition-colors"
                  >
                    Entrar
                  </Link>
                </p>
              </>
            ) : (
              <>
                <div className="text-center flex flex-col gap-2">
                  <h1 className="text-3xl font-semibold tracking-tight text-white">
                    Verifique seu e-mail
                  </h1>
                  <p className="text-zinc-400 text-sm font-light">
                    Enviamos um código de 6 dígitos para{" "}
                    <span className="text-zinc-200 font-medium">{email}</span>
                  </p>
                </div>

                <form onSubmit={handleVerify} className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="otp"
                      className="text-xs text-zinc-400 font-medium uppercase tracking-wider"
                    >
                      Código de verificação
                    </label>
                    <input
                      id="otp"
                      name="otp"
                      type="text"
                      required
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      placeholder="000000"
                      maxLength={6}
                      className="w-full bg-[#0a0815]/60 border border-purple-500/25 px-4 py-3 rounded-xl text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-sm tracking-wide transition-all text-center text-2xl tracking-[0.3em] font-mono"
                    />
                  </div>

                  {error && (
                    <div className="bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">
                      <p className="text-red-400 text-xs font-medium">{error}</p>
                    </div>
                  )}

                  {message && (
                    <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-xl px-4 py-3">
                      <p className="text-emerald-400 text-xs font-medium">{message}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={pending}
                    className="glass-button-active w-full py-3.5 rounded-full text-sm font-semibold tracking-wide disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                  >
                    {pending ? "Verificando..." : "Verificar E-mail"}
                  </button>
                </form>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={pending}
                    className="text-xs text-purple-400 hover:text-purple-300 font-medium transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    Não recebeu o código? Reenviar
                  </button>
                </div>
              </>
            )}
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
