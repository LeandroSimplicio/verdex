"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  // Simple interactive states for extra premium feel
  const [activeTag, setActiveTag] = useState("Economia de energia");
  const [energyCount, setEnergyCount] = useState(0);

  React.useEffect(() => {
    let start = 0;
    const end = 4320;
    const duration = 2200; // 2.2 seconds count-up
    const startTime = performance.now();

    const updateCount = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out quadratic function for smooth slowdown
      const easeOutQuad = (t: number) => t * (2 - t);
      const currentVal = Math.floor(easeOutQuad(progress) * end);
      
      setEnergyCount(currentVal);

      if (progress < 1) {
        requestAnimationFrame(updateCount);
      }
    };

    requestAnimationFrame(updateCount);
  }, []);

  // Custom Category Tag details
  const tags = [
    { name: "Rastreamento de carbono", active: false },
    { name: "Eco analíticos", active: false },
    { name: "Métricas verdes", active: false },
    { name: "Economia de energia", active: true, hasLightning: true },
    { name: "Redução de resíduos", active: false }
  ];

  return (
    <div className="relative min-h-screen bg-[#030207] text-[#f8f7fa] font-sans overflow-hidden flex flex-col justify-between">
      {/* Background Layer: Spline 3D Model */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none overflow-hidden opacity-75">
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
      {/* Central glow behind branding and layout */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[50vh] rounded-full bg-purple-900/10 blur-[130px] pointer-events-none z-[1]" />
      {/* Left bottom soft violet spotlight */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vh] rounded-full bg-purple-950/15 blur-[120px] pointer-events-none z-[1]" />
      {/* Right bottom glowing spotlight (the main violet spotlight glow from the screenshot) */}
      <div className="absolute bottom-[-5%] right-[-5%] w-[55vw] h-[55vh] rounded-full bg-purple-800/15 blur-[140px] pointer-events-none z-[1]" />
      
      <Navbar />

      {/* Main Hero Container */}
      <main className="relative flex-1 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center z-10 pt-8 pb-16">
        
        {/* Left Column: Heading, Description & Trust Ratings */}
        <div className="flex flex-col items-start text-left max-w-xl">
          {/* Main Hero Title */}
          <h1 className="text-5xl md:text-6xl lg:text-[76px] font-semibold leading-[1.05] tracking-tight text-white mb-6">
            Transformando <br />
            Dados Climáticos <br />
            em{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-300 to-emerald-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.15)]">
              Ação Planetária
            </span>
          </h1>

          {/* Premium Subtext */}
          <p className="text-zinc-400 text-lg md:text-[20px] font-light leading-relaxed mb-12 max-w-lg">
            Capacitando empresas globais com inteligência ambiental cognitiva para orquestrar 
            métricas de sustentabilidade em tempo real e acelerar o impacto planetário.
          </p>

          {/* Rating Section - Styled identically to bottom-left layout */}
          <div className="flex items-center gap-4 mt-auto">
            <span className="text-6xl font-medium tracking-tighter text-white">4.9</span>
            <div className="flex flex-col justify-center">
              {/* Lime Star Badge */}
              <div className="flex items-center gap-1">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="#a3e635"
                  className="drop-shadow-[0_0_8px_rgba(163,230,53,0.6)]"
                >
                  <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                </svg>
              </div>
              <span className="text-xs text-zinc-500 font-medium tracking-wide leading-tight mt-1">
                Confiado pelas <br />
                Melhores Empresas.
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Floating Gauge Card & Staggered Tags */}
        <div className="relative w-full h-[550px] flex flex-col justify-between items-end">
          
          {/* Top-Right Floating Gauge Card with 3D parallax floating animation */}
          <div className="animate-3d-card glass-panel glass-panel-hover w-[260px] p-6 rounded-3xl flex flex-col gap-5 select-none z-10 self-end mr-4" style={{ transformStyle: "preserve-3d" }}>
            {/* Soft inner glow gradient accent */}
            <div className="absolute -top-12 -right-12 w-28 h-28 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
            
            {/* Card Header - translated slightly forward on Z axis */}
            <div className="flex justify-between items-start" style={{ transform: "translateZ(20px)" }}>
              <span className="text-zinc-300 text-base font-semibold leading-tight tracking-wide">
                Energia<br />Economizada
              </span>
              {/* Custom up-right arrow SVG */}
              <div className="p-2 rounded-full bg-purple-500/10 border border-purple-500/20">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="7" y1="17" x2="17" y2="7"></line>
                  <polyline points="7 7 17 7 17 17"></polyline>
                </svg>
              </div>
            </div>

            {/* Glowing Lightning Bolt Centerpiece - translated furthest forward on Z axis */}
            <div className="flex justify-center py-1" style={{ transform: "translateZ(45px)" }}>
              <div className="p-3 rounded-full bg-purple-500/10 border border-purple-500/20 animate-pulse">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#c084fc" stroke="#c084fc" strokeWidth="1" className="drop-shadow-[0_0_8px_rgba(192,132,252,0.6)]">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
            </div>

            {/* High-Tech Circular Arc Gauge with centered text - translated intermediate forward on Z axis */}
            <div className="relative flex items-center justify-center -mt-2" style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}>
              <svg width="190" height="100" viewBox="0 0 190 100" className="overflow-visible">
                <defs>
                  <linearGradient id="gauge-glow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#d8b4fe" stopOpacity="1" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0.4" />
                  </linearGradient>
                  {/* Dynamic mask to reveal active ticks based on counter loading */}
                  <mask id="gauge-mask">
                    <path
                      d="M 25,90 A 70,70 0 0,1 165,90"
                      fill="none"
                      stroke="white"
                      strokeWidth="12"
                      strokeDasharray="220"
                      strokeDashoffset={220 - (220 * 0.75 * (energyCount / 4320))}
                      strokeLinecap="round"
                    />
                  </mask>
                </defs>
                {/* Background Dash-ticks Arc */}
                <path
                  d="M 25,90 A 70,70 0 0,1 165,90"
                  fill="none"
                  stroke="rgba(255,255,255,0.06)"
                  strokeWidth="8"
                  strokeDasharray="2 4"
                  strokeLinecap="round"
                />
                {/* Active Dash-ticks Arc: masked for growth, and has flowing light particles */}
                <path
                  d="M 25,90 A 70,70 0 0,1 165,90"
                  fill="none"
                  stroke="url(#gauge-glow)"
                  strokeWidth="8"
                  strokeDasharray="2 4"
                  strokeLinecap="round"
                  mask="url(#gauge-mask)"
                  className="drop-shadow-[0_0_8px_rgba(168,85,247,0.5)] animate-flow-arc"
                />
              </svg>
              {/* Dial Overlay Text - projected out on Z axis */}
              <div className="absolute bottom-2 flex flex-col items-center" style={{ transform: "translateZ(40px)" }}>
                <span className="text-3xl font-bold tracking-tight text-white">{energyCount.toLocaleString()}</span>
                <span className="text-[10px] text-zinc-500 font-semibold uppercase tracking-widest mt-0.5">kWh</span>
              </div>
            </div>
          </div>

          {/* Bottom-Right Staggered Category Tags with subtle hover float reverse */}
          <div className="animate-float-reverse flex flex-col gap-3.5 items-end w-full max-w-sm mt-auto z-10">
            {/* Row 1: Circular Leaf Button + Carbon Tracking Badge */}
            <div className="flex items-center gap-3">
              {/* Circular White Badge with purple Leaf */}
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg shadow-purple-500/20 transition-transform duration-300 hover:scale-110 cursor-pointer">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#6b21a8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.58 1 9.8a7 7 0 0 1-13.9.2" />
                  <path d="M9 22v-4" />
                  <path d="M14 17h-5" />
                </svg>
              </div>
              <button
                onClick={() => setActiveTag("Rastreamento de carbono")}
                className={`px-6 py-3 rounded-full text-sm font-medium tracking-wide cursor-pointer ${
                  activeTag === "Rastreamento de carbono" ? "glass-button-active" : "glass-button-outline"
                }`}
              >
                Rastreamento de carbono
              </button>
            </div>

            {/* Row 2: Eco Analytics + Green Metrics */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveTag("Eco analíticos")}
                className={`px-6 py-3 rounded-full text-sm font-medium tracking-wide cursor-pointer ${
                  activeTag === "Eco analíticos" ? "glass-button-active" : "glass-button-outline"
                }`}
              >
                Eco analíticos
              </button>
              <button
                onClick={() => setActiveTag("Métricas verdes")}
                className={`px-6 py-3 rounded-full text-sm font-medium tracking-wide cursor-pointer ${
                  activeTag === "Métricas verdes" ? "glass-button-active" : "glass-button-outline"
                }`}
              >
                Métricas verdes
              </button>
            </div>

            {/* Row 3: Active/Highlighted "Energy savings" Pill */}
            <div className="flex items-center">
              <button
                onClick={() => setActiveTag("Economia de energia")}
                className={`px-6 py-3 rounded-full text-sm font-semibold tracking-wide flex items-center gap-2 cursor-pointer ${
                  activeTag === "Economia de energia" ? "glass-button-active" : "glass-button-outline"
                }`}
              >
                {/* Mini lightning bolt */}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                Economia de energia
              </button>
            </div>

            {/* Row 4: Waste Reduction Insights */}
            <div className="flex items-center">
              <button
                onClick={() => setActiveTag("Redução de resíduos")}
                className={`px-6 py-3 rounded-full text-sm font-medium tracking-wide cursor-pointer ${
                  activeTag === "Redução de resíduos" ? "glass-button-active" : "glass-button-outline"
                }`}
              >
                Redução de resíduos
              </button>
            </div>
          </div>

        </div>
      </main>

      {/* Footer / Anchor Division Bar containing horizontal line and Start Tracking button */}
      <footer className="relative w-full z-10 py-8 flex flex-col items-center">
        {/* Horizontal dividing line spanning all the way across */}
        <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-purple-500/20 to-transparent z-0" />
        
        {/* Centered Start Tracking Button */}
        <div className="relative z-10">
          <div className="inline-flex items-center gap-4 bg-[#0a0814]/80 backdrop-blur-xl border border-purple-500/25 p-1.5 pr-6 rounded-full shadow-lg shadow-purple-500/10 cursor-pointer transition-all duration-300 hover:scale-105 hover:border-purple-500/50 group">
            {/* Neon lime-green icon circular badge */}
            <div className="w-10 h-10 rounded-full bg-[#a3e635] flex items-center justify-center text-black shadow-[0_0_12px_rgba(163,230,53,0.4)] group-hover:shadow-[0_0_18px_rgba(163,230,53,0.6)] transition-all duration-300">
              {/* High-tech dots grid */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <circle cx="6" cy="6" r="2" />
                <circle cx="12" cy="6" r="2" />
                <circle cx="18" cy="6" r="2" />
                <circle cx="6" cy="12" r="2" />
                <circle cx="12" cy="12" r="2" />
                <circle cx="18" cy="12" r="2" />
                <circle cx="6" cy="18" r="2" />
                <circle cx="12" cy="18" r="2" />
                <circle cx="18" cy="18" r="2" />
              </svg>
            </div>
            <span className="text-zinc-200 text-sm font-semibold tracking-wide group-hover:text-white transition-colors duration-300">
              Começar Monitoramento
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
