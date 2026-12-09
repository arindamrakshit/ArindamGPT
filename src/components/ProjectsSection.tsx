"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Calendar, CheckCircle2, X, ZoomIn, MessageSquare } from "lucide-react";
import { RESUME_DATA, ProjectItem } from "@/data/resume";

interface ProjectsSectionProps {
  onAskAboutProject: (projectTitle: string) => void;
}

export default function ProjectsSection({ onAskAboutProject }: ProjectsSectionProps) {
  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
          Featured Projects
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          Full-stack engineering projects built with Java, Spring Boot, React, TypeScript, and MySQL.
        </p>
      </div>

      <div className="space-y-8">
        {RESUME_DATA.projects.map((project: ProjectItem, idx: number) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: idx * 0.1 }}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 overflow-hidden shadow-sm hover:border-blue-500/40 transition-colors"
          >
            <div className="p-6 sm:p-7 space-y-5">
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2.5">
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    <Calendar className="w-3.5 h-3.5" />
                    {project.date}
                  </span>
                  <button
                    onClick={() => onAskAboutProject(project.title)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3.5 py-1.5 rounded-full bg-blue-600 text-white hover:bg-blue-500 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Ask AI
                  </button>
                </div>
              </div>

              <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Stack Badges */}
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-medium rounded-md bg-blue-500/10 text-blue-700 dark:text-blue-300 border border-blue-500/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Key Features */}
              <div className="space-y-2 pt-1">
                {project.highlights.map((item, hIdx) => (
                  <div key={hIdx} className="flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              {/* Screenshots Gallery */}
              {project.screenshots.length > 0 && (
                <div className="pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-3.5">
                    Project Screenshots
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {project.screenshots.map((shot, sIdx) => (
                      <motion.button
                        key={shot.src}
                        type="button"
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.35, delay: sIdx * 0.06 }}
                        whileHover={{ y: -5, scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => setLightboxImage(shot)}
                        className="group relative flex flex-col rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-blue-500/60 bg-slate-100 dark:bg-slate-950 text-left shadow-md hover:shadow-xl hover:shadow-blue-500/15 transition-all cursor-pointer"
                      >
                        <div className="relative aspect-video w-full overflow-hidden">
                          <img
                            src={shot.src}
                            alt={shot.caption}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                            <span className="p-3 rounded-full bg-blue-600/90 text-white shadow-lg transform scale-75 group-hover:scale-100 transition-transform duration-300">
                              <ZoomIn className="w-5 h-5" />
                            </span>
                          </div>
                        </div>
                        <div className="px-3.5 py-2.5 text-xs font-medium text-slate-700 dark:text-slate-300 bg-white/90 dark:bg-slate-900/90 border-t border-slate-200/80 dark:border-slate-800/80 truncate">
                          {shot.caption}
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-slate-900 rounded-2xl overflow-hidden border border-slate-700 shadow-2xl"
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxImage.src}
                alt={lightboxImage.caption}
                className="w-full max-h-[80vh] object-contain bg-black"
              />
              <div className="px-5 py-3 text-sm text-slate-300 border-t border-slate-800">
                {lightboxImage.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
