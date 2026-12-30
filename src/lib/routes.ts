import { ART_MEDIUMS } from "./art-data";
import { CASE_STUDIES } from "./work-data";

export interface RouteEntry {
  path: string;
  section: "work" | "art" | "meta";
  title: string;
  description: string;
  priority: number;
}

export const DISALLOWED_PATHS = ["/trap", "/admin", "/admin/analytics"] as const;

export const STATIC_ROUTES: RouteEntry[] = [
  {
    path: "/",
    section: "work",
    title: "Blue Caban — AI Native Product Designer (Seattle, WA)",
    description:
      "Product design portfolio, flagship AI case studies, live prototypes, and grounded AI assistant.",
    priority: 1.0,
  },
  {
    path: "/about",
    section: "work",
    title: "About — Blue Caban",
    description:
      "Background, 5 years of product design experience, BFA in Photography, and Seattle/remote product-company focus.",
    priority: 0.8,
  },
  {
    path: "/resume",
    section: "work",
    title: "Resume — Blue Caban",
    description:
      "Clean single-column ATS-safe HTML resume and downloadable PDF.",
    priority: 0.9,
  },
  {
    path: "/notes",
    section: "work",
    title: "Notes — Blue Caban",
    description:
      "Essays on AI UX, evals, accessible streaming interfaces, and design engineering.",
    priority: 0.7,
  },
  {
    path: "/contact",
    section: "work",
    title: "Contact — Blue Caban",
    description:
      "Intent-based contact for product design hiring, fine art/print inquiries, or general messages.",
    priority: 0.7,
  },
  {
    path: "/art",
    section: "art",
    title: "Fine Art — Blue Caban",
    description:
      "Six bodies of fine art work: photographs, gouache, digital paintings, digital collages, oil paintings, and abstract assemblage.",
    priority: 0.85,
  },
  {
    path: "/for-ai",
    section: "meta",
    title: "For AI & Recruiters — Blue Caban",
    description:
      "Transparent, human-inspectable proof page with verified links, role preferences, and FAQ.",
    priority: 0.6,
  },
  {
    path: "/privacy",
    section: "meta",
    title: "Privacy & Analytics — Blue Caban",
    description:
      "Cookieless PostHog analytics, masked session replays, and bot classification disclosure.",
    priority: 0.3,
  },
];

export function getAllPublicRoutes(): RouteEntry[] {
  const workRoutes: RouteEntry[] = CASE_STUDIES.map((cs) => ({
    path: `/work/${cs.slug}`,
    section: "work",
    title: `${cs.title} — Blue Caban`,
    description: cs.summary,
    priority: cs.flagship ? 0.9 : 0.75,
  }));

  const artMediumRoutes: RouteEntry[] = ART_MEDIUMS.map((m) => ({
    path: `/art/${m.slug}`,
    section: "art",
    title: `${m.label} — Fine Art — Blue Caban`,
    description: m.description,
    priority: 0.75,
  }));

  return [...STATIC_ROUTES, ...workRoutes, ...artMediumRoutes];
}
