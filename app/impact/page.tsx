"use client";

import React from "react";
import Navbar from "@/components/Navbar";

export default function ImpactPage() {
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
        <section className="text-center flex flex-col items-center gap-6 max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white leading-tight">
            Transformação<br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-300 to-emerald-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.15)]">
              Planetária Mensurável
            </span>
          </h1>
          <p className="text-zinc-400 text-lg md:text-xl font-light leading-relaxed max-w-2xl">
            Descubra como empresas utilizam a telemetria ambiental da Verdex para impulsionar mudanças verificáveis, 
            reduzir custos de serviços públicos e cumprir metas de neutralidade climática.
          </p>
        </section>

        {/* Metrics Grid (4 Stat Cards) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: "142.850 t", label: "Carbono Compensado", trend: "+12,4% no mês", isGreen: true },
            { value: "42,8M kWh", label: "Energia Economizada", trend: "+18,2% no ano", isGreen: true },
            { value: "98,9%", label: "Precisão em Auditoria", trend: "Verificado ISO-14064", isGreen: false },
            { value: "580+", label: "Parceiros Globais", trend: "+14 este mês", isGreen: true }
          ].map((stat, idx) => (
            <div key={idx} className="glass-panel p-6 rounded-3xl flex flex-col justify-between gap-4 glass-panel-hover">
              <span className="text-3xl md:text-4xl font-semibold tracking-tight text-white">{stat.value}</span>
              <div className="flex flex-col gap-1">
                <span className="text-xs text-zinc-400 font-medium tracking-wide">{stat.label}</span>
                <span className={`text-[10px] font-semibold uppercase tracking-wider ${
                  stat.isGreen ? "text-lime-400" : "text-purple-400"
                }`}>
                  {stat.trend}
                </span>
              </div>
            </div>
          ))}
        </section>

        {/* Visual Section: Glow SVG Line Graph */}
        <section className="glass-panel p-8 rounded-3xl flex flex-col gap-8">
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <div>
              <h2 className="text-xl font-semibold text-white">Trajetória de Compensação Acumulada</h2>
              <p className="text-zinc-500 text-xs mt-1">Reduções reais de carbono em toneladas métricas (milhares)</p>
            </div>
            <span className="text-xs text-lime-400 font-semibold bg-lime-400/10 border border-lime-400/20 px-3 py-1 rounded-full uppercase tracking-wider">
              Auditoria ao Vivo
            </span>
          </div>

          {/* Line Chart */}
          <div className="h-64 w-full relative">
            <svg viewBox="0 0 1000 300" className="w-full h-full overflow-visible">
              <defs>
                <linearGradient id="chart-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#a855f7" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              <line x1="50" y1="50" x2="950" y2="50" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="50" y1="125" x2="950" y2="125" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="50" y1="200" x2="950" y2="200" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
              <line x1="50" y1="275" x2="950" y2="275" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" />

              {/* Fill Area Under Path */}
              <path
                d="M 50,275 C 200,240 350,180 500,160 C 650,140 800,90 950,45 L 950,275 Z"
                fill="url(#chart-fill)"
              />

              {/* Smooth Graph Path */}
              <path
                d="M 50,275 C 200,240 350,180 500,160 C 650,140 800,90 950,45"
                fill="none"
                stroke="#a855f7"
                strokeWidth="4"
                strokeLinecap="round"
                className="drop-shadow-[0_0_8px_rgba(168,85,247,0.6)]"
              />

              {/* Data points */}
              <circle cx="500" cy="160" r="5" fill="#a3e635" className="drop-shadow-[0_0_6px_#a3e635]" />
              <circle cx="950" cy="45" r="5" fill="#a3e635" className="drop-shadow-[0_0_6px_#a3e635]" />

              {/* X Axis Labels */}
              <text x="50" y="295" fill="rgba(255,255,255,0.3)" fontSize="12" textAnchor="middle">Jan</text>
              <text x="230" y="295" fill="rgba(255,255,255,0.3)" fontSize="12" textAnchor="middle">Feb</text>
              <text x="410" y="295" fill="rgba(255,255,255,0.3)" fontSize="12" textAnchor="middle">Mar</text>
              <text x="590" y="295" fill="rgba(255,255,255,0.3)" fontSize="12" textAnchor="middle">Apr</text>
              <text x="770" y="295" fill="rgba(255,255,255,0.3)" fontSize="12" textAnchor="middle">May</text>
              <text x="950" y="295" fill="rgba(255,255,255,0.3)" fontSize="12" textAnchor="middle">Jun</text>
            </svg>
          </div>
        </section>

        {/* Breakdown Section (3 Columns) */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {[
            {
              title: "Escopo 1: Impactos Diretos",
              desc: "Monitora ativos de energia no local, combustão da frota de entregas e instalações de processamento diretamente ligadas às operações corporativas.",
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              )
            },
            {
              title: "Escopo 2: Cargas Adquiridas",
              desc: "Coleta telemetria em redes que compram correntes elétricas, infraestrutura de refrigeração de datacenter e utilidades prediais.",
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
                  <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
                </svg>
              )
            },
            {
              title: "Escopo 3: Redes Compartilhadas",
              desc: "Rastreia emissões de carbono incorporadas em sistemas de carga, operações de fornecedores, viagens de funcionários e ciclos de vida downstream.",
              icon: (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              )
            }
          ].map((scope, idx) => (
            <div key={idx} className="glass-panel p-8 rounded-3xl flex flex-col gap-5 glass-panel-hover text-left">
              <div className="w-12 h-12 rounded-full bg-purple-500/10 border border-purple-500/25 flex items-center justify-center">
                {scope.icon}
              </div>
              <h3 className="text-xl font-semibold text-white">{scope.title}</h3>
              <p className="text-zinc-400 leading-relaxed font-light text-sm">{scope.desc}</p>
            </div>
          ))}
        </section>

        {/* Closing Statement */}
        <section className="text-center py-6 flex flex-col items-center gap-6 max-w-xl mx-auto">
          <h3 className="text-2xl md:text-3xl font-medium text-white leading-snug">
            Cada métrica conta uma história de restauração planetária.
          </h3>
          <p className="text-zinc-500 text-sm font-light max-w-md">
            Junte-se à coalizão de empresas que estão remodelando seu legado ecológico com análises ambientais de alta precisão.
          </p>
          <button className="glass-button-active px-8 py-3.5 rounded-full text-sm font-semibold tracking-wide">
            Baixar Relatório de Impacto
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
