// components/Hero/heroData.js
// Small data set needed by the parent Hero shell on every device.
// Keep this file lean — anything only used inside the tablet mockup
// belongs in tabletData.js instead, so it ships only in that lazy chunk.

import { Shield, SearchCheck, Globe, Blocks, Cpu, Terminal } from "lucide-react";

export const NAV_LINKS = [
  { label: "Projects",     href: "/work" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Skills",       href: "/skills" },
  { label: "About",        href: "/about" },
  { label: "DoItWithAI",   href: "https://doitwithai.tools" },
  { label: "Contact",      href: "/contact" },
];

export const ROLES = [
  {
    label: "Founder & AI SEO Builder",
    color: "#E3B341",
    icon: Globe,
  },
  {
    label: "Full-Stack AI SaaS Builder",
    color: "#00D9FF",
    icon: Cpu,
  },
  {
    label: "AI Agent & Chatbot Developer",
    color: "#f97316",
    icon: Terminal,
  },
  {
    label: "Technical SEO & AI Search Strategist",
    color: "#22c55e",
    icon: SearchCheck,
  },
  {
    label: "Content & Growth Systems Designer",
    color: "#facc15",
    icon: Blocks,
  },
  {
    label: "Systems Researcher & Framework Creator",
    color: "#a78bfa",
    icon: Shield,
  },
];

export const GOLD = "#E3B341";
export const ACCENT_THEMES = [
  { name: "Royal Gold",    value: "#E3B341", ink: "#2E2106" },
  { name: "LIONXE Blue",   value: "#4D7BFF", ink: "#FFFFFF" },
  { name: "Electric Cyan", value: "#00D9FF", ink: "#062730" },
  { name: "Royal Violet",  value: "#8B5CF6", ink: "#FFFFFF" },
  { name: "Emerald",       value: "#2FB07A", ink: "#06281B" },
];
