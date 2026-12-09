import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ArindamGPT — Arindam Rakshit | AI-Powered Developer Portfolio",
  description:
    "Interactive AI-powered developer portfolio of Arindam Rakshit — Computer Science Engineering Graduate, Java Full Stack Developer, and Backend Developer skilled in Java, Spring Boot, React, TypeScript, and MySQL.",
  keywords: [
    "Arindam Rakshit",
    "ArindamGPT",
    "Java Full Stack Developer",
    "Backend Developer",
    "Spring Boot",
    "React",
    "Next.js",
    "Developer Portfolio",
    "BidX",
    "LiveBoard",
  ],
  openGraph: {
    title: "ArindamGPT — Arindam Rakshit | AI Portfolio Assistant",
    description:
      "Explore My Skills. Discover My Projects. Let's Build Something Great.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased selection:bg-blue-500/20 selection:text-blue-400`}>
        {children}
      </body>
    </html>
  );
}
