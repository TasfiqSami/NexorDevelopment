"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Terminal, Loader2 } from "lucide-react";

interface Message {
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

export default function ChatbotTerminal() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "System initialized. Greetings, Client. I am Nexor Core AI. How can I assist with your Minecraft engine (Paper/Folia), Discord bot automation, or custom web solutions today?",
      timestamp: getFormattedTime(),
    },
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  function getFormattedTime() {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  }

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userText = inputVal.trim();
    const newMsg: Message = {
      sender: "user",
      text: userText,
      timestamp: getFormattedTime(),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputVal("");
    setIsTyping(true);

    // Simulate AI thinking and responding
    setTimeout(() => {
      setIsTyping(false);
      const botResponse: Message = {
        sender: "bot",
        text: generateBotAnswer(userText),
        timestamp: getFormattedTime(),
      };
      setMessages((prev) => [...prev, botResponse]);
    }, 1200);
  };

  const generateBotAnswer = (text: string): string => {
    const cleanText = text.toLowerCase();

    if (cleanText.includes("price") || cleanText.includes("cost") || cleanText.includes("pay") || cleanText.includes("fee")) {
      return "Nexor Development tracks start at: Minecraft Plugins ($49 USD), Discord Automation ($39 USD), Custom Web ($99 USD). Note: We operate under a 50% upfront retainer structure. Balance due on successful staging validation.";
    }
    
    if (cleanText.includes("minecraft") || cleanText.includes("folia") || cleanText.includes("paper") || cleanText.includes("plugin") || cleanText.includes("spigot")) {
      return "Our Minecraft systems are optimized for Folia multi-threaded regions and Paper engines. We stress-test up to 200+ simulated players on private staging nodes to guarantee stable 20.0 TPS before handoff.";
    }

    if (cleanText.includes("discord") || cleanText.includes("bot") || cleanText.includes("automation")) {
      return "Discord bot setups are compiled using highly secure Node.js command handlers. We implement secure OAuth 2.0 logins (like the Client Hub gateway), database syncing, and Stripe integrations.";
    }

    if (cleanText.includes("web") || cleanText.includes("site") || cleanText.includes("webstore") || cleanText.includes("nextjs")) {
      return "Our web layouts leverage Next.js App Router and Tailwind CSS for sub-second speeds. We also offer Tebex / custom store integration APIs linking directly to game-server UUID hooks.";
    }

    if (cleanText.includes("onboard") || cleanText.includes("ticket") || cleanText.includes("contact") || cleanText.includes("quote")) {
      return "To start a build track, please open a Ticket by emailing us directly at contact@tasfiqahmed.com or click 'Get a Quote' to trigger our client questionnaire.";
    }

    if (cleanText.includes("hello") || cleanText.includes("hi") || cleanText.includes("hey") || cleanText.includes("founder")) {
      return "Hello! I am the Nexor Core AI. If you need direct assistance from our founder, Tasfiq Ahmed, you can email contact@tasfiqahmed.com or sync your details via the Discord Client Hub.";
    }

    return "Message processed by Core. For custom project estimates, retainer agreements, or staging logs, please contact us at contact@tasfiqahmed.com. You can also sign in via Client Hub to review licenses.";
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", duration: 0.35 }}
            className="w-[340px] sm:w-[380px] h-[480px] rounded-2xl border border-[#1f242e] bg-[#13151c] shadow-2xl flex flex-col overflow-hidden mb-4"
          >
            {/* Header */}
            <div className="bg-[#0b0c10] border-b border-[#1f242e] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex h-7 w-7 items-center justify-center rounded bg-[#13151c] text-[#00f2fe] border border-[#1f242e]">
                  <Terminal size={14} />
                </div>
                <div className="text-left">
                  <h4 className="font-mono text-[10px] font-black tracking-widest text-[#00f2fe]">
                    NEXOR // CORE_AI
                  </h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[9px] font-mono text-gray-500">SYS_THREAD: ONLINE</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
                aria-label="Close chat"
              >
                <X size={16} />
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-[#0b0c10]/20 scrollbar-thin">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1 font-mono text-[8px] text-gray-500">
                    <span>{msg.sender === "user" ? "CLIENT" : "CORE_AI"}</span>
                    <span>•</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 font-sans text-xs leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-gradient-to-tr from-[#00f2fe] to-[#4facfe] text-[#0b0c10] font-semibold rounded-tr-none"
                        : "bg-[#1d212b]/80 text-[#e2e8f0] border border-[#1f242e]/60 rounded-tl-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing State */}
              {isTyping && (
                <div className="flex flex-col items-start">
                  <div className="flex items-center gap-1.5 mb-1 font-mono text-[8px] text-gray-500">
                    <span>CORE_AI</span>
                    <span>•</span>
                    <span>THINKING</span>
                  </div>
                  <div className="flex items-center gap-2 rounded-xl bg-[#1d212b]/50 border border-[#1f242e]/40 px-3.5 py-2.5 text-gray-500">
                    <Loader2 size={12} className="animate-spin text-[#00f2fe]" />
                    <span className="font-mono text-[10px]">Compiling response...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Footer Form */}
            <form
              onSubmit={handleSendMessage}
              className="bg-[#0b0c10] border-t border-[#1f242e] p-3 flex gap-2"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Ask Core AI about builds or prices..."
                className="flex-1 bg-[#13151c] border border-[#1f242e] rounded-lg px-3 py-2 font-sans text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#00f2fe]/50 transition-colors"
              />
              <button
                type="submit"
                disabled={!inputVal.trim()}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-[#00f2fe] to-[#4facfe] text-[#0b0c10] hover:shadow-[0_0_10px_rgba(0,242,254,0.3)] transition-shadow disabled:opacity-40 disabled:pointer-events-none cursor-pointer shrink-0"
              >
                <Send size={12} className="stroke-[2.5]" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating circular button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-[#00f2fe] to-[#4facfe] text-[#0b0c10] shadow-[0_4px_20px_rgba(0,242,254,0.4)] hover:shadow-[0_8px_30px_rgba(0,242,254,0.6)] cursor-pointer"
        aria-label="Toggle AI support chat"
      >
        <MessageSquare size={22} className="stroke-[2.5]" />
      </motion.button>
    </div>
  );
}
