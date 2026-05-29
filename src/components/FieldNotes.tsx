"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Terminal, Shield, Cpu, RefreshCw, Layers } from "lucide-react";

interface Project {
  id: number;
  title: string;
  desc: string;
  category: "Plugins" | "Discord Bots" | "Websites";
  tags: string[];
  icon: any;
  metric: string;
}

export default function FieldNotes() {
  const [activeFilter, setActiveFilter] = useState<string>("All Engine Matrix");

  const categories = ["All Engine Matrix", "Plugins", "Discord Bots", "Websites"];

  const projects: Project[] = [
    {
      id: 1,
      title: "FoliaCore Performance Adapter",
      desc: "Multi-threaded async scheduler mapping legacy Spigot plugins to multi-region Folia engines. Handles thread synchronization dynamically.",
      category: "Plugins",
      tags: ["Java // Folia", "Redis", "Paper API"],
      icon: Cpu,
      metric: "TPS: 20.00 // ASYNC",
    },
    {
      id: 2,
      title: "BazaarSync Database Router",
      desc: "High-throughput SQL bridge syncing live server economy data, players, and custom items with webstores under 10ms database overhead.",
      category: "Plugins",
      tags: ["Java // Paper", "MySQL", "HikariCP"],
      icon: RefreshCw,
      metric: "SYNC_DELAY: 8ms",
    },
    {
      id: 3,
      title: "Sentinel Guild Anti-Nuke Bot",
      desc: "High-availability Discord automation routing threat analytics through cloud clusters. Automatically flags rogue admins and triggers lockdown protocols.",
      category: "Discord Bots",
      tags: ["Node.js", "Discord.js", "MongoDB"],
      icon: Shield,
      metric: "LOCKDOWN_TIME: < 1s",
    },
    {
      id: 4,
      title: "Nexor Automated Ticket Hub",
      desc: "Ticketing client system with live transcription, automated tagging, and priority assignment tied directly to client billing tiers.",
      category: "Discord Bots",
      tags: ["TypeScript", "Discord.js", "REST API"],
      icon: Terminal,
      metric: "TICKETS: 10K+ / DAY",
    },
    {
      id: 5,
      title: "Nexor Web Portal Suite",
      desc: "Stunning Next.js dashboard linking server analytics, live status logs, dynamic shop integrations, and user management in a unified interface.",
      category: "Websites",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
      icon: Layers,
      metric: "SEO_SCORE: 100/100",
    },
    {
      id: 6,
      title: "Tebex Custom Storefront API",
      desc: "Modular checkout router providing direct API links between Minecraft player UUID sessions and secure payment processors.",
      category: "Websites",
      tags: ["Next.js", "Tebex API", "TypeScript"],
      icon: ExternalLink,
      metric: "CHECKOUT: SSL SECURE",
    },
  ];

  const filteredProjects =
    activeFilter === "All Engine Matrix"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="field-notes" className="relative z-10 py-24 bg-[#0e1015] border-y border-[#1f242e] overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100%_40px] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Header with filters to the right */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <span className="font-mono text-xs tracking-widest text-[#00f2fe] uppercase border border-[#1f242e] bg-[#13151c]/60 px-4 py-1.5 rounded-full inline-block mb-4">
              SHIPPED ARCHITECTURE
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
              Field Notes & Builds
            </h2>
            <p className="mt-2 text-sm text-[#cbd5e1]/60 max-w-md">
              A detailed inspection of recently shipped server integrations, Discord bot arrays, and fast storefronts.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-2 border border-[#1f242e] bg-[#13151c]/50 p-1.5 rounded-xl font-mono text-[10px] tracking-wider shrink-0 max-w-full">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-3 py-2 rounded-lg font-bold transition-all duration-300 cursor-pointer ${
                  activeFilter === cat
                    ? "bg-[#0b0c10] text-[#00f2fe] border border-[#1f242e] shadow-[0_0_12px_rgba(0,242,254,0.1)]"
                    : "text-gray-500 hover:text-white"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Project Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const IconComp = project.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={project.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[#1f242e] bg-[#13151c]/80 p-8 glow-card overflow-hidden"
                >
                  <div>
                    {/* Header info */}
                    <div className="flex justify-between items-center mb-6">
                      <span className="font-mono text-[9px] tracking-widest text-[#00f2fe] bg-[#0b0c10] px-2.5 py-1 rounded border border-[#1f242e]">
                        {project.category.toUpperCase()}
                      </span>
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#0b0c10] text-gray-400 border border-[#1f242e]">
                        <IconComp size={16} />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-sans font-bold text-lg text-white mb-3">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="font-sans text-xs text-[#cbd5e1]/60 leading-relaxed mb-6">
                      {project.desc}
                    </p>
                  </div>

                  <div>
                    {/* Technical tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-[#1f242e]/30">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[9px] text-gray-500 bg-[#0b0c10] px-2 py-0.5 rounded border border-[#1f242e]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Project Status Line */}
                    <div className="flex justify-between items-center font-mono text-[9px] text-gray-500">
                      <span>STATUS_LINE</span>
                      <span className="text-[#4facfe]">{project.metric}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
