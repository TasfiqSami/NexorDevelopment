"use client";

import { motion, type Variants } from "framer-motion";
import { Gamepad2, MessageSquareCode, Globe, Terminal, CheckCircle2 } from "lucide-react";

interface BuildTracksProps {
  onSelectService: () => void;
}

export default function BuildTracks({ onSelectService }: BuildTracksProps) {
  const tracks = [
    {
      num: "TRACK // 01",
      title: "Minecraft Plugins & Setups",
      desc: "Tailored Spigot, Paper, and async Folia solutions. Engineered to scale, eliminating garbage collection lag and optimizing DB transactions.",
      price: "$49 USD",
      icon: Gamepad2,
      features: [
        "Folia multi-threaded safety",
        "High-throughput SQL/Redis",
        "Custom event listeners",
        "GC profiling & JVM advice",
      ],
    },
    {
      num: "TRACK // 02",
      title: "Discord Bot Architecture",
      desc: "Blazing-fast Node.js automated Discord frameworks. Highly secure, handling event listeners, OAuth database syncs, and payment gateways.",
      price: "$39 USD",
      icon: MessageSquareCode,
      features: [
        "Advanced command handlers",
        "Secure token authentication",
        "Stripe & Tebex integration",
        "Real-time database sync",
      ],
    },
    {
      num: "TRACK // 03",
      title: "Custom Web Solutions",
      desc: "Vibrant, high-conversion landing pages, complex webapps, and custom store API modules. Designed with extreme responsiveness and sub-second load speeds.",
      price: "$99 USD",
      icon: Globe,
      features: [
        "React & Next.js frameworks",
        "Tailwind-styled animations",
        "SEO semantic architecture",
        "Direct server status integrations",
      ],
    },
  ];

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const cardContainerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 70, damping: 14 },
    },
  };

  return (
    <section id="services" className="relative z-10 py-24 bg-[#0b0c10] overflow-hidden">
      {/* Background ambient light */}
      <div className="absolute top-[30%] right-[10%] w-[300px] h-[300px] rounded-full radial-glow opacity-30 pointer-events-none" />

      <div className="mx-auto max-w-7xl px-6 md:px-8">
        {/* Section Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs tracking-widest text-[#00f2fe] uppercase border border-[#1f242e] bg-[#13151c]/60 px-4 py-1.5 rounded-full inline-block mb-4">
            CORE CAPABILITIES
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white font-sans">
            Build Tracks & Engines
          </h2>
          <p className="mt-4 text-base text-[#cbd5e1]/60 max-w-lg mx-auto">
            Choose a specialized execution path. Each is tuned for speed, thread safety, and modularity.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={cardContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {tracks.map((track) => {
            const IconComp = track.icon;
            return (
              <motion.div
                key={track.num}
                variants={cardVariants}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#1f242e] bg-[#13151c]/80 p-8 glow-card overflow-hidden"
              >
                {/* Subtle top indicator bar */}
                <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#00f2fe]/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div>
                  {/* Header / Number / Icon */}
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-mono text-xs tracking-widest text-gray-500">
                      {track.num}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0b0c10] text-[#00f2fe] border border-[#1f242e] transition-transform duration-300 group-hover:scale-110">
                      <IconComp size={20} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-sans font-bold text-xl text-white mb-3">
                    {track.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-sm text-[#cbd5e1]/60 leading-relaxed mb-6">
                    {track.desc}
                  </p>

                  {/* Features bullet list */}
                  <ul className="space-y-2.5 font-sans text-xs text-[#cbd5e1]/80 mb-8 border-t border-[#1f242e]/50 pt-6">
                    {track.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2.5">
                        <CheckCircle2 size={14} className="text-[#00f2fe]/80 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer section: Starting Price + CTA Button */}
                <div className="flex justify-between items-center border-t border-[#1f242e]/50 pt-6 mt-auto">
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] tracking-wider text-gray-500 uppercase">
                      STARTING AT
                    </span>
                    <span className="font-mono text-lg font-black text-[#00f2fe]">
                      {track.price}
                    </span>
                  </div>
                  <button
                    onClick={onSelectService}
                    className="flex items-center gap-1.5 rounded-lg border border-[#1f242e] bg-[#0b0c10] px-4 py-2 font-mono text-[10px] tracking-widest text-white transition-all duration-300 hover:border-[#00f2fe] hover:text-[#00f2fe] cursor-pointer"
                  >
                    SELECT PATH
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
