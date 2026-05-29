"use client";

import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, X, ShieldAlert } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onOpenDiscordGateway: () => void;
  onOpenQuote: () => void;
}

export default function Navbar({ onOpenDiscordGateway, onOpenQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "HOME", href: "#home" },
    { label: "SERVICES", href: "#services" },
    { label: "FIELD NOTES", href: "#field-notes" },
    { label: "FAQ", href: "#faq" },
  ];

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-[#0b0c10]/85 backdrop-blur-md border-b border-[#1f242e] py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 md:px-8">
          <nav className="flex items-center justify-between">
            {/* Left: Brand Emblem & Title */}
            <a
              href="#home"
              onClick={(e) => handleScrollToSection(e, "#home")}
              className="group flex items-center gap-3 cursor-pointer"
            >
              <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#00f2fe] to-[#4facfe] p-[1.5px] transition-transform duration-300 group-hover:scale-105 shadow-[0_0_15px_rgba(0,242,254,0.3)]">
                <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-[#13151c] text-sm font-extrabold text-white">
                  N
                </div>
              </div>
              <span className="font-mono text-lg font-black tracking-[0.2em] bg-gradient-to-r from-white via-[#e2e8f0] to-[#94a3b8] bg-clip-text text-transparent">
                NEXOR.
              </span>
            </a>

            {/* Center: Monospaced Nav Links */}
            <div className="hidden md:flex items-center gap-1 font-mono text-[11px] tracking-widest text-[#cbd5e1]/60">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScrollToSection(e, item.href)}
                  className="px-4 py-2 hover:text-[#00f2fe] hover:bg-[#13151c]/50 rounded-md transition-all duration-200"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Right: Client Hub & Get a Quote */}
            <div className="hidden md:flex items-center gap-4">
              <button
                onClick={onOpenDiscordGateway}
                className="flex items-center gap-1.5 font-mono text-[11px] tracking-widest text-[#cbd5e1]/70 hover:text-white transition-colors duration-200 cursor-pointer"
              >
                <ShieldAlert size={14} className="text-[#00f2fe]" />
                CLIENT HUB
              </button>
              <button
                onClick={onOpenQuote}
                className="relative flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#00f2fe] to-[#4facfe] px-4 py-2 font-mono text-[11px] font-bold tracking-widest text-[#0b0c10] shadow-[0_4px_15px_rgba(0,242,254,0.25)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,242,254,0.4)] cursor-pointer"
              >
                GET A QUOTE
                <ArrowUpRight size={14} className="stroke-[2.5]" />
              </button>
            </div>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-[#1f242e] bg-[#13151c] text-[#cbd5e1] hover:text-white transition-colors"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[60px] z-35 md:hidden border-b border-[#1f242e] bg-[#13151c]/95 backdrop-blur-lg px-6 py-6 shadow-2xl"
          >
            <div className="flex flex-col gap-5 font-mono text-[12px] tracking-widest">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleScrollToSection(e, item.href)}
                  className="py-1 text-[#cbd5e1]/80 hover:text-[#00f2fe]"
                >
                  {item.label}
                </a>
              ))}
              <div className="h-[1px] bg-[#1f242e] my-1" />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDiscordGateway();
                }}
                className="flex items-center gap-2 py-1 text-left text-[#cbd5e1]/80 hover:text-white"
              >
                <ShieldAlert size={14} className="text-[#00f2fe]" />
                CLIENT HUB
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-[#00f2fe] to-[#4facfe] py-3 text-center font-bold text-[#0b0c10]"
              >
                GET A QUOTE
                <ArrowUpRight size={14} className="stroke-[2.5]" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
