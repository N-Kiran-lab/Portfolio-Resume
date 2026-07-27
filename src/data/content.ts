export const nav = [
  { label: "Home", href: "#top" },
  { label: "About Me", href: "#about" },
  { label: "Skill", href: "#skills" },
  { label: "Background", href: "#background" },
  { label: "Projects", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const profile = {
  name: "N Kiran",
  firstName: "Kiran",
  badge: { plain: "DATA ANALYST", accent: "PORTFOLIO" },
  taglineParts: [
    { text: "I help teams find " },
    { text: "clarity", accent: true },
    { text: " through " },
    { text: "data", accent: true },
    { text: "." },
  ],
  location: "Bagalur, Tamil Nadu, India",
  email: "kirankandaalam@gmail.com",
  phone: "",
  resumeUrl: "#",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/n-kiran81b9ba2ab", icon: "linkedin" },
    { label: "Email", href: "mailto:kirankandaalam@gmail.com", icon: "mail" },
  ],
};

export const about = {
  greetingLead: "Hello,",
  greetingName: "Kiran",
  bio: [
    { text: "Data Analyst — Operations & Reporting", accent: true },
    {
      text: " with hands-on experience across attendance, LMS, and stakeholder workflows in the corporate EdTech / L&D space. Proficient in ",
    },
    { text: "Excel, Google Sheets, Google Slides, Dashboard Design, and Data Validation", accent: true },
    {
      text: " for building clear, reliable reporting. Comfortable with end-to-end data cleaning, KPI and impact analysis, and turning raw operational data into dashboards and structured reports that ",
    },
    { text: "leadership can act on", accent: true },
    { text: "." },
  ],
};

type SkillColumn = {
  title: string;
  titleAccent: string;
  isList?: boolean;
  items: { label: string; icon?: string }[];
};

export const skills: { columns: SkillColumn[] } = {
  columns: [
    {
      title: "Reporting",
      titleAccent: "& Dashboards",
      items: [
        { label: "Excel & Google Sheets", icon: "file-spreadsheet" },
        { label: "Google Slides", icon: "presentation" },
        { label: "Dashboard Design", icon: "layout-dashboard" },
        { label: "Data Validation", icon: "check-check" },
      ],
    },
    {
      title: "Data",
      titleAccent: "Analysis",
      items: [
        { label: "KPI & Performance Analysis", icon: "trending-up" },
        { label: "Impact Analysis", icon: "target" },
        { label: "Data Cleaning & Transformation", icon: "wand-sparkles" },
      ],
    },
    {
      title: "Workflow",
      titleAccent: "Automation",
      items: [
        { label: "Workflow Automation", icon: "workflow" },
        { label: "Mail Merge & Templates", icon: "mail-plus" },
        { label: "Process Optimization", icon: "settings-2" },
      ],
    },
    {
      title: "Data Analytic",
      titleAccent: "Methods",
      isList: true,
      items: [
        { label: "Stakeholder Alignment" },
        { label: "Cross-Functional Collaboration" },
        { label: "Key Account Coordination" },
        { label: "Attendance & LMS Tracking" },
        { label: "Pre/Post Evaluation" },
      ],
    },
  ],
};

export const background = {
  education: [
    {
      org: "New Horizon College of Engineering",
      lines: [
        {
          title: "Bachelor of Electronics and Communication Engineering",
          period: "2016 — 2021",
          note: "",
        },
      ],
    },
    {
      org: "St Francis PU College",
      lines: [
        {
          title: "Pre-University Education (PCME)",
          period: "2014 — 2016",
          note: "Physics, Chemistry, Mathematics, Electronics.",
        },
      ],
    },
  ],
  experience: [
    {
      org: "Yzerly (EdTech — Corporate Learning & Training)",
      lines: [
        {
          title: "Data Analyst — Operations & Reporting",
          period: "Full time, June 2024 — December 2025",
          note: "Managed end-to-end delivery of 50+ corporate training programs for 20+ enterprise clients — LMS updates, attendance tracking, and pre/post-evaluation. Cleaned and transformed 20,000+ learner records into dashboards and structured reports, automating routine reports and cutting manual effort by 90%.",
        },
      ],
    },
  ],
};

type DescPart = { text: string; accent?: boolean };

export const projects: {
  index: string;
  title: string;
  icon: string;
  descriptionParts: DescPart[];
  tags: string[];
  href: string;
}[] = [
  {
    index: "01",
    title: "CSAT Dashboard — Engagement",
    icon: "bar-chart-3",
    descriptionParts: [
      { text: "Built a live CSAT dashboard consolidating " },
      { text: "70,000+ participant responses", accent: true },
      { text: ", " },
      { text: "reducing manual reporting effort by 95%", accent: true },
      { text: " and enabling real-time leadership insights." },
    ],
    tags: ["Dashboards", "CSAT", "Automation"],
    href: "#",
  },
  {
    index: "02",
    title: "Delivery Dashboard — Performance",
    icon: "trending-up",
    descriptionParts: [
      { text: "Developed a CEO-level dashboard covering " },
      { text: "150+ training programs", accent: true },
      { text: ", " },
      { text: "cutting manual reporting by 90%", accent: true },
      { text: " and supporting data-driven capacity planning." },
    ],
    tags: ["Dashboards", "KPIs", "Capacity Planning"],
    href: "#",
  },
  {
    index: "03",
    title: "Cohort & Individual Training Reports",
    icon: "file-text",
    descriptionParts: [
      { text: "Delivered cohort and individual reports for " },
      { text: "20+ batches", accent: true },
      { text: " across multiple departments and programs, " },
      { text: "reducing report preparation time by 50%", accent: true },
      { text: " through automation." },
    ],
    tags: ["Reporting", "Automation"],
    href: "#",
  },
  {
    index: "04",
    title: "Email Evaluator",
    icon: "mail-check",
    descriptionParts: [
      { text: "Automated CEFR-based evaluation for " },
      { text: "1,000+ emails per batch", accent: true },
      { text: ", " },
      { text: "reducing assessment turnaround time by 90%", accent: true },
      { text: " with consistent, standardized scoring and humanized feedback." },
    ],
    tags: ["Automation", "Evaluation", "CEFR"],
    href: "#",
  },
  {
    index: "05",
    title: "Internal File Overview",
    icon: "database",
    descriptionParts: [
      { text: "Centralized operational data for " },
      { text: "20,000+ participants", accent: true },
      { text: " across multiple batches, " },
      { text: "reducing manual performance tracking and reporting effort by 90%", accent: true },
      { text: " through formulas." },
    ],
    tags: ["Data Cleaning", "Formulas"],
    href: "#",
  },
  {
    index: "06",
    title: "Certificate Mapping System",
    icon: "badge-check",
    descriptionParts: [
      { text: "Eliminated near-100% manual mapping errors in certificate generation for " },
      { text: "200+ participants", accent: true },
      { text: ", " },
      { text: "cutting processing time from hours to minutes per batch", accent: true },
      { text: " with mail merge integration." },
    ],
    tags: ["Mail Merge", "Automation"],
    href: "#",
  },
];
