"use client";

import React, { useState } from "react";
import ChatModal from "./ChatModal";

export default function AgentButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-30 flex items-center gap-2 md:gap-3 px-3 md:px-5 py-2 md:py-3 rounded-2xl bg-[#0a0814]/90 backdrop-blur-xl border-2 shadow-lg shadow-lime-400/10 hover:shadow-lime-400/20 transition-all duration-300 hover:scale-105 cursor-pointer group"
        style={{ borderColor: "#BEF264" }}
      >
        <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform duration-300 overflow-hidden">
          <img src="/chat-icon.png" alt="Chat" className="w-full h-full object-cover" />
        </div>
        <span className="hidden sm:inline text-sm font-semibold tracking-wide text-white">
          Agent
        </span>
        <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-400 animate-pulse" />
      </button>

      <ChatModal isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  );
}
