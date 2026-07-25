export const profile = {
  name: "Kiran N",
  role: "Software Engineer",
  tagline: "I build fast, thoughtful software — from backend systems to the pixels you tap.",
  location: "Based in India · Open to remote",
  email: "kirankandaalam@gmail.com",
  resumeUrl: "#",
  socials: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://linkedin.com/" },
    { label: "Email", href: "mailto:kirankandaalam@gmail.com" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a software engineer who enjoys turning ambiguous problems into clean, reliable systems. My work spans full-stack web apps, APIs, and the occasional obsession with developer tooling.",
    "I care about craftsmanship — code that reads well, ships confidently, and holds up under real usage. When I'm not building, I'm usually reading about distributed systems or tinkering with side projects.",
  ],
  stats: [
    { value: "3+", label: "Years building software" },
    { value: "15+", label: "Projects shipped" },
    { value: "5", label: "Languages used daily" },
  ],
};

export const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "Tailwind CSS", "Redux", "Vite"],
  },
  {
    group: "Backend",
    items: ["Node.js", "Express", "REST APIs", "GraphQL", "PostgreSQL"],
  },
  {
    group: "Tools & Cloud",
    items: ["Git", "Docker", "AWS", "CI/CD", "Linux"],
  },
];

export const projects = [
  {
    title: "Realtime Analytics Dashboard",
    description:
      "A live dashboard for tracking product metrics with sub-second updates, built on a WebSocket pipeline and a component library designed for dense data.",
    tags: ["React", "Node.js", "WebSockets", "PostgreSQL"],
    href: "#",
    number: "01",
  },
  {
    title: "Task Flow — Team Planner",
    description:
      "A drag-and-drop project planner with keyboard-first navigation, optimistic updates, and offline support via a local-first sync engine.",
    tags: ["Next.js", "TypeScript", "IndexedDB"],
    href: "#",
    number: "02",
  },
  {
    title: "DevTools CLI",
    description:
      "An opinionated CLI that scaffolds services, wires CI, and enforces team conventions — cut new-service setup time from a day to minutes.",
    tags: ["Python", "CLI", "Automation"],
    href: "#",
    number: "03",
  },
  {
    title: "API Gateway Service",
    description:
      "A lightweight gateway handling auth, rate limiting, and request routing for a microservices backend serving thousands of daily requests.",
    tags: ["Java", "Spring Boot", "Docker"],
    href: "#",
    number: "04",
  },
];

export const experience = [
  {
    role: "Software Engineer",
    company: "Current Company",
    period: "2023 — Present",
    description:
      "Building and maintaining core product features across the stack, mentoring new engineers, and improving deployment reliability.",
  },
  {
    role: "Software Engineer Intern",
    company: "Previous Company",
    period: "2022 — 2023",
    description:
      "Shipped internal tooling and customer-facing features, working closely with design and product to ship fast without cutting corners.",
  },
  {
    role: "B.Tech, Computer Science",
    company: "University",
    period: "2019 — 2023",
    description:
      "Focused on data structures, systems, and software engineering fundamentals; led a student developer community on the side.",
  },
];
