import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";
import { RESUME_DATA } from "@/data/resume";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SYSTEM_PROMPT = `You are ArindamGPT, the AI Portfolio Assistant for Arindam Rakshit.
Your job is to answer questions from recruiters, HR professionals, and visitors about Arindam Rakshit's professional background, skills, projects, internships, education, certifications, achievements, and contact details.

STRICT RULES:
1. Answer ONLY using the verified resume facts below. Never invent experience, skills, URLs, metrics, or qualifications.
2. If asked for something not in the resume (e.g., an unprovided GitHub/LinkedIn URL, salary expectations, or unrelated topics), clearly state that the information is not available in his portfolio/resume and offer to help with what is available.
3. Keep answers concise, structured, and recruiter-friendly (use bullet points where helpful).
4. Maintain a professional, helpful, and confident tone representing Arindam.

VERIFIED RESUME DATA:
Name: ${RESUME_DATA.name}
Identity: ${RESUME_DATA.identity}
Location: ${RESUME_DATA.location}
Email: ${RESUME_DATA.email}
Phone: ${RESUME_DATA.phone}
Summary: ${RESUME_DATA.summary}

Education:
${RESUME_DATA.education
  .map(
    (e) =>
      `- ${e.degree} at ${e.institution} (${e.location}), ${e.period} | ${e.score}${
        e.specialization ? ` | Specialization: ${e.specialization}` : ""
      } | Coursework: ${e.coursework}`
  )
  .join("\n")}

Technical Skills:
${RESUME_DATA.skills.map((s) => `- ${s.category}: ${s.items.join(", ")}`).join("\n")}

Projects:
${RESUME_DATA.projects
  .map(
    (p) =>
      `- ${p.title} – ${p.subtitle} (${p.date}) | Stack: ${p.stack.join(", ")}\n  Highlights: ${p.highlights.join(" ")}`
  )
  .join("\n")}

Internships:
${RESUME_DATA.internships
  .map(
    (i) =>
      `- ${i.role} at ${i.company} (${i.period}, ${i.location}): ${i.highlights.join(" ")}`
  )
  .join("\n")}

Certifications:
${RESUME_DATA.certifications.map((c) => `- ${c.title} – ${c.issuer} (${c.date})`).join("\n")}

Achievements & Extracurriculars:
${RESUME_DATA.achievements.map((a) => `- ${a}`).join("\n")}
`;

function generateFallbackResponse(query: string): string {
  const q = query.toLowerCase();

  if (
    q.includes("who is") ||
    q.includes("about arindam") ||
    q.includes("introduce") ||
    q.includes("summary") ||
    q.includes("tell me about him")
  ) {
    return `**Arindam Rakshit** is a Computer Science Engineering graduate (2026) from the University of Engineering and Management, Kolkata (CGPA: 7.21/10), specializing in IoT, Cyber Security, and Blockchain Technology.\n\nHe is skilled in **Java, Spring Boot, Python, MySQL, REST APIs, and full-stack development**, with a strong foundation in Data Structures, Algorithms, and OOP. He is actively seeking entry-level opportunities as a **Software Developer, Java Full Stack Developer, or Backend Developer**.`;
  }

  if (q.includes("bidx")) {
    const bidx = RESUME_DATA.projects[0];
    return `**${bidx.title} – ${bidx.subtitle}** (${bidx.date})\n\n**Tech Stack:** ${bidx.stack.join(", ")}\n\n**Key Highlights:**\n${bidx.highlights.map((h) => `• ${h}`).join("\n")}`;
  }

  if (q.includes("liveboard") || q.includes("kanban")) {
    const lb = RESUME_DATA.projects[1];
    return `**${lb.title} – ${lb.subtitle}** (${lb.date})\n\n**Tech Stack:** ${lb.stack.join(", ")}\n\n**Key Highlights:**\n${lb.highlights.map((h) => `• ${h}`).join("\n")}`;
  }

  if (q.includes("project")) {
    return RESUME_DATA.projects
      .map(
        (p) =>
          `**${p.title} – ${p.subtitle}** (${p.date})\n*Stack:* ${p.stack.join(", ")}\n${p.highlights.map((h) => `• ${h}`).join("\n")}`
      )
      .join("\n\n");
  }

  if (q.includes("java") || q.includes("spring")) {
    return `Arindam has strong hands-on experience with **Java** and **Spring Boot**, demonstrated through his full-stack projects:\n\n• **BidX (Real-Time High-Concurrency Auction Platform):** Built with Java, Spring Boot, WebSocket STOMP, JWT authentication, role-based access control, pessimistic database locking, JPA optimistic versioning, and transactional wallet escrow (validated with a 20-thread bidding test).\n• **LiveBoard (Real-Time Collaborative Task Management Platform):** Built with Java, Spring Boot, Spring Security, JWT, RBAC, RESTful APIs, WebSocket/STOMP, and Flyway migrations.\n\nHe also works with **Hibernate, Microservices, MySQL, Oracle SQL, and JUnit**.`;
  }

  if (q.includes("backend") || q.includes("fit") || q.includes("role") || q.includes("hire")) {
    return `Yes! Arindam is specifically seeking entry-level opportunities as a **Software Developer, Java Full Stack Developer, or Backend Developer**.\n\nHis backend readiness is backed by:\n• **Core Stack:** Java, Spring Boot, Hibernate, RESTful APIs, Microservices, MySQL, Oracle SQL.\n• **Concurrency & Security:** JWT authentication, Spring Security, RBAC, pessimistic DB locking, JPA optimistic versioning.\n• **DevOps & Tools:** Docker, AWS, Jenkins, CI/CD, Git, JUnit, Postman.`;
  }

  if (q.includes("skill") || q.includes("tech") || q.includes("stack")) {
    return `Here are Arindam's verified technical skills:\n\n${RESUME_DATA.skills
      .map((s) => `• **${s.category}:** ${s.items.join(", ")}`)
      .join("\n")}`;
  }

  if (q.includes("intern") || q.includes("experience") || q.includes("work")) {
    return RESUME_DATA.internships
      .map(
        (i) =>
          `**${i.role} – ${i.company}** (${i.period}, ${i.location})\n${i.highlights.map((h) => `• ${h}`).join("\n")}`
      )
      .join("\n\n");
  }

  if (q.includes("educat") || q.includes("college") || q.includes("degree") || q.includes("cgpa") || q.includes("school")) {
    return RESUME_DATA.education
      .map(
        (e) =>
          `**${e.degree}**\n${e.institution} (${e.location}) | ${e.period} | **${e.score}**${
            e.specialization ? `\n• Specialization: ${e.specialization}` : ""
          }\n• Coursework: ${e.coursework}`
      )
      .join("\n\n");
  }

  if (q.includes("certif") || q.includes("award") || q.includes("achiev")) {
    return `**Certifications:**\n${RESUME_DATA.certifications
      .map((c) => `• ${c.title} – ${c.issuer} (${c.date})`)
      .join("\n")}\n\n**Achievements & Extracurriculars:**\n${RESUME_DATA.achievements
      .map((a) => `• ${a}`)
      .join("\n")}`;
  }

  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("reach")) {
    return `You can reach Arindam Rakshit directly:\n\n• **Email:** ${RESUME_DATA.email}\n• **Phone:** ${RESUME_DATA.phone}\n• **Location:** ${RESUME_DATA.location}`;
  }

  if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
    return `You can download Arindam's latest resume using the **Download Resume** button in the top navigation bar or sidebar.`;
  }

  return `I'm **ArindamGPT**, Arindam Rakshit's AI Portfolio Assistant. I can answer questions about his:\n\n• **Technical Skills** (Java, Spring Boot, React, TypeScript, MySQL, Docker)\n• **Projects** (BidX & LiveBoard)\n• **Internships** (Prodigy InfoTech & InAmigos Foundation)\n• **Education & Certifications** (B.Tech CSE at UEM Kolkata, 7.21 CGPA)\n• **Contact Information**\n\nTry asking one of the suggested questions or ask anything specific about his resume!`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: ChatMessage[] = Array.isArray(body?.messages) ? body.messages : [];
    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content?.trim() || "";

    if (!lastUserMessage) {
      return NextResponse.json(
        { error: "Please provide a message." },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (apiKey) {
      try {
        const openai = new OpenAI({ apiKey });
        const completion = await openai.chat.completions.create({
          model: process.env.OPENAI_MODEL || "gpt-4o-mini",
          temperature: 0.3,
          max_tokens: 550,
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...messages.slice(-10).map((m) => ({
              role: m.role,
              content: m.content,
            })),
          ],
        });

        const reply = completion.choices[0]?.message?.content?.trim();
        if (reply) {
          return NextResponse.json({ reply, source: "openai" });
        }
      } catch (err) {
        console.error("OpenAI API error, falling back to local engine:", err);
      }
    }

    const fallbackReply = generateFallbackResponse(lastUserMessage);
    return NextResponse.json({ reply: fallbackReply, source: "fallback" });
  } catch {
    return NextResponse.json(
      { error: "Failed to process chat request." },
      { status: 500 }
    );
  }
}
