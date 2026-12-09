"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Technical Skills
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Verified languages, frameworks, databases, cloud tools, and computer science fundamentals.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {RESUME_DATA.skills.map((group, idx) => {
          const isActive = activeCategory === group.category;
          return (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveCategory(isActive ? null : group.category)}
              className={`p-5 rounded-2xl border transition-all cursor-pointer ${
                isActive
                  ? "border-blue-500/80 bg-blue-50/40 dark:bg-slate-900/90 shadow-lg shadow-blue-500/20 -translate-y-1"
                  : "border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/60 hover:border-blue-500/40"
              }`}
            >
            <div className="flex items-center gap-2.5 mb-3.5">
              <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                <Code2 className="w-4 h-4" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white text-sm sm:text-base">
                {group.category}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-slate-100 dark:bg-slate-800/90 text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-slate-700/60"
                >
                  {skill}
                </span>
              ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
