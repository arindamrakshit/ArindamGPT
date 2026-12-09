export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  stack: string[];
  description: string;
  highlights: string[];
  githubUrl?: string;
  screenshots: {
    src: string;
    caption: string;
  }[];
}

export interface InternshipItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  score: string;
  period: string;
  location: string;
  specialization?: string;
  coursework: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
}

export const RESUME_DATA = {
  name: "Arindam Rakshit",
  brandName: "ArindamGPT",
  tagline: "Explore My Skills. Discover My Projects. Let's Build Something Great.",
  identity:
    "Computer Science Engineering Graduate | Java Full Stack Developer | Backend Developer",
  location: "Kolkata, India",
  phone: "+91 8927117355",
  email: "arindam.rakshit2003@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/arindam-rakshit-9830ba259/",
  githubUrl: "https://github.com/arindamrakshit",
  resumePath: "/Arindam_Rakshit_Resume.pdf",
  profilePhoto: "/images/profile.jpg",
  summary:
    "Computer Science Engineering graduate (2026) skilled in Java, Spring Boot, Python, MySQL, REST APIs, and full-stack development. Strong foundation in Data Structures, Algorithms, OOP, and software development, with hands-on experience in application development, database management, debugging, and Git. Seeking entry-level opportunities as a Software Developer, Java Full Stack Developer or Backend Developer.",
  careerObjective:
    "Seeking entry-level opportunities as a Software Developer, Java Full Stack Developer, or Backend Developer.",

  education: [
    {
      institution: "University of Engineering and Management",
      degree: "Bachelor of Technology in Computer Science and Engineering",
      score: "CGPA: 7.21/10",
      period: "Aug 2022 – Jun 2026",
      location: "Kolkata, India",
      specialization: "IoT, Cyber Security, and Blockchain Technology",
      coursework:
        "Data Structures & Algorithms, Software Development Life Cycle, Cyber Security, Blockchain Applications",
    },
    {
      institution: "Jhantipahari High School",
      degree: "Higher Secondary (XII) - Science (WBCHSE)",
      score: "80.4%",
      period: "July 2021",
      location: "Bankura, India",
      coursework: "Physics, Chemistry, Mathematics, Computer Science",
    },
  ] as EducationItem[],

  skills: [
    {
      category: "Programming Languages",
      items: ["Java", "Python", "JavaScript", "TypeScript"],
    },
    {
      category: "Backend Development",
      items: ["Spring Boot", "Hibernate", "RESTful APIs", "Microservices"],
    },
    {
      category: "Frontend Development",
      items: ["React.js", "HTML5", "CSS3", "Bootstrap"],
    },
    {
      category: "Database Management",
      items: ["MySQL", "Oracle SQL"],
    },
    {
      category: "Core Concepts",
      items: [
        "Object-Oriented Programming (OOP)",
        "Data Structures & Algorithms (DSA)",
        "Operating Systems",
        "Computer Networks",
      ],
    },
    {
      category: "Software Engineering",
      items: ["SDLC", "STLC", "Agile Methodology"],
    },
    {
      category: "Cloud & DevOps",
      items: ["AWS", "Docker", "Jenkins", "CI/CD"],
    },
    {
      category: "Tools & Platforms",
      items: ["Git", "GitHub", "JUnit", "Postman", "Jira"],
    },
  ],

  projects: [
    {
      id: "bidx",
      title: "BidX",
      subtitle: "Real-Time High-Concurrency Auction Platform",
      date: "Oct 2026",
      stack: ["Java", "Spring Boot", "React", "MySQL", "WebSocket", "Docker"],
      description:
        "A full-stack real-time auction platform engineered for high concurrency, ACID-compliant transactional integrity, and live WebSocket STOMP bidding.",
      highlights: [
        "Built a full-stack auction platform with JWT authentication, role-based access control, REST APIs, and real-time bidding using WebSocket STOMP.",
        "Implemented concurrent bid processing with pessimistic database locking, JPA optimistic versioning, and transactional wallet escrow for bid reservations, outbid refunds, and settlement.",
        "Validated consistency with a 20-thread bidding test.",
      ],
      screenshots: [
        {
          src: "/images/bidx-hero.png",
          caption: "BidX Landing Page — Next-Gen Real-Time Auction Engine",
        },
        {
          src: "/images/bidx-arena.jpg",
          caption: "Live Bidding Arena — Real-Time High-Concurrency Catalogue",
        },
        {
          src: "/images/bidx-signin.png",
          caption: "BidX Authentication — Role-Based Sign In (User, Seller, Admin)",
        },
        {
          src: "/images/bidx-list.png",
          caption: "List Auction — Seller Order Book Publishing",
        },
      ],
    },
    {
      id: "liveboard",
      title: "LiveBoard",
      subtitle: "Real-Time Collaborative Task Management Platform",
      date: "May 2026",
      stack: ["Java", "Spring Boot", "React", "TypeScript", "MySQL"],
      description:
        "A collaborative Kanban application combining WebSocket/STOMP real-time synchronization, optimistic UI updates, and offline-first resilience.",
      highlights: [
        "Developed a collaborative Kanban application with JWT authentication, Spring Security, role-based access control (RBAC), and RESTful APIs for project and task management.",
        "Implemented real-time task synchronization using WebSocket/STOMP, optimistic UI updates, and offline-first operations with IndexedDB and Dexie.js.",
        "Containerized services with Docker Compose and managed schema migrations using Flyway.",
      ],
      screenshots: [
        {
          src: "/images/liveboard-hero.jpg",
          caption: "LiveBoard Landing Page — Real-Time Collaboration 2.0",
        },
        {
          src: "/images/liveboard-kanban.png",
          caption: "LiveBoard Kanban Board — Real-Time Task Synchronization",
        },
        {
          src: "/images/liveboard-dashboard.png",
          caption: "LiveBoard Workspace Dashboard — Projects & Recent Activity",
        },
        {
          src: "/images/liveboard-signin.jpg",
          caption: "LiveBoard Sign In — Workspace Authentication",
        },
      ],
    },
  ] as ProjectItem[],

  internships: [
    {
      role: "Software Development Intern",
      company: "Prodigy InfoTech",
      period: "Apr 2026 – May 2026",
      location: "Remote",
      highlights: [
        "Completed a 1-month internship focused on software development and web application concepts.",
        "Worked on application development tasks involving programming, debugging, and software development workflows.",
        "Strengthened problem-solving, teamwork, and project execution skills in a professional development environment.",
      ],
    },
    {
      role: "Web Development Intern",
      company: "InAmigos Foundation",
      period: "May 2026",
      location: "Remote",
      highlights: [
        "Completed a web development internship focused on front-end development and responsive web design.",
        "Gained hands-on experience with HTML, CSS, JavaScript, and web application development concepts.",
        "Collaborated on web-based development activities and improved understanding of real-world development practices.",
      ],
    },
  ] as InternshipItem[],

  certifications: [
    {
      title: "Use AI Responsibly",
      issuer: "Google (Coursera)",
      date: "Mar 31, 2026",
    },
    {
      title: "AI-Machine Learning Engineer Certificate Course",
      issuer: "Reliance Foundation Skilling Academy",
      date: "Apr 1, 2026",
    },
    {
      title: "TCS iON Career Edge – Interview and Job Readiness",
      issuer: "TCS iON",
      date: "Apr 1–18, 2026",
    },
  ] as CertificationItem[],

  achievements: [
    "Best Innovative Project Award – UEM: Recognized for outstanding contribution in developing a community-driven technical solution.",
    "University Tech Club Member: Actively participated in IoT innovation events, inter-collegiate competitions, and leadership activities.",
    "Participated in multiple inter-collegiate tech competitions, enhancing networking, teamwork, and leadership capabilities.",
  ],

  suggestedQuestions: [
    "Who is Arindam Rakshit?",
    "What are his technical skills?",
    "Tell me about his BidX project.",
    "Tell me about his LiveBoard project.",
    "What experience does he have with Java and Spring Boot?",
    "What internships has he completed?",
    "What is his educational background?",
    "Can he work as a Java Backend Developer?",
    "How can I contact him?",
  ],
};
