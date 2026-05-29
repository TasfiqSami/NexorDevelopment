"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WorkflowGrid from "@/components/WorkflowGrid";
import BuildTracks from "@/components/BuildTracks";
import FieldNotes from "@/components/FieldNotes";
import WorkbenchCrew from "@/components/WorkbenchCrew";
import FaqAccordion from "@/components/FaqAccordion";
import TerminalFooter from "@/components/TerminalFooter";
import DiscordGatewayModal from "@/components/DiscordGatewayModal";
import ChatbotTerminal from "@/components/ChatbotTerminal";

export default function Home() {
  const [isDiscordOpen, setIsDiscordOpen] = useState(false);

  const handleOpenDiscordGateway = () => {
    setIsDiscordOpen(true);
  };

  const handleCloseDiscordGateway = () => {
    setIsDiscordOpen(false);
  };

  const handleOpenQuote = () => {
    // Smooth scroll directly to the founder spotlight section to prompt custom scoping / quote tickets
    const crewSection = document.querySelector("#crew");
    if (crewSection) {
      crewSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0b0c10] text-[#e2e8f0] flex flex-col justify-between selection:bg-[#00f2fe]/30 selection:text-[#00f2fe]">
      {/* Global Navbar */}
      <Navbar
        onOpenDiscordGateway={handleOpenDiscordGateway}
        onOpenQuote={handleOpenQuote}
      />

      {/* Main Page Layout */}
      <main className="flex-1 flex flex-col">
        {/* Hero Landing */}
        <Hero onOpenQuote={handleOpenQuote} />

        {/* Development Pipeline Workflow banner */}
        <WorkflowGrid />

        {/* Build Tracks Core Services */}
        <BuildTracks onSelectService={handleOpenQuote} />

        {/* Portfolio Dynamic Filtering Showcase */}
        <FieldNotes />

        {/* Founder Resume Spotlight */}
        <WorkbenchCrew />

        {/* Frequently Asked Questions */}
        <FaqAccordion />
      </main>

      {/* Terminal Copyright Footer */}
      <TerminalFooter />

      {/* Licensing Gateway Modal */}
      <DiscordGatewayModal
        isOpen={isDiscordOpen}
        onClose={handleCloseDiscordGateway}
      />

      {/* Persistent AI support Chatbot Terminal */}
      <ChatbotTerminal />
    </div>
  );
}
