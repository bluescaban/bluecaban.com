import { SITE } from "./site";

/** Resume content for /resume and the downloads. After editing, run: npm run build:resume */
export const RESUME_FILES = {
  docx: "/resume/Blue_Caban_Resume_2027.docx",
  pdf: "/resume/Blue_Caban_Resume_2027.pdf",
};

export const RESUME_SUMMARY = `${SITE.positioning} ${SITE.experienceSummary}`;

export const EXPERIENCE = [
  {
    role: "UX Designer 3 — AI-First Rapid Prototyping",
    company: "Valorem Reply",
    dates: "01/2025 – Present",
    summary:
      "Lead product design and coded rapid prototyping for enterprise B2B commerce and risk/safety platforms across cross-functional product and engineering teams.",
    highlights: [
      {
        heading: "B2B Partner Commerce Platform (Coded Prototype)",
        bullets: [
          "Redesigned an enterprise partner commerce platform from system architecture, user flows, and personas through to a connected, coded prototype covering reseller experiences, goal tracking, AI recommendations, and estimate, quote, and purchase flows.",
          "Moved the team from static Figma mockups to working prototypes built in Cursor and GitHub—now the team standard—with Claude for AI-assisted design; contributed front-end code directly to the live prototype.",
          "Produced demo videos with Adobe After Effects, Claude, and ElevenLabs and presented designs to executive stakeholders.",
          "Won the 2025 Valorem Giant Tech Innovation Award for delivering a complex proof of concept on an accelerated schedule, unlocking follow-on contract momentum.",
        ],
      },
      {
        heading: "AI Enablement & Rapid Prototyping Practice",
        bullets: [
          "Co-led a Prototype Playbook initiative on a leadership team, defining a reusable company framework for AI-native rapid prototyping.",
          "Ran an in-person Rapid Prototyping workshop at Reply XChange 2026 in Chicago plus internal workshops on Cursor, GitHub, Claude, ElevenLabs, and Vercel.",
        ],
      },
      {
        heading: "Risk & Safety Data Visualization",
        bullets: [
          "Led UX design and prototyping for the Technology Map (visualizing risks, technologies, products, and harms) and the Digital Scorecard (scoring methodology and UI components evaluating product safety and risk).",
        ],
      },
    ],
  },
  {
    role: "UX Developer",
    company: "Spur Reply",
    dates: "09/2021 – 12/2024",
    summary:
      "End-to-end UX/UI design and production front-end engineering across enterprise web platforms, mobile approval apps, and internal generative AI tooling.",
    highlights: [
      {
        heading: "Product Showcase Web Platform (Guided Tours)",
        bullets: [
          "Designed and developed a web presentation platform spanning 50+ products and services, increasing user engagement by 67% and conversion by 14%.",
          "Owned UX/UI design in Figma and front-end development in React, Redux, Next.js, TypeScript, Tailwind CSS, and Azure; informed iterations via Adobe Analytics and Power BI.",
        ],
      },
      {
        heading: "Approval Workflow Mobile App (Ticket to Entry)",
        bullets: [
          "Led design and development of a mobile app that fully automated a business decision approval workflow serving 500+ enterprise leaders worldwide (Figma, After Effects, Power Automate, Power Apps).",
        ],
      },
      {
        heading: "Persona-Driven Generative AI Chatbot (Internal)",
        bullets: [
          "Designed and engineered a Persona-Driven Generative AI Chatbot to replace the internal resource portal using React, Next.js, Node.js, and LangChain.",
        ],
      },
      {
        heading: "Enterprise Collaboration Product UI",
        bullets: [
          "Delivered workflow UI improvements, wireframes, and interactive prototypes for enterprise collaboration apps and workflows.",
        ],
      },
    ],
  },
];

export const SKILLS = [
  {
    label: "Design",
    items:
      "Product Design, UX Design, UI Design, Interaction Design, AI-First Rapid Prototyping, User Research, Motion Graphics, Mobile Design, Design Systems, WCAG 2.2 AA",
  },
  {
    label: "AI & Design Tools",
    items:
      "Cursor, Claude, GitHub, Vercel, ElevenLabs, Figma, After Effects, Photoshop, Illustrator, Adobe Analytics, Power BI, Blender",
  },
  {
    label: "Front-End Development",
    items:
      "TypeScript, JavaScript, React, React Native, Next.js, Node.js, LangChain, Tailwind CSS, HTML, CSS, Git",
  },
];

export const EDUCATION = [
  {
    name: "Bachelor of Fine Arts (Photography)",
    detail: "SUNY Purchase College (graphic design, painting, printmaking, art history)",
  },
  { name: "Artist in Residence", detail: "Yale Norfolk School of Art" },
];
