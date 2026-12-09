"use client";

import React from "react";
import { motion } from "framer-motion";

interface FloatingLogo {
  name: string;
  x: string;
  y: string;
  duration: number;
  delay: number;
  size: number;
  renderSvg: () => React.ReactNode;
}

const FLOATING_LOGOS: FloatingLogo[] = [
  {
    name: "Java",
    x: "7%",
    y: "12%",
    duration: 15,
    delay: 0,
    size: 68,
    renderSvg: () => (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
        <path
          d="M8.85 17.5s-.9.52.64.7c1.86.21 2.81.18 4.86-.21 0 0 .54.34 1.3.63-4.62 1.98-10.46-.11-6.8-1.12zm-.56-2.55s-1.01.75.53.91c2 .21 3.58.22 6.31-.3 0 0 .38.38.97.59-5.58 1.63-11.8.13-7.81-1.2z"
          fill="#f89820"
        />
        <path
          d="M13.1 11.4c1.14 1.31-.3 2.49-.3 2.49s2.9-1.5 1.57-3.37c-1.24-1.74-2.2-2.61 2.97-5.6 0 0-8.11 2.02-4.24 6.48z"
          fill="#5382a1"
        />
        <path
          d="M18.3 19.3s.67.55-.74.98c-2.68.81-11.15 1.05-13.5.03-.85-.37.74-.88 1.24-.99.52-.11.82-.09.82-.09-.94-.66-6.1 1.3-2.62 1.86 9.5 1.54 17.31-.69 14.8-1.79z"
          fill="#5382a1"
        />
      </svg>
    ),
  },
  {
    name: "Spring",
    x: "84%",
    y: "11%",
    duration: 16,
    delay: 1,
    size: 66,
    renderSvg: () => (
      <svg viewBox="0 0 24 24" className="w-full h-full">
        <path
          fill="#6DB33F"
          d="M20.2 3.8a11.9 11.9 0 0 0-16.4 0 11.9 11.9 0 0 0 0 16.4 11.9 11.9 0 0 0 16.4 0 11.9 11.9 0 0 0 0-16.4zm-3.1 12.7c-2.6 2.6-6.9 2.9-9.8.7l1.3-1.3c2.1 1.5 5.1 1.3 7.1-.7 2.2-2.2 2.4-5.7.5-8.1l1.4-1.4c2.6 3.1 2.4 7.8-.5 10.8z"
        />
      </svg>
    ),
  },
  {
    name: "React",
    x: "16%",
    y: "72%",
    duration: 14,
    delay: 0.5,
    size: 74,
    renderSvg: () => (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#61DAFB"
          strokeWidth="1.4"
          transform="rotate(60 12 12)"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="10"
          ry="4"
          stroke="#61DAFB"
          strokeWidth="1.4"
          transform="rotate(120 12 12)"
        />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    x: "78%",
    y: "70%",
    duration: 17,
    delay: 1.5,
    size: 64,
    renderSvg: () => (
      <svg viewBox="0 0 24 24" className="w-full h-full">
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <path
          d="M11 11.5H8.5V19H6.5V11.5H4V9.8H11V11.5ZM18.5 16.4C18.5 17.9 17.3 19.2 15.2 19.2C13.8 19.2 12.6 18.6 12 17.7L13.3 16.5C13.8 17.1 14.5 17.5 15.2 17.5C16.1 17.5 16.6 17.1 16.6 16.5C16.6 15.9 16.1 15.6 14.9 15.2C13.3 14.7 12.3 14 12.3 12.4C12.3 10.9 13.5 9.7 15.3 9.7C16.5 9.7 17.5 10.2 18.2 11L16.9 12.2C16.4 11.6 15.9 11.3 15.2 11.3C14.5 11.3 14.1 11.7 14.1 12.2C14.1 12.8 14.6 13.1 15.8 13.5C17.4 14 18.5 14.7 18.5 16.4Z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  {
    name: "Python",
    x: "48%",
    y: "9%",
    duration: 18,
    delay: 0.8,
    size: 68,
    renderSvg: () => (
      <svg viewBox="0 0 24 24" className="w-full h-full">
        <path
          fill="#3776AB"
          d="M11.9 2C7.4 2 7.7 3.9 7.7 3.9v2h4.3v.6H6S3 6.2 3 10.6c0 4.4 2.6 4.2 2.6 4.2h1.6v-2s-.1-2.6 2.5-2.6h4.2s2.4 0 2.4-2.3V4.4S16.7 2 11.9 2zm-2.3 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z"
        />
        <path
          fill="#FFD43B"
          d="M12.1 22c4.5 0 4.2-1.9 4.2-1.9v-2H12v-.6h6s3 .3 3-4.1c0-4.4-2.6-4.2-2.6-4.2h-1.6v2s.1 2.6-2.5 2.6h-4.2s-2.4 0-2.4 2.3v3.5S7.3 22 12.1 22zm2.3-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z"
        />
      </svg>
    ),
  },
  {
    name: "Docker",
    x: "6%",
    y: "42%",
    duration: 16,
    delay: 1.2,
    size: 72,
    renderSvg: () => (
      <svg viewBox="0 0 24 24" className="w-full h-full">
        <path
          fill="#2496ED"
          d="M13 6h2v2h-2V6zm-3 0h2v2h-2V6zm0 3h2v2h-2V9zm-3 0h2v2H7V9zm-3 0h2v2H4V9zm9 0h2v2h-2V9zm3 0h2v2h-2V9zm4.5 2.3c-.6-.4-1.9-.5-2.6-.3-.1-.9-.7-1.7-1.5-2.2l-.3-.2-.2.3c-.4.6-.5 1.6-.1 2.4.2.4.5.7.9 1H2.3l-.1.6c-.2 1.7.3 3.4 1.3 4.6 1.2 1.5 3.1 2.2 5.6 2.2 5.3 0 9.2-2.4 11-6.9.7 0 2.2 0 3-1.5.1-.1.2-.4.3-.6l-.4-.4z"
        />
      </svg>
    ),
  },
  {
    name: "MySQL",
    x: "88%",
    y: "42%",
    duration: 15,
    delay: 2,
    size: 68,
    renderSvg: () => (
      <svg viewBox="0 0 24 24" className="w-full h-full" fill="none">
        <ellipse cx="12" cy="6" rx="7" ry="3" stroke="#00758F" strokeWidth="1.8" />
        <path
          d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6"
          stroke="#00758F"
          strokeWidth="1.8"
        />
        <path
          d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6"
          stroke="#F29111"
          strokeWidth="1.8"
        />
      </svg>
    ),
  },
  {
    name: "Git",
    x: "34%",
    y: "83%",
    duration: 14,
    delay: 1.8,
    size: 64,
    renderSvg: () => (
      <svg viewBox="0 0 24 24" className="w-full h-full">
        <path
          fill="#F05032"
          d="M21.62 11.11l-8.73-8.73a1.29 1.29 0 0 0-1.82 0L9.25 4.2l2.31 2.31a1.53 1.53 0 0 1 1.94 1.95l2.22 2.22a1.53 1.53 0 1 1-.92.87l-2.07-2.07v5.45a1.53 1.53 0 1 1-1.26-.05V9.34a1.53 1.53 0 0 1-.83-2.01L8.36 5.05l-6 6a1.29 1.29 0 0 0 0 1.82l8.73 8.73a1.29 1.29 0 0 0 1.82 0l8.71-8.71a1.29 1.29 0 0 0 0-1.78z"
        />
      </svg>
    ),
  },
];

export default function TechBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
    >
      {FLOATING_LOGOS.map((logo, idx) => (
        <motion.div
          key={logo.name}
          initial={{ opacity: 0.35, y: 0, rotate: 0 }}
          animate={{
            opacity: [0.35, 0.55, 0.35],
            y: [0, -24, 0, 20, 0],
            x: [0, 14, 0, -14, 0],
            rotate: [0, idx % 2 === 0 ? 10 : -10, 0],
          }}
          transition={{
            duration: logo.duration,
            delay: logo.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: logo.x,
            top: logo.y,
            width: logo.size,
            height: logo.size,
          }}
          className="absolute will-change-transform scale-75 sm:scale-100 drop-shadow-[0_0_14px_rgba(59,130,246,0.35)] saturate-150"
        >
          {logo.renderSvg()}
        </motion.div>
      ))}
    </div>
  );
}
