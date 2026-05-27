"use client";

import React, { useState, useMemo } from "react";
import Navbar from "@/components/Navbar";

export default function ResourcesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["Todos", "Whitepapers", "Guias", "Relatórios", "Desenvolvedor"];

  const resourceItems = [
    {
      title: "O Futuro da Contabilidade de Carbono",
      desc: "Uma análise aprofundada dos registros ESG criptográficos e sistemas autônomos de auditoria ambiental.",
      category: "Whitepapers",
      tag: "Whitepaper"
    },
    {
      title: "Integrando APIs ESG",
      desc: "Padrões de implementação passo a passo para desenvolvedores de webhooks, fluxos de métricas e transações do ledger da Verdex.",
      category: "Desenvolvedor",
      tag: "Desenvolvedor"
    },
    {
      title: "Guia de Emissões Escopo 3",
      desc: "Melhores práticas para auditar trilhas de remessa de fornecedores e rastrear entradas complexas de carbono no ciclo de vida.",
      category: "Guias",
      tag: "Guia"
    },
    {
      title: "Protocolos de Mitigação de Resíduos",
      desc: "Padrões operacionais para otimização de refrigeração de racks de hardware e pipelines de reciclagem de componentes secundários.",
      category: "Guias",
      tag: "Guia"
    },
    {
      title: "Verdex SDK v2 para Desenvolvedores",
      desc: "Notas de lançamento, detalhes de conexão e exemplos de bibliotecas para os novos clientes Node, Go e Python.",
      category: "Desenvolvedor",
      tag: "Desenvolvedor"
    },
    {
      title: "Estudo de Caso: Inteligência Planetária",
      desc: "Como grids de servidores descentralizados reduziram custos de energia do Escopo 2 em 32% usando acionadores de compensação em tempo real.",
      category: "Relatórios",
      tag: "Relatório"
    }
  ];

  // Filtering logic
  const filteredResources = useMemo(() => {
    return resourceItems.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.desc.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory =
        activeCategory === "All" || item.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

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
      <main className="relative flex-1 w-full max-w-7xl mx-auto px-6 pt-12 pb-24 z-10 flex flex-col gap-16">
        
        {/* Hero Section */}
        <section className="text-center flex flex-col items-center gap-6 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-white leading-tight">
            Hub de Conhecimento & <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-300 to-emerald-300 drop-shadow-[0_0_15px_rgba(168,85,247,0.15)]">
              Recursos para Desenvolvedores
            </span>
          </h1>
          <p className="text-zinc-400 text-lg font-light leading-relaxed">
            Acesse whitepapers, bibliotecas de integração e relatórios ambientais para sincronizar seus projetos com inteligência de carbono.
          </p>
        </section>

        {/* Search Bar Section */}
        <section className="w-full max-w-xl mx-auto relative">
          <div className="relative flex items-center">
            {/* Magnifier Icon */}
            <div className="absolute left-5 text-zinc-500 pointer-events-none">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar relatórios, guias ou especificações..."
              className="w-full bg-[#0a0815]/60 border border-purple-500/25 pl-14 pr-6 py-4 rounded-full text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-purple-500/50 focus:shadow-[0_0_15px_rgba(168,85,247,0.15)] text-sm tracking-wide transition-all"
            />
          </div>
        </section>

        {/* Category Tabs Section */}
        <section className="flex justify-center flex-wrap gap-3 border-b border-white/5 pb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer ${
                activeCategory === cat ? "glass-button-active" : "glass-button-outline"
              }`}
            >
              {cat}
            </button>
          ))}
        </section>

        {/* Content Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[350px]">
          {filteredResources.length > 0 ? (
            filteredResources.map((item, idx) => (
              <div key={idx} className="glass-panel p-6 rounded-3xl flex flex-col justify-between gap-6 glass-panel-hover text-left">
                <div className="flex flex-col gap-4">
                  <span className="text-[10px] font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-3 py-1 rounded-full uppercase tracking-widest w-fit">
                    {item.tag}
                  </span>
                  <h3 className="text-lg font-semibold text-white leading-snug">{item.title}</h3>
                  <p className="text-zinc-400 text-sm font-light leading-relaxed">{item.desc}</p>
                </div>
                <button className="text-xs text-lime-400 font-semibold tracking-wider hover:underline w-fit uppercase flex items-center gap-1 mt-2">
                  Acessar Documento
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>
                </button>
              </div>
            ))
          ) : (
            <div className="col-span-full flex flex-col items-center justify-center text-zinc-500 py-16 gap-3">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>Nenhum recurso encontrado para sua pesquisa ou filtro.</span>
            </div>
          )}
        </section>

        {/* Final CTA Section */}
        <section className="text-center py-6 flex flex-col items-center gap-6 max-w-xl mx-auto border-t border-white/5 pt-16">
          <h3 className="text-xl font-semibold text-white">Não encontrou o que precisa?</h3>
          <p className="text-zinc-500 text-sm font-light max-w-md -mt-2">
            Pergunte aos nossos desenvolvedores, leia as especificações da API ou solicite um pacote de relatório personalizado.
          </p>
          <div className="flex gap-4">
            <button className="glass-button-outline px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-wider">
              Acessar Documentação da API
            </button>
            <button className="glass-button-active px-8 py-3 rounded-full text-xs font-semibold uppercase tracking-wider">
              Falar com Suporte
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
