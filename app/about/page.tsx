"use client";

import React from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function AboutPage() {
  return (
    <div className="relative min-h-screen bg-[#030207] text-[#f8f7fa] font-sans overflow-hidden flex flex-col justify-between">
      {/* Background Layer: Spline 3D Model */}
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

      {/* Background Layer: Tech Dot-Grid Overlay */}
      <div className="absolute inset-0 bg-grid-dots opacity-50 pointer-events-none z-[2]" />

      {/* Background Layer: Soft Glowing Spotlight Gradients */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh] rounded-full bg-purple-900/10 blur-[130px] pointer-events-none z-[1]" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vh] rounded-full bg-purple-950/15 blur-[120px] pointer-events-none z-[1]" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[55vw] h-[55vh] rounded-full bg-purple-800/15 blur-[140px] pointer-events-none z-[1]" />

      <Navbar />

      {/* Page Content */}
      <main className="relative flex-1 w-full max-w-5xl mx-auto px-6 pt-12 pb-24 z-10 flex flex-col gap-24">
        
        {/* Hero Section */}
        <section className="text-center flex flex-col items-center gap-6 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white leading-tight">
            Pioneirando a Próxima Era da<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-300 to-emerald-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.15)]">
              Inteligência Planetária
            </span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
            A Verdex integra sistemas cognitivos de monitoramento ambiental e telemetria de alta fidelidade 
            para traduzir dados climáticos diretamente em ações corporativas escaláveis.
          </p>
        </section>

        {/* Split Section (2 Columns) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-stretch">
          {/* Mission Block */}
          <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6 glass-panel-hover">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <circle cx="12" cy="12" r="6"></circle>
                <circle cx="12" cy="12" r="2"></circle>
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-white">Nossa Missão</h2>
            <p className="text-zinc-400 leading-relaxed font-light">
              Descentralizar a auditoria de carbono, substituindo relatórios anuais estáticos por métricas 
              persistentes e verificáveis que permitem às empresas globais monitorar seu impacto em tempo real 
              e implementar algoritmos automatizados de compensação de carbono.
            </p>
          </div>

          {/* Vision Block */}
          <div className="glass-panel p-8 rounded-3xl flex flex-col gap-6 glass-panel-hover">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#34d399" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-white">Nossa Visão</h2>
            <p className="text-zinc-400 leading-relaxed font-light">
              Vislumbramos um ecossistema financeiro totalmente integrado e consciente da sustentabilidade, 
              onde cada nó da cadeia de suprimentos, livro digital e rack de servidor coordena autonomamente 
              para acionar compensações neutralizantes, transformando custos de carbono em ativos verificados.
            </p>
          </div>
        </section>

        {/* Core Overview */}
        <section className="flex flex-col gap-12">
          <div className="text-center flex flex-col gap-2 max-w-xl mx-auto">
            <h3 className="text-3xl font-semibold text-white">Visão Geral</h3>
            <p className="text-zinc-500 text-sm">Três pilares da arquitetura Verdex</p>
          </div>

          {/* 3 Horizontal Cards Stack */}
          <div className="flex flex-col gap-6">
            {[
              {
                title: "Telemetria Persistente",
                desc: "Interagimos diretamente com matrizes de IoT, balanceadores de carga de servidores e logs de remessa para extrair fluxos precisos de emissões em todas as operações.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                    <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                    <line x1="6" y1="6" x2="6.01" y2="6" />
                    <line x1="6" y1="18" x2="6.01" y2="18" />
                  </svg>
                )
              },
              {
                title: "Modelagem Cognitiva",
                desc: "Nossos frameworks de machine learning executam cenários contínuos contra variáveis de índice climático para prever a volatilidade do carbono e índices de risco fiscal.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/>
                    <path d="M12 16v-4"/>
                    <path d="M12 8h.01"/>
                  </svg>
                )
              },
              {
                title: "Compensação Automatizada",
                desc: "Gateways de API roteiam automaticamente compensações de capital diretamente para redes de reflorestamento e captura de solo verificadas à medida que metas de emissão são alcançadas.",
                icon: (
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                )
              }
            ].map((pillar, idx) => (
              <div key={idx} className="glass-panel p-6 md:p-8 rounded-3xl flex flex-col md:flex-row items-start md:items-center gap-6 glass-panel-hover">
                <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/25 flex items-center justify-center shrink-0">
                  {pillar.icon}
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <h4 className="text-xl font-semibold text-white">{pillar.title}</h4>
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">{pillar.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Centered statement */}
          <div className="text-center flex flex-col items-center gap-6 mt-8 max-w-xl mx-auto">
            <h4 className="text-2xl md:text-3xl font-medium tracking-tight text-white leading-snug">
              Acelerando a transição global para uma economia sustentável.
            </h4>
            <p className="text-zinc-500 text-xs md:text-sm font-light max-w-md">
              A Verdex conecta nós de computação empresarial modernos a compensações ambientais verificadas. 
              Junte-se ao futuro da contabilidade ativa de carbono.
            </p>
            <button className="glass-button-active px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide">
              Seja Nosso Parceiro
            </button>
          </div>
        </section>

      </main>

      {/* Footer Line */}
      <footer className="relative w-full z-10 py-8 flex flex-col items-center">
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent z-0" />
        <div className="relative z-10 text-[10px] text-zinc-500 uppercase tracking-widest font-semibold">
          Verdex Climate Labs © 2026
        </div>
      </footer>
    </div>
  );
}
