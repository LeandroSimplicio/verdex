"use client";

import React from "react";
import Navbar from "@/components/Navbar";

export default function FeaturesPage() {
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
      <main className="relative flex-1 w-full max-w-7xl mx-auto px-6 pt-12 pb-24 z-10 flex flex-col gap-24">
        
        {/* Hero Section */}
        <section className="flex flex-col gap-6 max-w-2xl text-left">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white leading-tight">
            Capacidades<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-300 to-emerald-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.15)]">
              Ecológicas Avançadas
            </span>
          </h1>
          <p className="text-zinc-400 text-lg font-light leading-relaxed max-w-xl">
            Capacite sua infraestrutura com processamento de fluxo de carbono em tempo real, análises preditivas de custos com ML e sistemas autônomos de conformidade.
          </p>
        </section>

        {/* Features Grid (3x2 Grid) */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Rastreamento Autônomo de Carbono",
              desc: "Monitora automaticamente as emissões de gases de efeito estufa em hardware de nuvem, clusters locais e cadeias de suprimentos em tempo real.",
              detail: "Compatível com AWS, GCP e Azure",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.58 1 9.8a7 7 0 0 1-13.9.2" />
                  <path d="M9 22v-4" />
                </svg>
              )
            },
            {
              title: "Mecanismo de Eco Analytics",
              desc: "Detecta anomalias de consumo e reporta violações de limite automaticamente usando classificadores de ML.",
              detail: "Taxa de precisão de 99,8%",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="20" x2="18" y2="10" />
                  <line x1="12" y1="20" x2="12" y2="4" />
                  <line x1="6" y1="20" x2="6" y2="14" />
                </svg>
              )
            },
            {
              title: "Insights de Métricas Verdes",
              desc: "Transforma estatísticas brutas de energia (mWh) em compensações planetárias, monitorando cotas de carbono ao vivo.",
              detail: "Atualiza a cada 10 segundos",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 3v18h18" />
                  <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
                </svg>
              )
            },
            {
              title: "Mecanismo de Redução de Resíduos",
              desc: "Escaneia dados logísticos e entradas de embalagens para recomendar otimizações na cadeia de suprimentos e minimizar o desperdício de carbono.",
              detail: "Reduz a pegada em ~14%",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
                </svg>
              )
            },
            {
              title: "Livro de Conformidade",
              desc: "Assegura registros de sustentabilidade em um livro-razão criptográfico, gerando relatórios de conformidade imutáveis para auditoria.",
              detail: "Trilha de auditoria certificada ISO 14064",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              )
            },
            {
              title: "Orquestração de API",
              desc: "Automatiza ações de compensação e roteia faturamento de carbono diretamente dentro do seu software com hooks do SDK.",
              detail: "Suporte a Go, Python e TypeScript",
              icon: (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
              )
            }
          ].map((feat, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-3xl flex flex-col justify-between gap-6 glass-panel-hover">
              <div className="flex flex-col gap-4">
                <div className="w-10 h-10 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center shrink-0">
                  {feat.icon}
                </div>
                <h3 className="text-lg font-semibold text-white">{feat.title}</h3>
                <p className="text-zinc-400 text-sm font-light leading-relaxed">{feat.desc}</p>
              </div>
              <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-wider mt-2 border-t border-white/5 pt-3">
                {feat.detail}
              </span>
            </div>
          ))}
        </section>

        {/* Highlight Section (Wider Feature Block + Visual Console) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#0a0815]/30 border border-white/5 p-8 rounded-3xl backdrop-blur-md">
          {/* Visual Element: Mock Dashboard Card */}
          <div className="lg:col-span-5 glass-panel p-6 rounded-2xl flex flex-col gap-4 shadow-lg shadow-purple-500/5 select-none relative overflow-hidden max-w-md mx-auto w-full">
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
            
            {/* Console Header */}
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-lime-400 animate-pulse" />
                <span className="text-xs text-zinc-300 font-medium uppercase tracking-wider">Fluxo de Telemetria</span>
              </div>
              <span className="text-[10px] text-zinc-500 font-mono">NODE_US_EAST_01</span>
            </div>

            {/* Metric bars inside console */}
            <div className="flex flex-col gap-3.5 my-2">
              {[
                { label: "Escopo 1: Frota", percent: "74%", val: "42,8 t", color: "bg-purple-500" },
                { label: "Escopo 2: Data center", percent: "48%", val: "29,4 t", color: "bg-fuchsia-400" },
                { label: "Escopo 3: Cargas parceiras", percent: "88%", val: "88,1 t", color: "bg-lime-400" }
              ].map((bar, idx) => (
                <div key={idx} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-zinc-400">{bar.label}</span>
                    <span className="text-white font-medium">{bar.val}</span>
                  </div>
                  <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div className={`h-full ${bar.color} rounded-full`} style={{ width: bar.percent }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Glowing SVG mini chart */}
            <div className="mt-2 h-20 w-full relative">
              <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
                <path
                  d="M0,35 Q15,10 30,25 T60,5 T90,20 L100,22"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="drop-shadow-[0_0_4px_rgba(168,85,247,0.5)]"
                />
                <circle cx="60" cy="5" r="3" fill="#a3e635" className="animate-ping" />
                <circle cx="60" cy="5" r="2.5" fill="#a3e635" />
              </svg>
            </div>
          </div>

          {/* Text block aligned beside it */}
          <div className="lg:col-span-7 flex flex-col gap-6 text-left">
            <h2 className="text-3xl font-semibold text-white">Console de Eco Analytics</h2>
            <p className="text-zinc-400 font-light leading-relaxed">
              Implante nosso hub centralizado de telemetria para agregar variáveis de recursos em milhares de 
              servidores de computação geograficamente distribuídos. Simule obrigações fiscais instantaneamente 
              sob diferentes leis estaduais de emissão, defina metas de compensação personalizadas e gere 
              pacotes de dados prontos para auditoria em segundos.
            </p>
            <div className="flex flex-wrap gap-4 text-xs font-semibold uppercase tracking-wider text-zinc-500 border-t border-white/5 pt-4">
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-lime-400" />Alertas em tempo real</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-lime-400" />Registros imutáveis</span>
              <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-lime-400" />Limites de ML</span>
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="text-center py-6 flex flex-col items-center gap-6">
          <h3 className="text-2xl md:text-3xl font-medium text-white max-w-lg">
            Pronto para integrar dados climáticos cognitivos à sua stack?
          </h3>
          <button className="glass-button-active px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide">
            Solicitar Acesso à API
          </button>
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
