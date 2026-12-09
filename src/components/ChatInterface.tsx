"use client";

import React, { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Send,
  Sparkles,
  User,
  ArrowUpRight,
  RotateCcw,
  Code2,
  Briefcase,
  Layers,
  GraduationCap,
  Mail,
} from "lucide-react";
import { RESUME_DATA } from "@/data/resume";

const RUNNING_ROLES = [
  "Java Full Stack Developer",
  "Spring Boot Backend Engineer",
  "Real-Time Systems Builder",
  "Computer Science Graduate (2026)",
];

const QUESTION_ICONS = [
  { icon: User, color: "text-blue-500 bg-blue-500/10" },
  { icon: Code2, color: "text-emerald-500 bg-emerald-500/10" },
  { icon: Layers, color: "text-violet-500 bg-violet-500/10" },
  { icon: Layers, color: "text-cyan-500 bg-cyan-500/10" },
  { icon: Briefcase, color: "text-amber-500 bg-amber-500/10" },
  { icon: GraduationCap, color: "text-rose-500 bg-rose-500/10" },
  { icon: Mail, color: "text-indigo-500 bg-indigo-500/10" },
];

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

interface ChatInterfaceProps {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  onSendMessage: (text: string) => void;
  onClearChat: () => void;
}

function AiAvatar({ isThinking = false }: { isThinking?: boolean }) {
  return (
    <div className="relative w-8 h-8 shrink-0 mt-0.5 flex items-center justify-center">
      {/* Animated glowing aura */}
      <motion.span
        animate={{
          scale: isThinking ? [1, 1.35, 1] : [1, 1.15, 1],
          opacity: isThinking ? [0.55, 0.9, 0.55] : [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: isThinking ? 1.2 : 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute inset-0 rounded-xl bg-gradient-to-tr from-cyan-400 via-blue-500 to-purple-600 blur-[5px]"
      />
      {/* Core badge */}
      <div className="relative w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 flex items-center justify-center text-white shadow-md ring-1 ring-white/25">
        <motion.svg
          viewBox="0 0 24 24"
          className="w-4 h-4"
          fill="none"
          animate={{
            rotate: isThinking ? 360 : [0, 8, -8, 0],
            scale: isThinking ? [1, 1.12, 1] : 1,
          }}
          transition={{
            duration: isThinking ? 1.8 : 4,
            repeat: Infinity,
            ease: isThinking ? "linear" : "easeInOut",
          }}
        >
          {/* Modern 4-point AI star + neural orbit */}
          <path
            d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"
            fill="currentColor"
          />
          <circle cx="19" cy="5" r="1.5" fill="#67e8f9" />
        </motion.svg>
      </div>
    </div>
  );
}

function FormattedMessage({ content }: { content: string }) {
  const lines = content.split("\n");
  return (
    <div className="space-y-2 text-sm sm:text-[15px] leading-relaxed">
      {lines.map((line, idx) => {
        if (!line.trim()) return <div key={idx} className="h-1" />;

        // Render **bold** segments
        const parts = line.split(/(\*\*.*?\*\*|\*.*?\*)/g);
        const rendered = parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong
                key={pIdx}
                className="font-semibold text-slate-900 dark:text-white"
              >
                {part.slice(2, -2)}
              </strong>
            );
          }
          if (part.startsWith("*") && part.endsWith("*")) {
            return (
              <em key={pIdx} className="italic text-slate-600 dark:text-slate-300">
                {part.slice(1, -1)}
              </em>
            );
          }
          return <span key={pIdx}>{part}</span>;
        });

        return (
          <p key={idx} className="text-slate-700 dark:text-slate-300">
            {rendered}
          </p>
        );
      })}
    </div>
  );
}

function TypewriterMessage({
  content,
  isLatest,
}: {
  content: string;
  isLatest: boolean;
}) {
  const [displayed, setDisplayed] = useState(isLatest ? "" : content);
  const [done, setDone] = useState(!isLatest);

  useEffect(() => {
    if (!isLatest) {
      setDisplayed(content);
      setDone(true);
      return;
    }

    const words = content.split(/(\s+)/);
    let idx = 0;
    setDisplayed("");
    setDone(false);

    const timer = setInterval(() => {
      idx += 1;
      if (idx >= words.length) {
        setDisplayed(content);
        setDone(true);
        clearInterval(timer);
      } else {
        setDisplayed(words.slice(0, idx).join(""));
      }
    }, 45);

    return () => clearInterval(timer);
  }, [content, isLatest]);

  return (
    <div>
      <FormattedMessage content={displayed} />
      {!done && (
        <span className="inline-block w-1.5 h-4 ml-1 align-middle bg-blue-500 animate-pulse rounded-xs" />
      )}
    </div>
  );
}

export default function ChatInterface({
  messages,
  isLoading,
  error,
  onSendMessage,
  onClearChat,
}: ChatInterfaceProps) {
  const [input, setInput] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % RUNNING_ROLES.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input.trim());
    setInput("");
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto w-full">
      {/* Scrollable Chat Area */}
      <div className="flex-1 overflow-y-auto [&::-webkit-scrollbar]:hidden [scrollbar-width:none] px-4 sm:px-6 py-6 space-y-6">
        {messages.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center min-h-[60vh] text-center py-8"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 18 }}
              whileHover={{ scale: 1.04 }}
              className="relative mb-6"
            >
              <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden ring-4 ring-blue-500/30 shadow-2xl shadow-blue-500/20">
                <img
                  src={RESUME_DATA.profilePhoto}
                  alt={RESUME_DATA.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-lg ring-4 ring-white dark:ring-[#090d16]">
                <Sparkles className="w-4 h-4" />
              </span>
            </motion.div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              AI Portfolio Assistant
            </div>

            <h1 className="text-2xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
              Ask{" "}
              <span className="bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-400 bg-clip-text text-transparent">
                {RESUME_DATA.brandName}
              </span>
            </h1>

            {/* Running Role Text */}
            <div className="h-7 flex items-center justify-center mb-2 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={RUNNING_ROLES[roleIndex]}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35 }}
                  className="text-sm sm:text-base font-semibold bg-gradient-to-r from-emerald-500 via-blue-500 to-purple-500 bg-clip-text text-transparent"
                >
                  {RUNNING_ROLES[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>

            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-xl mb-8">
              {RESUME_DATA.tagline}
            </p>

            {/* Suggested Questions Grid */}
            <div className="w-full max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3">
                Suggested Questions for Recruiters
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-left">
                {RESUME_DATA.suggestedQuestions.slice(0, 6).map((q, idx) => {
                  const iconMeta = QUESTION_ICONS[idx % QUESTION_ICONS.length];
                  const IconComp = iconMeta.icon;
                  return (
                    <motion.button
                      key={q}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: idx * 0.05 }}
                      whileHover={{ y: -2, scale: 1.01 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onSendMessage(q)}
                      className="group flex items-center justify-between gap-2.5 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 hover:border-blue-500/50 hover:bg-blue-50/50 dark:hover:bg-slate-800/80 transition-all duration-200 text-sm text-slate-700 dark:text-slate-300 shadow-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`p-1.5 rounded-lg shrink-0 ${iconMeta.color}`}>
                          <IconComp className="w-3.5 h-3.5" />
                        </span>
                        <span className="line-clamp-1">{q}</span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-blue-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-5 pb-4">
            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => {
                const isLatestAssistant =
                  msg.role === "assistant" && idx === messages.length - 1;
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25 }}
                    className={`flex gap-3 sm:gap-4 ${
                      msg.role === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    {msg.role === "assistant" && <AiAvatar />}

                    <div
                      className={`max-w-[85%] sm:max-w-[78%] rounded-2xl px-4 py-3 ${
                        msg.role === "user"
                          ? "bg-blue-600 text-white rounded-br-sm shadow-sm"
                          : "bg-slate-100 dark:bg-slate-900/90 border border-slate-200/80 dark:border-slate-800 rounded-bl-sm"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <p className="text-sm sm:text-[15px] leading-relaxed">
                          {msg.content}
                        </p>
                      ) : (
                        <TypewriterMessage
                          content={msg.content}
                          isLatest={isLatestAssistant}
                        />
                      )}
                    </div>

                    {msg.role === "user" && (
                      <div className="w-8 h-8 rounded-lg bg-slate-200 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 shrink-0 mt-0.5">
                        <User className="w-4 h-4" />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex gap-3 sm:gap-4 justify-start"
              >
                <AiAvatar isThinking />
                <div className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl rounded-bl-sm px-4 py-3.5 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce" />
                </div>
              </motion.div>
            )}

            {error && (
              <div className="text-xs text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-2.5 text-center">
                {error}
              </div>
            )}

            <div ref={bottomRef} />
          </div>
        )}
      </div>

      {/* Sticky Input Bar */}
      <div className="p-4 sm:px-6 border-t border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#090d16]/80 backdrop-blur-md">
        <form
          onSubmit={handleSubmit}
          className="relative flex items-center gap-2 max-w-3xl mx-auto"
        >
          {messages.length > 0 && (
            <motion.button
              type="button"
              whileHover={{ scale: 1.08, y: -1 }}
              whileTap={{ scale: 0.92 }}
              onClick={onClearChat}
              title="New Chat"
              className="group relative flex items-center gap-1.5 px-3.5 py-2.5 rounded-full bg-gradient-to-r from-rose-500/15 via-orange-500/15 to-amber-500/15 border border-rose-500/35 hover:border-rose-400 text-rose-500 dark:text-rose-400 shadow-sm hover:shadow-md hover:shadow-rose-500/20 transition-all shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4 group-hover:-rotate-180 transition-transform duration-500" />
              <span className="hidden sm:inline text-xs font-semibold">Reset</span>
            </motion.button>
          )}
          <div className="relative flex-1">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask ArindamGPT about skills, BidX, LiveBoard, internships..."
              disabled={isLoading}
              className="w-full rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 pl-5 pr-12 py-3.5 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-40 disabled:hover:bg-blue-600 transition-colors shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </form>
        <p className="text-[11px] text-center text-slate-400 dark:text-slate-500 mt-2">
          Answers are grounded in Arindam Rakshit&apos;s verified resume &amp; portfolio.
        </p>
      </div>
    </div>
  );
}
