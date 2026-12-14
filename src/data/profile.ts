/**
 * Single source of truth for the portfolio content.
 * Everything here comes from Pablo's CV and his Ayesa recommendation letter.
 * Edit this file to update the site — components only render it.
 *
 * TODO markers show where information is missing from the source documents.
 */

export const profile = {
  name: "Pablo Naredo Bernardos",
  shortName: "Pablo Naredo",
  role: "Industrial Engineer · Automation & Software",
  headline: "Industrial engineer who builds the software that makes engineering work faster.",
  intro:
    "I combine an industrial engineering background with hands-on software development — from .NET tools that automate BIM workflows to modern web apps — and the field experience of supervising a utility-scale solar build.",
  location: "Sydney, Australia",
  email: "pnaredobernardos@gmail.com",
  linkedin: "https://www.linkedin.com/in/pablonaredo",
  cv: "/Pablo-Naredo-Bernardos-CV.pdf",
  workRights: "Australian Working Holiday Visa, valid until 08/09/2027",
  /** TODO: add a professional photo at /public/pablo.jpg and set this to "/pablo.jpg" */
  photo: null as string | null,
  /** Optional extra links (GitHub, personal site…). TODO: add if available. */
  otherLinks: [] as { label: string; href: string }[],
};

export const route = [
  { place: "Seville", country: "Spain", years: "2020 – 2025" },
  { place: "Fortaleza", country: "Brazil", years: "" },
  { place: "Taupō", country: "New Zealand", years: "2025 – 2026" },
  { place: "Sydney", country: "Australia", years: "Now" },
];

export const about = {
  paragraphs: [
    "I'm an industrial engineer specialised in industrial automation, trained at the Higher Technical School of Engineering of the University of Seville. My path has moved between three worlds that rarely sit together: mechanical design, software development and on-site project execution.",
    "At Ayesa Engineering, in the Digital Engineering department, I developed software tools for BIM modelling in AutoCAD and Civil 3D using the .NET API — automating repeatable engineering tasks such as the generation of pipe profile alignments, which cut cycle times and removed manual, error-prone steps. Before that, I designed suspension components for the ARUS Formula Student team, and more recently I supervised the installation of photovoltaic panels on a utility-scale solar farm in New Zealand.",
    "Alongside that, I build responsive websites and e-commerce projects with React, Next.js and the Shopify Storefront API, taking care of deployment, domains, SEO and performance.",
    "What connects it all is a way of working my former supervisor described well: technical thoroughness, a strong sense of responsibility and a clear focus on delivering value. I'm looking to keep bringing engineering and software together, in teams that value continuous improvement.",
  ],
  strengths: [
    { title: "Engineering + software", text: "An industrial engineer who writes production tools, not just specifications." },
    { title: "Automation mindset", text: "Turns repetitive, error-prone engineering tasks into reliable software." },
    { title: "Field-tested", text: "Has run work on site, on a utility-scale solar farm, not only behind a screen." },
    { title: "International", text: "Worked in Spain and New Zealand, now based in Australia; three languages." },
  ],
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  points: string[];
  tags: string[];
  featured?: boolean;
};

export const experience: Experience[] = [
  {
    company: "Freelance",
    role: "Website Development & E-commerce",
    period: "Present",
    location: "Remote",
    summary: "Responsive websites for small businesses and e-commerce projects.",
    points: [
      "Built websites using JavaScript, React, Next.js and the Shopify Storefront API.",
      "Managed deployment, domains, SEO and website performance optimisation.",
    ],
    tags: ["React", "Next.js", "JavaScript", "Shopify Storefront API", "SEO"],
  },
  {
    company: "Solmech",
    role: "Solar Installation Supervisor",
    period: "Oct 2025 – Sep 2026",
    location: "Taupō, New Zealand",
    summary: "On-site supervision for utility-scale renewable energy projects.",
    points: ["Supervised the installation of photovoltaic (PV) solar panels on utility-scale solar farm projects."],
    tags: ["Site supervision", "Utility-scale PV", "Renewable energy"],
  },
  {
    company: "Ayesa Engineering",
    role: "Industrial Automation Engineer",
    period: "Apr 2024 – Oct 2025",
    location: "Seville, Spain",
    summary: "Digital Engineering department — software tools that optimise engineering processes.",
    points: [
      "Developed software tools for BIM modelling in Autodesk AutoCAD and Autodesk Civil 3D using the .NET API.",
      "Automated routine engineering tasks, such as the repeatable generation of pipe profile alignments and related data, reducing cycle times and minimising manual errors.",
      "Applied version control, rigorous testing and thorough documentation to make the tools maintainable and easy for the team to adopt.",
      "Worked with multidisciplinary teams and adapted quickly to new technologies such as scripting and containerisation.",
    ],
    tags: ["C#", ".NET", "AutoCAD API", "Civil 3D", "BIM", "Automation"],
    featured: true,
  },
  {
    company: "Formula Student – ARUS Team Seville",
    role: "Mechanical Design Engineer",
    period: "Oct 2022 – Nov 2023",
    location: "Seville, Spain",
    summary: "University motorsport team designing and building a competition race car.",
    points: [
      "Designed and developed suspension system components using CATIA V5.",
      "Used physics-based engineering and simulation software to analyse suspension behaviour.",
    ],
    tags: ["CATIA V5", "Suspension design", "Simulation"],
  },
];

export const education = {
  degree: {
    title: "Bachelor's Degree in Industrial Technologies Engineering",
    school: "Higher Technical School of Engineering, University of Seville",
    place: "Seville, Spain",
    period: "2020 – 2025",
    note: "Specialisation: Industrial Automation",
  },
  courses: [
    {
      title: "Python for Everybody — Specialisation",
      school: "University of Michigan · Coursera",
      period: "May 2024",
      detail: "Data Structures, Access Web Data, Databases, Capstone",
    },
    {
      title: "Introduction to Data Engineering",
      school: "IBM · Coursera",
      period: "Jun 2024",
      detail: "Remote",
    },
  ],
  certificates: ["Cambridge English B2", "IELTS General Training", "CELPE-Bras B2 (Portuguese)", "White Card", "Driver's licence"],
};

export const skills = {
  core: ["C# / .NET", "AutoCAD & Civil 3D API", "Python", "React & Next.js", "CATIA V5"],
  groups: [
    {
      title: "Programming & data",
      items: ["Python — data analysis, data science, automation", "C#", ".NET Framework & AutoCAD API", "JavaScript / TypeScript", "React & Next.js", "Shopify Storefront API"],
    },
    {
      title: "CAD & engineering",
      items: ["CATIA V5", "AutoCAD", "Autodesk Civil 3D", "BIM modelling", "Simulation of suspension behaviour"],
    },
    {
      title: "Professional practice",
      items: ["Process automation", "Version control", "Testing", "Technical documentation", "Deployment, domains & SEO", "On-site installation supervision"],
    },
    {
      title: "Interpersonal",
      items: ["Multidisciplinary collaboration", "Clear, professional communication", "Initiative", "Reliability under pressure", "Fast adaptation to new technologies"],
    },
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "Professional · Cambridge B2 & IELTS GT" },
    { name: "Portuguese", level: "Professional · CELPE-Bras B2" },
  ],
};

export type Project = {
  name: string;
  context: string;
  description: string;
  goal: string;
  role: string;
  tools: string[];
  result?: string;
};

export const projects: Project[] = [
  {
    name: "BIM automation tools for Civil 3D",
    context: "Ayesa Engineering · 2024–2025",
    description: "Software tools built on the AutoCAD / Civil 3D .NET API for BIM modelling.",
    goal: "Optimise engineering processes by automating routine tasks, such as generating pipe profile alignments and related data.",
    role: "Developed the tools, applying version control, testing and documentation so the team could adopt them.",
    tools: ["C#", ".NET", "AutoCAD API", "Civil 3D"],
    result: "Shorter cycle times and fewer manual, error-prone steps.",
  },
  {
    name: "Formula Student suspension",
    context: "ARUS Team Seville · 2022–2023",
    description: "Suspension system components for the university's Formula Student race car.",
    goal: "Design suspension components and understand their behaviour before manufacture.",
    role: "Mechanical design engineer: component design in CATIA V5 and physics-based simulation of suspension behaviour.",
    tools: ["CATIA V5", "Simulation software"],
  },
  {
    name: "Websites & e-commerce",
    context: "Freelance · present",
    description: "Responsive websites for small businesses and e-commerce projects.",
    goal: "Give small businesses fast, well-positioned online stores and sites.",
    role: "End-to-end: build, deployment, domains, SEO and performance optimisation.",
    tools: ["JavaScript", "React", "Next.js", "Shopify Storefront API"],
  },
];

export const recommendation = {
  author: "Carlos Rodríguez Alonso",
  title: "MSc. Industrial Engineer · Direct supervisor",
  org: "Digital Engineering department, Ayesa",
  date: "Seville, December 2025",
  lead: "Pablo made significant contributions to the development of tools aimed at optimizing engineering processes.",
  quotes: [
    "He consistently exhibited technical thoroughness, a strong sense of responsibility, and a clear focus on delivering value.",
    "Pablo demonstrated initiative, unwavering reliability, and a constructive approach even in high-pressure environments.",
    "I am confident that he will add considerable value to any engineering team through his analytical skills and dedication to continuous improvement.",
  ],
  qualities: ["Technical thoroughness", "Responsibility", "Focus on value", "Initiative", "Reliability", "Calm under pressure", "Clear communication", "Continuous improvement"],
};

export const nav = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "recommendation", label: "Recommendation" },
  { id: "contact", label: "Contact" },
];
