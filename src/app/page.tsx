"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  MessageSquare,
  Layers,
  Code2,
  GraduationCap,
  Download,
  Mail,
  Phone,
  Sun,
  Moon,
  X,
  Sparkles,
  MapPin,
  ChevronRight,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";
import ChatInterface, { Message } from "@/components/ChatInterface";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import TimelineSection from "@/components/TimelineSection";
import TechBackground from "@/components/TechBackground";

type ActiveTab = "chat" | "projects" | "skills" | "timeline";

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("chat");
  const [isDark, setIsDark] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  const handleSendMessage = async (text: string) => {
    const userMsg: Message = {
      id: `${Date.now()}-user`,
      role: "user",
      content: text,
    };

    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setActiveTab("chat");
    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to get a response.");
      }

      const assistantMsg: Message = {
        id: `${Date.now()}-assistant`,
        role: "assistant",
        content: data.reply,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([]);
    setError(null);
  };

  const handleAskAboutProject = (projectTitle: string) => {
    handleSendMessage(`Tell me about his ${projectTitle} project.`);
  };

  const navItems: { id: ActiveTab; label: string; icon: React.ReactNode }[] = [
    { id: "chat", label: "Ask ArindamGPT", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "projects", label: "Projects", icon: <Layers className="w-4 h-4" /> },
    { id: "skills", label: "Technical Skills", icon: <Code2 className="w-4 h-4" /> },
    {
      id: "timeline",
      label: "Experience & Education",
      icon: <GraduationCap className="w-4 h-4" />,
    },
  ];

  const SidebarContent = () => (
    <div className="flex flex-col h-full p-4 justify-between">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
              {RESUME_DATA.brandName}
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Card */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.02, y: -2 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 350, damping: 20 }}
          onClick={() => {
            setActiveTab("chat");
            handleClearChat();
            setSidebarOpen(false);
          }}
          className="w-full text-left p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/70 hover:border-blue-500/40 hover:shadow-md hover:shadow-blue-500/10 transition-all space-y-3 cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <img
              src={RESUME_DATA.profilePhoto}
              alt={RESUME_DATA.name}
              className="w-12 h-12 rounded-xl object-cover ring-2 ring-blue-500/20"
            />
            <div className="min-w-0">
              <h2 className="font-semibold text-sm text-slate-900 dark:text-white truncate">
                {RESUME_DATA.name}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                Java Full Stack Developer
              </p>
              <div className="inline-flex items-center gap-1 mt-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Open to Work
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{RESUME_DATA.location}</span>
          </div>
        </motion.button>

        {/* Navigation */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                whileHover={{ x: 3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </motion.button>
            );
          })}
        </nav>

        {/* Left Side Quick Prompts List */}
        <div className="space-y-2 pt-2 border-t border-slate-200/70 dark:border-slate-800/70">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Quick Prompts
          </p>
          <div className="space-y-1 max-h-44 overflow-y-auto pr-1">
            {RESUME_DATA.suggestedQuestions.slice(0, 5).map((q) => (
              <motion.button
                key={q}
                whileHover={{ x: 3 }}
                onClick={() => {
                  handleSendMessage(q);
                  setSidebarOpen(false);
                }}
                className="w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg text-xs text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/70 hover:text-slate-900 dark:hover:text-white transition-colors text-left"
              >
                <span className="truncate">{q}</span>
                <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-60" />
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Actions & Social Links */}
      <div className="space-y-3 pt-4 border-t border-slate-200 dark:border-slate-800">
        <motion.a
          whileHover={{ scale: 1.03, y: -2 }}
          whileTap={{ scale: 0.96 }}
          transition={{ type: "spring", stiffness: 350, damping: 18 }}
          href={RESUME_DATA.resumePath}
          download="Arindam_Rakshit_Resume.pdf"
          className="group w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-sm font-semibold shadow-md shadow-indigo-500/25 hover:shadow-lg hover:shadow-indigo-500/40 transition-shadow"
        >
          <Download className="w-4 h-4 group-hover:animate-bounce" />
          Download Resume
        </motion.a>

        {/* Social & Contact Icons */}
        <div className="grid grid-cols-4 gap-2">
          <motion.a
            whileHover={{ y: -4, scale: 1.1, rotate: -4 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 350, damping: 15 }}
            href={RESUME_DATA.linkedinUrl || "#"}
            target={RESUME_DATA.linkedinUrl ? "_blank" : undefined}
            rel="noopener noreferrer"
            title="LinkedIn"
            onClick={(e) => {
              if (!RESUME_DATA.linkedinUrl) {
                e.preventDefault();
                handleSendMessage("How can I contact him?");
                setSidebarOpen(false);
              }
            }}
            className="flex items-center justify-center p-2.5 rounded-xl bg-gradient-to-br from-[#0A66C2] to-[#004182] text-white shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/40 transition-shadow"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
            </svg>
          </motion.a>
          <motion.a
            whileHover={{ y: -4, scale: 1.1, rotate: 4 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 350, damping: 15 }}
            href={RESUME_DATA.githubUrl || "#"}
            target={RESUME_DATA.githubUrl ? "_blank" : undefined}
            rel="noopener noreferrer"
            title="GitHub"
            onClick={(e) => {
              if (!RESUME_DATA.githubUrl) {
                e.preventDefault();
                handleSendMessage("Tell me about his BidX project.");
                setSidebarOpen(false);
              }
            }}
            className="flex items-center justify-center p-2.5 rounded-xl bg-gradient-to-br from-slate-800 to-slate-950 dark:from-slate-700 dark:to-slate-900 text-white shadow-md shadow-slate-500/20 hover:shadow-lg hover:shadow-slate-500/35 transition-shadow"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
            </svg>
          </motion.a>
          <motion.a
            whileHover={{ y: -4, scale: 1.1, rotate: -4 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 350, damping: 15 }}
            href={`mailto:${RESUME_DATA.email}`}
            title={RESUME_DATA.email}
            className="flex items-center justify-center p-2.5 rounded-xl bg-gradient-to-br from-rose-500 to-pink-600 text-white shadow-md shadow-rose-500/25 hover:shadow-lg hover:shadow-rose-500/40 transition-shadow"
          >
            <Mail className="w-5 h-5" />
          </motion.a>
          <motion.a
            whileHover={{ y: -4, scale: 1.1, rotate: 4 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 350, damping: 15 }}
            href={`tel:${RESUME_DATA.phone.replace(/\s+/g, "")}`}
            title={RESUME_DATA.phone}
            className="flex items-center justify-center p-2.5 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/25 hover:shadow-lg hover:shadow-emerald-500/40 transition-shadow"
          >
            <Phone className="w-5 h-5" />
          </motion.a>
        </div>
      </div>
    </div>
  );

  return (
    <div className="relative flex h-screen overflow-hidden bg-white dark:bg-[#090d16] text-slate-900 dark:text-slate-100">
      <TechBackground />

      {/* Slide-out Sidebar Drawer (Desktop & Mobile) */}
      <AnimatePresence>
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative w-72 max-w-[85vw] h-full bg-white/95 dark:bg-[#0b101b]/95 backdrop-blur-xl border-r border-slate-200 dark:border-slate-800 z-10 shadow-2xl"
            >
              <SidebarContent />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="relative z-10 flex-1 flex flex-col min-w-0 h-full">
        {/* Top Bar */}
        <header className="h-14 shrink-0 border-b border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-6 flex items-center justify-between bg-white/80 dark:bg-[#090d16]/80 backdrop-blur-md">
          <div className="flex items-center gap-3">
            {/* Unique Recruiter-Catching Animated Menu Pill */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSidebarOpen((prev) => !prev)}
              className="group relative flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-gradient-to-r from-blue-600/15 via-indigo-600/15 to-purple-600/15 border border-blue-500/40 hover:border-blue-400 shadow-sm shadow-blue-500/15 hover:shadow-md hover:shadow-blue-500/30 transition-all cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              <span className="relative flex flex-col items-start justify-center gap-1 w-4">
                <motion.span
                  animate={sidebarOpen ? { rotate: 45, y: 6, width: "16px" } : { rotate: 0, y: 0, width: "16px" }}
                  transition={{ duration: 0.22 }}
                  className="h-0.5 rounded-full bg-blue-500 block origin-center"
                />
                <motion.span
                  animate={sidebarOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1, width: "11px" }}
                  transition={{ duration: 0.18 }}
                  className="h-0.5 rounded-full bg-cyan-400 block group-hover:w-4 transition-all"
                />
                <motion.span
                  animate={sidebarOpen ? { rotate: -45, y: -6, width: "16px" } : { rotate: 0, y: 0, width: "14px" }}
                  transition={{ duration: 0.22 }}
                  className="h-0.5 rounded-full bg-purple-500 block origin-center"
                />
              </span>
              <span className="text-xs font-semibold tracking-wide bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 dark:from-blue-400 dark:via-cyan-300 dark:to-purple-400 bg-clip-text text-transparent">
                {sidebarOpen ? "Close" : "Explore"}
              </span>
              {!sidebarOpen && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
              )}
            </motion.button>

            <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              {navItems.find((n) => n.id === activeTab)?.label}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <a
              href={RESUME_DATA.resumePath}
              download="Arindam_Rakshit_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>
        </header>

        {/* Active View */}
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeTab === "chat" && (
                <ChatInterface
                  messages={messages}
                  isLoading={isLoading}
                  error={error}
                  onSendMessage={handleSendMessage}
                  onClearChat={handleClearChat}
                />
              )}
              {activeTab === "projects" && (
                <ProjectsSection onAskAboutProject={handleAskAboutProject} />
              )}
              {activeTab === "skills" && <SkillsSection />}
              {activeTab === "timeline" && <TimelineSection />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
