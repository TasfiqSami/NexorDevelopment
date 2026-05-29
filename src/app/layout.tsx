import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXOR // High-End Custom Minecraft & Automation Systems",
  description: "Nexor Development is a premier B2B Tech Services agency specializing in high-performance Minecraft plugins (Spigot, Paper, Folia), tailored Discord bot automation, and blazing-fast web solutions.",
  keywords: [
    "Nexor", 
    "Nexor Development", 
    "Minecraft plugins", 
    "Folia development", 
    "Paper Spigot", 
    "Discord bot automation", 
    "Next.js web apps", 
    "B2B Tech Services", 
    "Tasfiq Ahmed"
  ],
  authors: [{ name: "Tasfiq Ahmed", url: "https://tasfiqahmed.com" }],
  metadataBase: new URL("https://tasfiqahmed.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#0b0c10] text-[#e2e8f0]">
        {children}
      </body>
    </html>
  );
}
