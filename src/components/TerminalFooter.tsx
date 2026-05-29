"use client";

import { Terminal } from "lucide-react";

export default function TerminalFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-[#0b0c10] border-t border-[#1f242e] py-10 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-[10px] tracking-wider text-gray-500 text-center md:text-left">
          {/* Left: Copyright and system flags */}
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
            <div className="flex items-center gap-1.5 text-white/80">
              <Terminal size={12} className="text-[#00f2fe]" />
              <span>tasfiq@nexor:~#</span>
            </div>
            <span>
              &copy; {currentYear} NEXOR DEVELOPMENT. ALL RIGHTS RESERVED.
            </span>
          </div>

          {/* Right: Anchors and email endpoints */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <div className="flex items-center gap-1">
              <span className="text-[#cbd5e1]/40">DOMAIN:</span>
              <a
                href="https://tasfiqahmed.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#cbd5e1]/70 hover:text-[#00f2fe] underline decoration-[#1f242e] hover:decoration-[#00f2fe] transition-colors duration-200"
              >
                tasfiqahmed.com
              </a>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[#cbd5e1]/40">CONTACT:</span>
              <a
                href="mailto:contact@tasfiqahmed.com"
                className="text-[#cbd5e1]/70 hover:text-[#00f2fe] underline decoration-[#1f242e] hover:decoration-[#00f2fe] transition-colors duration-200"
              >
                contact@tasfiqahmed.com
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
