"use client";

import React from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import Navbar from "@/components/Navbar";

export default function DashboardPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="relative min-h-screen bg-[#030207] text-[#f8f7fa] font-sans flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="relative min-h-screen bg-[#030207] text-[#f8f7fa] font-sans overflow-hidden flex flex-col justify-between">
        <div className="absolute inset-0 bg-grid-dots opacity-50 pointer-events-none z-[2]" />
        <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh] rounded-full bg-purple-900/10 blur-[130px] pointer-events-none z-[1]" />
        <Navbar />
        <main className="relative flex-1 w-full flex items-center justify-center z-10 px-6">
          <div className="glass-panel p-10 rounded-3xl flex flex-col items-center gap-6 max-w-md text-center">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <h2 className="text-2xl font-semibold text-white">Acesso Negado</h2>
            <p className="text-zinc-400 text-sm font-light">Faça login para acessar seu painel.</p>
            <Link href="/sign-in" className="glass-button-active px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide">
              Ir para Login
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-[#030207] text-[#f8f7fa] font-sans overflow-hidden flex flex-col">
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none overflow-hidden opacity-50">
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

      <Navbar />

      <main className="relative flex-1 w-full max-w-5xl mx-auto px-6 pt-12 pb-24 z-10 flex flex-col gap-10">
        <section>
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-white leading-tight">
            Bem-vindo de volta,{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-300 to-emerald-300">
              {user.name ?? user.email}
            </span>
          </h1>
          <p className="text-zinc-400 text-lg font-light mt-3">
            Aqui está sua visão geral de inteligência ambiental.
          </p>
        </section>

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { value: "12.450 t", label: "Carbono Compensado", color: "text-lime-400" },
            { value: "3,2M kWh", label: "Energia Economizada", color: "text-purple-400" },
            { value: "98,2%", label: "Pontuação de Auditoria", color: "text-emerald-400" },
            { value: "8", label: "Proxies Ativos", color: "text-fuchsia-400" },
          ].map((stat, idx) => (
            <div key={idx} className="glass-panel p-5 rounded-2xl flex flex-col gap-2 glass-panel-hover">
              <span className={`text-2xl font-semibold tracking-tight ${stat.color}`}>{stat.value}</span>
              <span className="text-xs text-zinc-500 font-medium tracking-wide">{stat.label}</span>
            </div>
          ))}
        </section>

        <section className="glass-panel p-8 rounded-3xl flex flex-col gap-6">
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Atividade Recente</h2>
              <p className="text-zinc-500 text-xs mt-1">Seus últimos eventos de monitoramento ambiental</p>
            </div>
            <span className="text-[10px] text-lime-400 font-semibold bg-lime-400/10 border border-lime-400/20 px-3 py-1 rounded-full uppercase tracking-wider">
              Ao Vivo
            </span>
          </div>
          <div className="flex flex-col gap-4">
            {[
              { event: "Emissões Escopo 1 atualizadas", time: "2 min atrás", status: "completed" },
              { event: "Ordem de compensação confirmada — 120 t", time: "1 h atrás", status: "completed" },
              { event: "Novo nó de telemetria conectado", time: "3 h atrás", status: "completed" },
              { event: "Relatório de auditoria mensal gerado", time: "1 dia atrás", status: "completed" },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center justify-between py-2 border-b border-white/[0.02] last:border-0">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-lime-400" />
                  <span className="text-sm text-zinc-300 font-medium">{item.event}</span>
                </div>
                <span className="text-[10px] text-zinc-500 font-medium">{item.time}</span>
              </div>
            ))}
          </div>
        </section>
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
