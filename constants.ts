import { Experience, Project, SkillData } from "./types";

export const PORTFOLIO_OWNER = "Alex Dev";
export const PORTFOLIO_ROLE = "Senior Full Stack Engineer";
export const PORTFOLIO_BIO = `I am a passionate developer with over 8 years of experience building scalable web applications. I specialize in the React ecosystem and cloud-native architectures. My goal is to create seamless user experiences backed by robust engineering.`;

export const SOCIAL_LINKS = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  email: "alex@example.com"
};

export const EXPERIENCES: Experience[] = [
  {
    id: "1",
    role: "Senior Frontend Engineer",
    company: "TechFlow Solutions",
    period: "2021 - Present",
    description: [
      "Led the migration of a legacy monolith to a micro-frontend architecture using React and Module Federation.",
      "Improved site performance by 40% through code splitting and server-side rendering optimizations.",
      "Mentored a team of 5 junior developers and established coding standards."
    ]
  },
  {
    id: "2",
    role: "Full Stack Developer",
    company: "Creative Pulse Agency",
    period: "2018 - 2021",
    description: [
      "Developed and maintained 15+ client websites using Next.js and Node.js.",
      "Integrated payment gateways (Stripe, PayPal) and headless CMS solutions (Contentful, Strapi).",
      "Collaborated closely with designers to implement pixel-perfect UIs."
    ]
  },
  {
    id: "3",
    role: "Junior Web Developer",
    company: "StartUp Inc.",
    period: "2016 - 2018",
    description: [
      "Built responsive landing pages using HTML, CSS, and jQuery.",
      "Assisted in backend API development using Express.js.",
      "Participated in daily stand-ups and agile sprint planning."
    ]
  }
];

export const SKILLS: SkillData[] = [
  { name: "React/Next.js", level: 95, category: "Frontend" },
  { name: "TypeScript", level: 90, category: "Frontend" },
  { name: "Tailwind CSS", level: 95, category: "Frontend" },
  { name: "Node.js", level: 85, category: "Backend" },
  { name: "GraphQL", level: 80, category: "Backend" },
  { name: "PostgreSQL", level: 75, category: "Backend" },
  { name: "Docker/K8s", level: 70, category: "Tools" },
  { name: "AWS", level: 75, category: "Tools" },
  { name: "Git", level: 90, category: "Tools" },
  { name: "System Design", level: 85, category: "Soft Skills" },
  { name: "Mentoring", level: 90, category: "Soft Skills" },
];

export const PROJECTS: Project[] = [
  {
    id: "p1",
    title: "E-Commerce Dashboard",
    description: "A comprehensive analytics dashboard for online retailers. Features real-time data visualization, inventory management, and automated reporting.",
    techStack: ["React", "TypeScript", "Recharts", "Firebase"],
    imageUrl: "https://picsum.photos/600/400?random=1",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: "p2",
    title: "AI Content Generator",
    description: "A SaaS application helping marketers generate blog posts and social media captions using large language models.",
    techStack: ["Next.js", "Gemini API", "Tailwind", "Stripe"],
    imageUrl: "https://picsum.photos/600/400?random=2",
    demoUrl: "#",
    repoUrl: "#"
  },
  {
    id: "p3",
    title: "TaskFlow Manager",
    description: "A collaborative project management tool with drag-and-drop kanban boards and team chat functionality.",
    techStack: ["Vue.js", "Node.js", "Socket.io", "MongoDB"],
    imageUrl: "https://picsum.photos/600/400?random=3",
    demoUrl: "#",
    repoUrl: "#"
  }
];