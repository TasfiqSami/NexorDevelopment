"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Shield, Key, RefreshCw, X, MessageSquare, AlertCircle } from "lucide-react";
import { useState } from "react";

interface DiscordGatewayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DiscordGatewayModal({ isOpen, onClose }: DiscordGatewayModalProps) {
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  const handleDiscordLogin = () => {
    setLoading(true);
    // Simulate OAuth handshake
    setTimeout(() => {
      setLoading(false);
      setVerified(true);
    }, 2000);
  };

  const resetState = () => {
    setVerified(false);
    setLoading(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetState}
            className="fixed inset-0 bg-[#0b0c10]/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="relative z-10 w-full max-w-md overflow-hidden rounded-2xl border border-[#1f242e] bg-[#13151c] p-8 shadow-2xl"
          >
            {/* Ambient Accent Radial Glow */}
            <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-[#00f2fe]/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-[#4facfe]/10 blur-3xl pointer-events-none" />

            {/* Close button */}
            <button
              onClick={resetState}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors duration-200"
              aria-label="Close modal"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="mb-6 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-tr from-[#5865F2] to-[#4752C4] shadow-[0_4px_20px_rgba(88,101,242,0.4)]">
                <Shield className="text-white" size={28} />
              </div>
              <h3 className="font-mono text-sm tracking-widest text-[#00f2fe] uppercase">
                00 // SECURE GATEWAY
              </h3>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-white font-sans">
                Client License Portal
              </h2>
              <p className="mt-2 text-sm text-[#cbd5e1]/60">
                Authorize via Discord to verify plugin licenses and access specialized developer staging tools.
              </p>
            </div>

            {/* Simulated Content Stages */}
            {!verified ? (
              <div>
                {/* Authorization Features List */}
                <div className="mb-8 space-y-4 rounded-xl border border-[#1f242e] bg-[#0b0c10]/40 p-4 font-mono text-xs">
                  <div className="flex items-start gap-3">
                    <Key size={16} className="mt-0.5 text-[#00f2fe]" />
                    <div>
                      <span className="text-[#e2e8f0] block font-semibold">Active Licenses</span>
                      <span className="text-gray-500">Query Folia, Paper, and Spigot builds tied to your ID.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MessageSquare size={16} className="mt-0.5 text-[#00f2fe]" />
                    <div>
                      <span className="text-[#e2e8f0] block font-semibold">Staging & Configs</span>
                      <span className="text-gray-500">Download configurations and sync Discord guild support roles.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <RefreshCw size={16} className="mt-0.5 text-[#00f2fe] (loading ? 'animate-spin' : '')" />
                    <div>
                      <span className="text-[#e2e8f0] block font-semibold">Automated Webhooks</span>
                      <span className="text-gray-500">Instantly update server setups with direct git deploy integrations.</span>
                    </div>
                  </div>
                </div>

                {/* Submit Action */}
                <button
                  disabled={loading}
                  onClick={handleDiscordLogin}
                  className="relative flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-[#5865F2] to-[#4752C4] px-5 py-3.5 font-sans font-semibold text-white shadow-lg shadow-[#5865F2]/25 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#5865F2]/40 disabled:pointer-events-none disabled:opacity-50 cursor-pointer"
                >
                  {loading ? (
                    <>
                      <RefreshCw size={18} className="animate-spin" />
                      <span>Validating Auth Handshake...</span>
                    </>
                  ) : (
                    <>
                      <svg className="h-5 w-5 fill-current" viewBox="0 0 127.14 96.36">
                        <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.5-5c.9-.65,1.76-1.34,2.58-2a75.58,75.58,0,0,0,73,0c.83.71,1.68,1.4,2.58,2a68.69,68.69,0,0,1-10.5,5,77.84,77.84,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.87,50.12,123.77,27.27,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.9,46,53.9,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.14,46,96.14,53,91,65.69,84.69,65.69Z" />
                      </svg>
                      <span>Sign In with Discord</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <Shield size={24} />
                </div>
                <h4 className="text-lg font-bold text-white">Authorization Successful</h4>
                <p className="mt-2 text-sm text-[#cbd5e1]/60">
                  Session authenticated. System resolved client license footprint for <span className="text-white font-semibold">User#0001</span>.
                </p>
                <div className="mt-6 flex flex-col gap-2 font-mono text-xs rounded-lg bg-[#0b0c10] p-3 text-[#10b981] border border-emerald-500/10">
                  <div>// SESSION METRIC FLAGS</div>
                  <div>FOLIA_TUNER: OK</div>
                  <div>LICENSE_VERIFIED: TRUE</div>
                  <div>STAGE_AUTH_TOKEN: NEXOR_STAGE_9a910f</div>
                </div>
                <button
                  onClick={resetState}
                  className="mt-6 w-full rounded-xl border border-[#1f242e] bg-[#13151c] py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#1f242e] cursor-pointer"
                >
                  Return to Matrix Layout
                </button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
