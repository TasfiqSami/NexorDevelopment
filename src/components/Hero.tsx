"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight, Activity, Terminal, Code, Cpu } from "lucide-react";

interface HeroProps {
  onOpenQuote: () => void;
}

export default function Hero({ onOpenQuote }: HeroProps) {
  const handleInspectWork = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const targetElement = document.querySelector("#field-notes");
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: "blur(6px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { type: "spring", stiffness: 100, damping: 15 },
    },
  };

  const metricBoxVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { type: "spring", stiffness: 80, damping: 12 },
    },
  };

  return (
    <section id="home" className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      {/* Ambient background glows */}
      <div className="absolute inset-0 z-0 cyber-grid opacity-60 pointer-events-none" />
      <div className="absolute top-[15%] left-[5%] w-[40vw] h-[40vw] max-w-[450px] max-h-[450px] rounded-full radial-glow pointer-events-none" />
      <div className="absolute bottom-[10%] right-[5%] w-[35vw] h-[35vw] max-w-[350px] max-h-[350px] rounded-full radial-glow-green opacity-40 pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-8 w-full">
        {/* Main Asymmetric Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Left: Headline & Core Text */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Status tag */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-[#1f242e] bg-[#13151c]/60 px-4 py-1.5 font-mono text-[10px] tracking-widest text-[#00f2fe] mb-8"
            >
              <Terminal size={12} />
              SYSTEMS: ONLINE // VERSION 2.4
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.08] mb-6"
            >
              Custom server <br className="hidden sm:inline" />
              systems with <br />
              <span className="bg-gradient-to-r from-[#00f2fe] via-[#2cb6ff] to-[#4facfe] bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(0,242,254,0.15)]">
                fingerprints.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="font-sans text-base sm:text-lg text-[#cbd5e1]/70 max-w-xl leading-relaxed mb-10"
            >
              We compile ultra-efficient Minecraft server plugins (Spigot, Paper, Folia), integrate intelligent automated Discord infrastructure, and develop modern B2B web applications. No dependency bloat. Just pure engineering.
            </motion.p>

            {/* Dual CTA Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 w-full sm:w-auto">
              <button
                onClick={onOpenQuote}
                className="relative flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00f2fe] to-[#4facfe] px-6 py-4 font-mono text-xs font-bold tracking-widest text-[#0b0c10] shadow-[0_4px_20px_rgba(0,242,254,0.3)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,242,254,0.5)] cursor-pointer w-full sm:w-auto"
              >
                OPEN A BUILD TICKET
                <ArrowUpRight size={14} className="stroke-[2.5]" />
              </button>
              <button
                onClick={handleInspectWork}
                className="flex items-center justify-center gap-2 rounded-xl border border-[#1f242e] bg-[#13151c]/40 backdrop-blur-sm px-6 py-4 font-mono text-xs font-bold tracking-widest text-white transition-all duration-300 hover:bg-[#13151c] hover:border-[#00f2fe]/50 hover:-translate-y-0.5 cursor-pointer w-full sm:w-auto"
              >
                INSPECT SHIPPED WORK
              </button>
            </motion.div>
          </div>

          {/* Right: 2x2 Metric Data Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {/* Metric 1: Shipped Builds */}
            <motion.div
              variants={metricBoxVariants}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#1f242e] bg-[#13151c]/80 p-6 glow-card"
            >
              <div className="flex justify-between items-start mb-6">
                <Code className="text-[#00f2fe] transition-transform duration-300 group-hover:scale-110" size={20} />
                <span className="font-mono text-[9px] tracking-widest text-gray-500">MTRX // 01</span>
              </div>
              <div>
                <span className="font-mono text-3xl font-black tracking-tight text-white block">
                  50+
                </span>
                <span className="font-sans text-xs font-semibold text-[#cbd5e1]/50 tracking-wider uppercase mt-2 block">
                  Shipped Builds
                </span>
              </div>
            </motion.div>

            {/* Metric 2: Tickets Closed */}
            <motion.div
              variants={metricBoxVariants}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#1f242e] bg-[#13151c]/80 p-6 glow-card"
            >
              <div className="flex justify-between items-start mb-6">
                <Terminal className="text-[#00f2fe] transition-transform duration-300 group-hover:scale-110" size={20} />
                <span className="font-mono text-[9px] tracking-widest text-gray-500">MTRX // 02</span>
              </div>
              <div>
                <span className="font-mono text-3xl font-black tracking-tight text-white block">
                  100+
                </span>
                <span className="font-sans text-xs font-semibold text-[#cbd5e1]/50 tracking-wider uppercase mt-2 block">
                  Tickets Closed
                </span>
              </div>
            </motion.div>

            {/* Metric 3: Client Rating */}
            <motion.div
              variants={metricBoxVariants}
              className="group relative flex flex-col justify-between rounded-2xl border border-[#1f242e] bg-[#13151c]/80 p-6 glow-card"
            >
              <div className="flex justify-between items-start mb-6">
                <Cpu className="text-[#00f2fe] transition-transform duration-300 group-hover:scale-110" size={20} />
                <span className="font-mono text-[9px] tracking-widest text-gray-500">MTRX // 03</span>
              </div>
              <div>
                <span className="font-mono text-3xl font-black tracking-tight text-white block">
                  4.9/5
                </span>
                <span className="font-sans text-xs font-semibold text-[#cbd5e1]/50 tracking-wider uppercase mt-2 block">
                  Client Rating
                </span>
              </div>
            </motion.div>

            {/* Metric 4: Active Monitoring (Flashing Green Pulse) */}
            <motion.div
              variants={metricBoxVariants}
              className="group relative flex flex-col justify-between rounded-2xl border border-emerald-500/20 bg-[#13151c]/80 p-6 shadow-[inset_0_0_12px_rgba(16,185,129,0.05)] transition-all duration-300 hover:border-emerald-500/40 hover:shadow-[0_0_20px_rgba(16,185,129,0.1)]"
            >
              <div className="flex justify-between items-start mb-6">
                <Activity className="text-emerald-400" size={20} />
                <span className="font-mono text-[9px] tracking-widest text-emerald-500/60">SYS // MON</span>
              </div>
              <div>
                <div className="flex items-center gap-2 mt-1">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
                  </span>
                  <span className="font-mono text-sm font-bold text-white tracking-tight">
                    24/7 Monitoring
                  </span>
                </div>
                <span className="font-sans text-[10px] font-semibold text-emerald-500/60 tracking-wider uppercase mt-2.5 block">
                  Thread Active
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
