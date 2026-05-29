"use client";

import { motion, type Variants } from "framer-motion";
import { ClipboardList, Cpu, Rocket } from "lucide-react";

export default function WorkflowGrid() {
  const steps = [
    {
      num: "01 // BRIEF BEFORE CODE",
      title: "Rigorous Scoping & Profiling",
      desc: "Before a single package import, we blueprint the database schema, network latency expectations, and execution flow. This prevents architectural bottlenecks down the line.",
      icon: ClipboardList,
      metrics: "LATENCY_TARGET: < 12ms",
    },
    {
      num: "02 // TEST-SERVER ISOLATION",
      title: "Performance Simulation",
      desc: "All builds are staged on physical dedicated nodes. We stress-test plugins under simulated 200+ player counts to profile garbage collection patterns and avoid CPU spikes.",
      icon: Cpu,
      metrics: "TPS_STABILITY: 20.00 / 20",
    },
    {
      num: "03 // LAUNCH HANDOFF",
      title: "Optimized Handoff & Flags",
      desc: "We hand over modular source structures alongside tailor-made JVM flag sets (Aikar's flags, Folia async tuning) for optimal thread allocation and heap management.",
      icon: Rocket,
      metrics: "GC_PAUSE_LIMIT: < 15ms",
    },
  ];

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  return (
    <section className="relative z-10 bg-[#0e1015] border-y border-[#1f242e] py-16 overflow-hidden">
      {/* Background Grid Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100px_100px] opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:divide-x md:divide-[#1f242e]"
        >
          {steps.map((step, idx) => {
            const IconComponent = step.icon;
            return (
              <motion.div
                key={step.num}
                variants={itemVariants}
                className={`flex flex-col justify-between p-4 md:px-8 ${
                  idx === 0 ? "md:pl-0" : idx === 2 ? "md:pr-0" : ""
                }`}
              >
                <div className="space-y-4">
                  {/* Monospaced Indicator */}
                  <span className="font-mono text-xs tracking-widest text-[#00f2fe] block">
                    {step.num}
                  </span>

                  {/* Title & Icon */}
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#13151c] text-[#cbd5e1] border border-[#1f242e]">
                      <IconComponent size={18} />
                    </div>
                    <h3 className="font-sans font-bold text-lg text-white">
                      {step.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-sm text-[#cbd5e1]/60 leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                {/* Technical prices / startup flag tags at the bottom */}
                <div className="mt-8 pt-4 border-t border-[#1f242e]/50 flex justify-between items-center font-mono text-[10px] text-gray-500">
                  <span>METRIC_FLAG</span>
                  <span className="text-[#4facfe] bg-[#13151c] px-2.5 py-1 rounded border border-[#1f242e]">
                    {step.metrics}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
