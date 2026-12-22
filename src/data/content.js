/**
 * OM YOGESH ZAGADE — PERSONAL PORTFOLIO
 * All editable portfolio content lives here.
 */

export const PLACEHOLDER = "#";

export const profile = {
  name: "Om Yogesh Zagade",
  email: "yzagade894@gmail.com",
  linkedin: {
    label: "linkedin.com/in/omzagade",
    href: "https://www.linkedin.com/in/om-zagade-2b9353372",
  },
  github: {
    label: "github.com/omzagade",
    href: "https://github.com/omzagade",
  },
};

export const sections = [
  { id: "home", label: "Home", hint: "Start" },
  { id: "about", label: "About", hint: "Who I am" },
  { id: "expertise", label: "Expertise", hint: "What I work with" },
  { id: "projects", label: "Projects", hint: "Selected work" },
  { id: "journey", label: "Journey", hint: "My background" },
  { id: "contact", label: "Contact", hint: "Say hello" },
];

export const hero = {
  lines: [
    "Building with AI.",
    "Creating What's Next.",
  ],
  subtitle:
    "I'm Om, an AI & Data Science student exploring intelligent automation, generative AI and data-driven solutions. I enjoy turning ideas into practical digital experiences.",
};

export const about = {
  statement:
    "My journey started with Electrical Engineering and evolved into a growing interest in Artificial Intelligence and Data Science. Today, I'm exploring how technology, automation and intelligent systems can solve real-world problems. I learn by experimenting, building projects and turning concepts into practical solutions.",

  focus: [
    {
      title: "Artificial Intelligence",
      text: "Exploring generative AI, large language models and their practical applications.",
    },
    {
      title: "Workflow Automation",
      text: "Building automated workflows with n8n to reduce repetitive tasks and connect applications.",
    },
    {
      title: "Generative AI & LLMs",
      text: "Experimenting with AI models such as Gemini for content generation and intelligent workflows.",
    },
    {
      title: "Data Science",
      text: "Learning how to work with data, understand patterns and explore machine learning applications.",
    },
    {
      title: "Problem Solving",
      text: "Learning through hands-on projects, experimentation and continuous improvement.",
    },
  ],
};

/** Skills and technologies */

export const skills = [
  {
    title: "Python Programming",
    text: "Building programming fundamentals and exploring practical applications through projects.",
    meta: "Python fundamentals, logic building",
    icon: "CodeXml",
    anim: "nudge",
    span: 2,
  },
  {
    title: "SQL",
    text: "Learning to retrieve, organize and work with structured data.",
    meta: "Queries, filtering, basic aggregations",
    icon: "Database",
    anim: "bob",
    span: 1,
  },
  {
    title: "Data Analytics",
    text: "Exploring datasets and understanding how data can support better decisions.",
    meta: "Data exploration, visualization",
    icon: "ChartColumn",
    anim: "grow",
    span: 1,
  },
  {
    title: "Generative AI",
    text: "Experimenting with AI tools and integrating generative capabilities into practical workflows.",
    meta: "Prompt engineering, Gemini",
    icon: "Sparkles",
    anim: "spark",
    span: 1,
  },
  {
    title: "Large Language Models",
    text: "Exploring how language models can understand information and generate useful responses.",
    meta: "LLM fundamentals, AI prompting",
    icon: "BrainCircuit",
    anim: "think",
    span: 2,
  },
  {
    title: "n8n Workflow Automation",
    text: "Creating workflows that connect applications, process information and automate repetitive tasks.",
    meta: "Triggers, nodes, workflow logic",
    icon: "Workflow",
    anim: "spin",
    span: 1,
  },
  {
    title: "API Integration",
    text: "Exploring how applications communicate and exchange information through APIs.",
    meta: "REST APIs, JSON, webhooks",
    icon: "Blocks",
    anim: "plug",
    span: 2,
  },
  {
    title: "Web Technologies",
    text: "Working with the fundamentals of building and understanding web applications.",
    meta: "HTML, CSS, JavaScript",
    icon: "Monitor",
    anim: "wobble",
    span: 2,
  },
];

/** Selected projects */

export const projects = [
  {
    key: "workflow",
    category: "AI-Powered Business Automation System",
    title: "AI Business OS",
    description:
      "An intelligent business automation system built using n8n, Google Gemini, Google Sheets, and Gmail. It automates customer enquiry processing, AI-powered enquiry analysis, CRM management, and personalised sales email generation.",
    highlights: [
      "Automated customer enquiry collection through webhooks",
      "AI-powered enquiry analysis using Google Gemini",
      "Automatic CRM data storage in Google Sheets",
      "Purchase-intent detection and conditional routing",
      "Personalised AI-generated sales email drafts",
      "Gmail integration",
      "Error handling for failed AI processing",
    ],
    tech: ["n8n", "Google Gemini API", "Google Sheets", "Gmail API", "Webhooks", "Cloudflare Tunnel"],
    view: null, // runs locally (temporary public access via Cloudflare Tunnel), so no live-app link
    demo: "https://youtu.be/7SeWwM4NHuc",
    github: "https://github.com/omzagade/ai-business-os",
    longCard: true, // taller than the other cards: only sticks while it fits on screen
    glow: "radial-gradient(70% 80% at 20% 10%, rgba(61,123,255,0.22), transparent 60%), #0a0d14",
  },
  {
    key: "dashboard",
    category: "Data Visualization",
    title: "Netflix Catalog Dashboard",
    description:
      "An interactive dashboard exploring Netflix's content catalog, analyzing yearly content additions, the balance between movies and TV shows, and the top content-producing countries.",
    highlights: [
      "Movies vs TV Shows analysis",
      "Yearly content distribution",
      "TV Show percentage trends",
      "Top 10 content-producing countries",
    ],
    tech: ["HTML", "Plotly.js", "Data Visualization"],
    view: "https://omzagade.github.io/Netflix-Catalog-Dashboard/",
    github: "https://github.com/omzagade/Netflix-Catalog-Dashboard",
    glow: "radial-gradient(70% 80% at 85% 0%, rgba(126,166,255,0.2), transparent 60%), #0a0c12",
  },
  {
    key: "prediction",
    category: "Machine Learning",
    title: "House Price Prediction",
    description:
      "A machine learning project exploring how property-related features can be used to estimate house prices through predictive modeling.",
    highlights: [
      "Housing data exploration",
      "Feature-based price prediction",
      "Regression modeling",
      "Machine learning experimentation",
    ],
    tech: ["Python", "Machine Learning", "scikit-learn"],
    view: "https://pune-house-price-prediction-2026-u2ta6m9sedpqznbat9o4r6.streamlit.app/",
    github: "https://github.com/omzagade/pune-house-price-prediction-2026",
    glow: "radial-gradient(70% 80% at 10% 100%, rgba(61,123,255,0.2), transparent 60%), #0a0c11",
  },
  {
    key: "booking",
    category: "Web Development",
    title: "Movie Ticket Booking Website",
    description:
      "A movie ticket booking web application designed to provide an interactive experience for browsing movies, selecting seats and exploring the booking process.",
    highlights: [
      "Movie browsing interface",
      "Interactive seat selection",
      "Booking workflow",
      "Responsive user interface",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    view: PLACEHOLDER,
    github: PLACEHOLDER,
    glow: "radial-gradient(70% 80% at 80% 100%, rgba(126,166,255,0.2), transparent 60%), #0a0d13",
  },
];

/** Education and professional journey */

export const journey = [
  {
    period: "2021–2025",
    title: "Diploma in Electrical Engineering",
    place: "PES Polytechnic College, Chhatrapati Sambhajinagar",
    text: "Developed an engineering foundation through electrical concepts, practical exposure and technical learning.",
  },
  {
    period: "2025–Present",
    title: "BE in Data Science",
    place: "Sahyadri Valley College of Engineering & Technology",
    text: "Pursuing engineering studies while exploring artificial intelligence, data science, machine learning and emerging technologies.",
  },
  {
    period: "Present",
    title: "Exploring AI & Automation",
    place: "Independent Learning & Projects",
    text: "Building practical automation workflows, experimenting with generative AI and developing projects to strengthen technical skills.",
  },
];

/** Contact section */

export const contact = {
  lines: [
    "Have an Idea?",
    "Let's Build Something Intelligent.",
  ],
  text:
    "I'm always interested in learning, exploring new technologies and connecting with people working on interesting ideas. Let's connect.",
};