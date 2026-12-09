"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Award, Trophy } from "lucide-react";
import { RESUME_DATA } from "@/data/resume";

export default function TimelineSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10">
      {/* Internships */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <Briefcase className="w-5 h-5 text-blue-500" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Internships
          </h2>
        </div>

        <div className="space-y-4 border-l-2 border-slate-200 dark:border-slate-800 ml-2.5 pl-6">
          {RESUME_DATA.internships.map((intern, idx) => {
            const id = `intern-${intern.company}`;
            const isActive = activeId === id;
            return (
              <motion.div
                key={intern.company}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveId(isActive ? null : id)}
                className={`relative p-5 rounded-2xl border backdrop-blur-sm transition-all cursor-pointer ${
                  isActive
                    ? "border-blue-500/80 bg-blue-50/40 dark:bg-slate-900/90 shadow-lg shadow-blue-500/20 -translate-y-1"
                    : "border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10"
                }`}
              >
                <span className="absolute -left-[33px] top-6 w-3.5 h-3.5 rounded-full bg-blue-600 ring-4 ring-white dark:ring-[#090d16] animate-pulse shadow-[0_0_10px_rgba(37,99,235,0.7)]" />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {intern.role} — <span className="text-blue-500">{intern.company}</span>
                  </h3>
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {intern.period} • {intern.location}
                  </span>
                </div>
                <ul className="space-y-1.5 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
                  {intern.highlights.map((h, i) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Education */}
      <section className="space-y-4">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="w-5 h-5 text-indigo-500" />
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Education
          </h2>
        </div>

        <div className="space-y-4 border-l-2 border-slate-200 dark:border-slate-800 ml-2.5 pl-6">
          {RESUME_DATA.education.map((edu, idx) => {
            const id = `edu-${edu.institution}`;
            const isActive = activeId === id;
            return (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{ y: -4, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveId(isActive ? null : id)}
                className={`relative p-5 rounded-2xl border backdrop-blur-sm transition-all cursor-pointer ${
                  isActive
                    ? "border-indigo-500/80 bg-indigo-50/40 dark:bg-slate-900/90 shadow-lg shadow-indigo-500/20 -translate-y-1"
                    : "border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 hover:border-indigo-500/50 hover:shadow-lg hover:shadow-indigo-500/10"
                }`}
              >
                <span className="absolute -left-[33px] top-6 w-3.5 h-3.5 rounded-full bg-indigo-500 ring-4 ring-white dark:ring-[#090d16] animate-pulse shadow-[0_0_10px_rgba(99,102,241,0.7)]" />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {edu.degree}
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 w-fit">
                    {edu.score}
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  {edu.institution} • {edu.location} ({edu.period})
                </p>
                {edu.specialization && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1.5">
                    <strong>Specialization:</strong> {edu.specialization}
                  </p>
                )}
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  <strong>Relevant Coursework:</strong> {edu.coursework}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Certifications & Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          whileHover={{ y: -4, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveId(activeId === "certs" ? null : "certs")}
          className={`p-5 rounded-2xl border backdrop-blur-sm transition-all space-y-3 cursor-pointer ${
            activeId === "certs"
              ? "border-emerald-500/80 bg-emerald-50/30 dark:bg-slate-900/90 shadow-lg shadow-emerald-500/20 -translate-y-1"
              : "border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/10"
          }`}
        >
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-emerald-500 animate-pulse" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Certifications
            </h3>
          </div>
          <div className="space-y-3">
            {RESUME_DATA.certifications.map((cert, cIdx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + cIdx * 0.08 }}
                whileHover={{ x: 4 }}
                className="text-sm border-b border-slate-100 dark:border-slate-800 pb-2.5 last:border-0 last:pb-0"
              >
                <p className="font-medium text-slate-900 dark:text-white">{cert.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {cert.issuer} • {cert.date}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          whileHover={{ y: -4, scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setActiveId(activeId === "achievements" ? null : "achievements")}
          className={`p-5 rounded-2xl border backdrop-blur-sm transition-all space-y-3 cursor-pointer ${
            activeId === "achievements"
              ? "border-amber-500/80 bg-amber-50/30 dark:bg-slate-900/90 shadow-lg shadow-amber-500/20 -translate-y-1"
              : "border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/70 hover:border-amber-500/50 hover:shadow-lg hover:shadow-amber-500/10"
          }`}
        >
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-500 animate-pulse" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Achievements &amp; Activities
            </h3>
          </div>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 list-disc list-inside">
            {RESUME_DATA.achievements.map((ach, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + i * 0.08 }}
                whileHover={{ x: 4 }}
              >
                {ach}
              </motion.li>
            ))}
          </ul>
        </motion.section>
      </div>
    </div>
  );
}
