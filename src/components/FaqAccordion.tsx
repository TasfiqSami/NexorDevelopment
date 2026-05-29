"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, Terminal, MessageSquare } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
  num: string;
}

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      num: "FAQ // 01",
      question: "How does the project onboarding process begin?",
      answer: "Every project begins with a scoping phase. We review your specifications, draw out a sequence execution map, and define database structures. This scoping brief must be finalized and signed off by both teams before a single line of codebase is written.",
    },
    {
      num: "FAQ // 02",
      question: "What are the payment structures for custom builds?",
      answer: "We operate on a strict 50% upfront retainer policy. Once the retainer is confirmed, we allocate dedicated engineering resources and schedule your build track. The remaining 50% balance is settled upon successful staging server verification and approval of the completed build.",
    },
    {
      num: "FAQ // 03",
      question: "What are the typical execution timelines for diagnostics?",
      answer: "Diagnostics are completed within 48 to 72 hours of retainer confirmation. During this window, we run dependency checks, profile the staging environment, and log resource usage. General project delivery cycles depend on the scope, but diagnostics ensure zero-lag startup maps.",
    },
    {
      num: "FAQ // 04",
      question: "How do you test and validate builds on staging servers?",
      answer: "All builds are deployed to private dedicated sandboxes (Paper/Folia nodes) matching your target hardware. We stress-test utilizing simulated bot networks to verify garbage collection pauses, DB query delays, and thread allocations under high player loads.",
    },
  ];

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative z-10 py-24 bg-[#0e1015] border-y border-[#1f242e] overflow-hidden">
      {/* Accent glow orb */}
      <div className="absolute top-[20%] left-[50%] -translate-x-1/2 w-[350px] h-[350px] rounded-full radial-glow opacity-25 pointer-events-none" />

      <div className="mx-auto max-w-3xl px-6 md:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="font-mono text-xs tracking-widest text-[#00f2fe] uppercase border border-[#1f242e] bg-[#13151c]/60 px-4 py-1.5 rounded-full inline-block mb-4">
            RESOLVING AMBIGUITY
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-sans">
            Frequently Asked Queries
          </h2>
          <p className="mt-2 text-sm text-[#cbd5e1]/60">
            Clear, transparent answers regarding payment retainers, execution cycles, and staging tests.
          </p>
        </div>

        {/* Accordion container */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`rounded-xl border transition-all duration-300 ${
                  isOpen
                    ? "border-[#00f2fe]/40 bg-[#13151c] shadow-[0_0_15px_rgba(0,242,254,0.05)]"
                    : "border-[#1f242e] bg-[#13151c]/40 hover:border-[#1f242e]/80"
                }`}
              >
                {/* Question Row Button */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-start gap-4">
                    <HelpCircle
                      size={20}
                      className={`mt-0.5 shrink-0 transition-colors duration-300 ${
                        isOpen ? "text-[#00f2fe]" : "text-gray-500"
                      }`}
                    />
                    <div className="space-y-1">
                      <span className="font-mono text-[9px] tracking-widest text-gray-500 block">
                        {faq.num}
                      </span>
                      <span className="font-sans font-bold text-sm sm:text-base text-white">
                        {faq.question}
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-gray-400 transition-transform duration-300 shrink-0 ${
                      isOpen ? "rotate-180 text-[#00f2fe]" : ""
                    }`}
                  />
                </button>

                {/* Animated Answer Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pl-14 border-t border-[#1f242e]/30 pt-4">
                        <p className="font-sans text-xs sm:text-sm text-[#cbd5e1]/70 leading-relaxed">
                          {faq.answer}
                        </p>
                        <div className="mt-4 flex items-center gap-2 font-mono text-[9px] text-[#00f2fe]/60">
                          <Terminal size={10} />
                          <span>RESOLVED_ACCORDION_FLAG: OK</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
