"use client";

import { motion, type Variants } from "framer-motion";
import { Github, Send, Mail, Terminal, TerminalSquare } from "lucide-react";

export default function WorkbenchCrew() {
  const skills = [
    "Folia Async Task Scheduling",
    "Tailored Discord Bot Automations",
    "High-Performance Web Engines",
    "Database Thread Pooling & Sync",
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <section id="crew" className="relative z-10 py-24 bg-[#0b0c10] overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[40%] left-[10%] w-[250px] h-[250px] rounded-full radial-glow-green opacity-20 pointer-events-none" />

      <div className="mx-auto max-w-4xl px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs tracking-widest text-[#00f2fe] uppercase border border-[#1f242e] bg-[#13151c]/60 px-4 py-1.5 rounded-full inline-block mb-4">
            ENGINEERING UNIT
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
            The Workbench Crew
          </h2>
          <p className="mt-2 text-sm text-[#cbd5e1]/60">
            Meet the primary architectural designer behind Nexor's software pipelines.
          </p>
        </div>

        {/* Founder Spotlight Card */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="relative flex flex-col md:flex-row items-center md:items-stretch gap-8 rounded-2xl border border-[#1f242e] bg-[#13151c]/80 p-8 md:p-10 glow-card"
        >
          {/* Left: Avatar Block */}
          <div className="flex flex-col items-center justify-center shrink-0">
            <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00f2fe] to-[#4facfe] p-[1.5px] shadow-[0_0_25px_rgba(0,242,254,0.2)]">
              <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#0b0c10] font-sans text-3xl font-black tracking-tight text-white">
                TA
              </div>
              {/* Pulse status indicator dot */}
              <div className="absolute bottom-2 right-2 h-4 w-4 rounded-full border-[2.5px] border-[#13151c] bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
            </div>
            <span className="font-mono text-[10px] tracking-widest text-gray-500 mt-4">
              USER // founder
            </span>
          </div>

          {/* Right: Info Block */}
          <div className="flex flex-col justify-between flex-1 text-center md:text-left">
            <div>
              {/* Title / Name */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-sans text-xl font-bold text-white">
                    Tasfiq Ahmed
                  </h3>
                  <span className="font-mono text-xs tracking-wider text-[#00f2fe]">
                    Founder & Lead Engineer
                  </span>
                </div>
                <div className="flex justify-center md:justify-end gap-2.5">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1f242e] bg-[#0b0c10] text-[#cbd5e1] hover:border-[#00f2fe] hover:text-[#00f2fe] transition-colors"
                  >
                    <Github size={14} />
                  </a>
                  <a
                    href="https://discord.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1f242e] bg-[#0b0c10] text-[#cbd5e1] hover:border-[#00f2fe] hover:text-[#00f2fe] transition-colors"
                  >
                    <Send size={14} />
                  </a>
                  <a
                    href="mailto:contact@tasfiqahmed.com"
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1f242e] bg-[#0b0c10] text-[#cbd5e1] hover:border-[#00f2fe] hover:text-[#00f2fe] transition-colors"
                  >
                    <Mail size={14} />
                  </a>
                </div>
              </div>

              {/* Bio summary */}
              <p className="font-sans text-sm text-[#cbd5e1]/70 leading-relaxed mb-6">
                Specializing in performance-driven software architecture, automated server integrations, and zero-dependency designs. Focused on scaling heavy thread networks for gaming server frameworks and low-latency API routers.
              </p>

              {/* Competencies */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                {skills.map((skill, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 font-mono text-[10px] text-gray-500 bg-[#0b0c10] p-2.5 rounded-lg border border-[#1f242e]"
                  >
                    <TerminalSquare size={12} className="text-[#00f2fe]" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Git footprint footer */}
            <div className="flex justify-between items-center font-mono text-[9px] text-gray-500 border-t border-[#1f242e]/50 pt-4 mt-4">
              <span>GIT_FOOTPRINT: COMPILATION_SUCCESS</span>
              <span>COMMITS: 1,480 // PUSHES</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
