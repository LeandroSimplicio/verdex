"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

const navLinks = [
  { label: "Sobre", href: "/about" },
  { label: "Funcionalidades", href: "/features" },
  { label: "Impactos", href: "/impact" },
  { label: "Recursos", href: "/resources" },
];

export default function Navbar() {
  const { user, loading, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const isActive = (href: string) => pathname === href;

  return (
    <header className="relative w-full max-w-7xl mx-auto px-6 h-24 flex items-center justify-between z-50">
      {/* Desktop nav */}
      <nav className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={
              isActive(link.href)
                ? "text-white text-sm font-semibold tracking-wide relative after:absolute after:bottom-[-4px] after:left-0 after:w-full after:h-[1px] after:bg-purple-400"
                : "text-zinc-400 hover:text-white transition-colors duration-300 text-sm font-medium tracking-wide relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-purple-400 after:transition-all after:duration-300 hover:after:w-full"
            }
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Logo */}
      <Link
        href="/"
        className="flex items-center gap-3 md:absolute md:left-1/2 md:-translate-x-1/2 cursor-pointer"
      >
        <div className="relative group">
          <div className="absolute inset-0 bg-lime-400/20 rounded-full blur-md group-hover:bg-lime-400/40 transition-all duration-300" />
          <svg
            width="30"
            height="30"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="relative transition-transform duration-500 group-hover:rotate-45"
          >
            <circle cx="50" cy="50" r="8" fill="#a3e635" />
            <path d="M50 42V15M42 25L50 15L58 25" stroke="#a3e635" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M50 58V85M42 75L50 85L58 75" stroke="#a3e635" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M50 50H15M25 42L15 50L25 58" stroke="#a3e635" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M58 50H85M75 42L85 50L75 58" stroke="#a3e635" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M44.3 44.3L25.2 25.2M33.7 25.2L25.2 25.2L25.2 33.7" stroke="#a3e635" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M55.7 44.3L74.8 25.2M66.3 25.2L74.8 25.2L74.8 33.7" stroke="#a3e635" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M44.3 55.7L25.2 74.8M33.7 74.8L25.2 74.8L25.2 66.3" stroke="#a3e635" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M55.7 55.7L74.8 74.8M66.3 74.8L74.8 74.8L74.8 66.3" stroke="#a3e635" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <span className="text-2xl font-bold tracking-tight text-white select-none">
          Verdex
        </span>
      </Link>

      {/* Desktop auth */}
      <div className="hidden md:flex items-center gap-3">
        {loading ? (
          <div className="w-20 h-9 rounded-full bg-white/5 animate-pulse" />
        ) : user ? (
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="glass-button-outline px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide"
            >
              Painel
            </Link>
            <button
              type="button"
              onClick={async () => {
                await signOut();
                router.refresh();
              }}
              className="px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50 transition-all duration-300 cursor-pointer"
            >
              Sair
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/sign-in"
              className="text-zinc-400 hover:text-white transition-colors duration-300 text-sm font-semibold tracking-wide"
            >
              Entrar
            </Link>
            <Link
              href="/sign-up"
              className="glass-button-outline px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide"
            >
              Cadastrar
            </Link>
          </div>
        )}
      </div>

      {/* Hamburger button */}
      <button
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        className="md:hidden relative w-8 h-8 flex flex-col items-center justify-center gap-1.5 cursor-pointer z-50"
        aria-label="Abrir menu"
      >
        <span className={`block h-[2px] w-6 bg-zinc-300 rounded transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[3.5px]" : ""}`} />
        <span className={`block h-[2px] w-6 bg-zinc-300 rounded transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
        <span className={`block h-[2px] w-6 bg-zinc-300 rounded transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""}`} />
      </button>

      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 md:hidden ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setMenuOpen(false)}
      />

      {/* Mobile menu */}
      <div
        className={`fixed top-0 right-0 h-full w-72 bg-[#0a0815]/95 backdrop-blur-xl border-l border-purple-500/20 z-40 flex flex-col gap-6 pt-28 px-8 transition-transform duration-300 md:hidden ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {navLinks.map((link) => (
          <Link
            key={link.label}
            href={link.href}
            className={
              isActive(link.href)
                ? "text-white text-lg font-semibold tracking-wide"
                : "text-zinc-400 hover:text-white transition-colors duration-300 text-lg font-medium tracking-wide"
            }
          >
            {link.label}
          </Link>
        ))}

        <div className="mt-auto mb-12 flex flex-col gap-3">
          {loading ? (
            <div className="w-full h-10 rounded-full bg-white/5 animate-pulse" />
          ) : user ? (
            <>
              <Link
                href="/dashboard"
                className="glass-button-outline w-full text-center py-3 rounded-full text-sm font-semibold tracking-wide"
                onClick={() => setMenuOpen(false)}
              >
                Painel
              </Link>
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  setMenuOpen(false);
                  router.refresh();
                }}
                className="w-full py-3 rounded-full text-sm font-semibold tracking-wide border border-red-500/30 text-red-400 hover:bg-red-500/10 hover:border-red-500/50 transition-all duration-300 cursor-pointer"
              >
                Sair
              </button>
            </>
          ) : (
            <>
              <Link
                href="/sign-in"
                className="w-full text-center py-3 rounded-full text-sm font-semibold tracking-wide border border-purple-500/25 text-purple-400 hover:bg-purple-500/10 transition-all duration-300"
                onClick={() => setMenuOpen(false)}
              >
                Entrar
              </Link>
              <Link
                href="/sign-up"
                className="glass-button-active w-full text-center py-3 rounded-full text-sm font-semibold tracking-wide"
                onClick={() => setMenuOpen(false)}
              >
                Cadastrar
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
