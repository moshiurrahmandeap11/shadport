import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export interface ProjectLink {
  name: string;
  url: string;
}

export interface ProjectThumbnail {
  url: string;
  publicId: string;
  mediaType: string;
}

export interface ProjectDocAsset {
  name: string;
  url: string;
  publicId: string;
  mimeType: string;
  size: number;
}

export interface Project {
  _id?: string;
  id?: number;
  title: string;
  slug: string;
  short_description: string;
  description: string;
  techStack: string[];
  features: string[];
  challenges: string[];
  learnings: string[];
  links: ProjectLink[];
  screenshots: string[];
  thumbnail: ProjectThumbnail | null;
  video?: ProjectThumbnail | null;
  files?: ProjectDocAsset[];
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProjectsResponse {
  success: boolean;
  message: string;
  data: Project[];
}

export interface ProjectResponse {
  success: boolean;
  message: string;
  data: Project;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api";

// ── Raw fetch helpers ──────────────────────────────────────────────────────

export async function fetchProjects(): Promise<ProjectsResponse> {
  const res = await fetch(`${API_BASE}/projects`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
}

export async function fetchProjectBySlug(slug: string): Promise<ProjectResponse> {
  const res = await fetch(`${API_BASE}/projects/${slug}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch project");
  return res.json();
}

// ── TanStack Query hooks ───────────────────────────────────────────────────

const projectsQueryKey = ["projects", "list"] as const;
const projectDetailQueryKey = (slug: string) => ["projects", "detail", slug] as const;

export function useProjects() {
  return useQuery<ProjectsResponse, Error>({
    queryKey: projectsQueryKey,
    queryFn: () => fetchProjects(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useProject(slug: string) {
  return useQuery<ProjectResponse, Error>({
    queryKey: projectDetailQueryKey(slug),
    queryFn: () => fetchProjectBySlug(slug),
    enabled: !!slug,
    staleTime: 1000 * 60 * 5,
  });
}

export function usePrefetchProject() {
  const queryClient = useQueryClient();
  return (slug: string) => {
    queryClient.prefetchQuery({
      queryKey: projectDetailQueryKey(slug),
      queryFn: () => fetchProjectBySlug(slug),
      staleTime: 1000 * 60 * 5,
    });
  };
}

// ── Mutations ────────────────────────────────────────────────────────────────

export function useCreateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await fetch(`${API_BASE}/projects`, {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to create project");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}

export function useUpdateProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ slug, formData }: { slug: string; formData: FormData }) => {
      const res = await fetch(`${API_BASE}/projects/${slug}`, {
        method: "PUT",
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to update project");
      return res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
      queryClient.invalidateQueries({ queryKey: projectDetailQueryKey(variables.slug) });
    },
  });
}

export function useDeleteProject() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (slug: string) => {
      const res = await fetch(`${API_BASE}/projects/${slug}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete project");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["projects"] });
    },
  });
}

// ── Static fallback data (for SSR / initial render before API is ready) ─────

export const staticProjects: Project[] = [
  {
    "id": 1,
    "_id": "cmxhv5z9z000008k1zkxn6r4n",
    "title": "Labto AI",
    "slug": "labto-ai",
    "short_description": "Autonomous, embeddable AI shopping assistant & website copilot (<15KB script) featuring pgvector product RAG, automated policy scraping, and 1-click cart injection.",
    "description": "Labto AI (labtoai.com) is an autonomous, embeddable AI sales assistant and website copilot engineered for modern e-commerce storefronts including Shopify, WooCommerce, Webflow, BigCommerce, and custom Next.js applications.\r\n\r\nDeployed via a single <15KB asynchronous JavaScript tag, Labto AI pairs pgvector-grounded semantic product search and automated 4-tier website policy crawling with a decoupled CustomEvent Cart Bridge—allowing shoppers to ask natural-language questions, verify store policies with zero pricing hallucinations, and add products directly to their cart inside the chat.",
    "techStack": [
      "Next.js",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "pgvector",
      "Prisma",
      "Tailwind CSS",
      "Polar.sh",
      "CustomEvent Bridge"
    ],
    "features": [
      "1-line <15KB async embeddable widget compatible with Shopify, WooCommerce, Webflow, BigCommerce & Next.js",
      "pgvector semantic RAG search grounded in live store catalog and crawled policy chunks",
      "Decoupled CustomEvent Cart Bridge enabling 1-click cart injection directly from chat",
      "Automated 4-tier web crawler ingesting product catalogs, FAQs, shipping & return policies",
      "Merchant Theme Customizer for brand colors, launcher icons, greeting prompts & white-labeling",
      "Sub-1.2s streaming AI responses with domain whitelisting and API key management",
      "Usage-based billing & 100% credit rollover powered by Polar.sh"
    ],
    "challenges": [
      "Keeping the embeddable storefront bundle under 15KB with zero impact on host site Core Web Vitals",
      "Eliminating pricing and inventory hallucinations by enforcing strict pgvector RAG grounding",
      "Designing a framework-agnostic CustomEvent Cart Bridge without exposing merchant API keys in client scripts",
      "Isolating widget CSS and state cleanly across arbitrary host storefronts"
    ],
    "learnings": [
      "Building lightweight, sandboxed third-party JavaScript widgets with Shadow DOM / isolated styling",
      "Architecting multi-tenant pgvector knowledge ingestion pipelines and domain-whitelisted APIs",
      "Implementing hybrid subscription + one-time credit rollover billing with Polar.sh"
    ],
    "links": [
      {
        "url": "https://labtoai.com",
        "name": "Live Website"
      }
    ],
    "screenshots": [],
    "thumbnail": {
      "url": "https://res.cloudinary.com/ddolcsrkj/image/upload/v1796925697/projects/images/bsyahtwuntgsv5gfku3v.jpg",
      "publicId": "projects/images/bsyahtwuntgsv5gfku3v",
      "mediaType": "image"
    },
    "video": null,
    "files": [],
    "order": 1,
    "createdAt": "2026-12-10T18:01:39.287Z",
    "updatedAt": "2026-12-10T18:43:58.895Z"
  },
  {
    "id": 2,
    "_id": "cmx1t1eqh0000s4mq6y11417d",
    "title": "WhyBase",
    "slug": "whybase",
    "short_description": "100% local MCP knowledge server and AST + Git dependency graph giving AI coding tools memory of why code exists and what breaks on edit.",
    "description": "WhyBase is an open-source (MIT) CLI, Model Context Protocol (MCP) server, and local web dashboard published on npm that solves context loss across AI coding assistants including Cursor, Claude Code, VS Code Copilot, Windsurf, Continue, and Antigravity.\r\n\r\nWhile traditional @codebase vector indexing only embeds current file contents, WhyBase combines static AST parsing with Git commit history to explain why defensive code exists, calculate downstream blast radius before refactoring, surface time-weighted bug hotspots, and enforce Git-tracked architectural guardrails (.ai-context/) 100% locally with zero cloud APIs.",
    "techStack": [
      "TypeScript",
      "Node.js",
      "Model Context Protocol (MCP)",
      "TypeScript Compiler API",
      "Git CLI",
      "Zod",
      "YAML",
      "Commander",
      "HTML5",
      "SVG",
      "Server-Sent Events (SSE)"
    ],
    "features": [
      "Zero-config MCP stdio server exposing 6 tools and 3 resources",
      "Symbol-level and file blast-radius traversal using TypeScript Compiler API",
      "Polyglot dependency resolution for Python, Go, PHP, Rust, and Java",
      "Multi-repo auto-discovery with git rename tracking and co-change coupling",
      "Time-weighted fragile hotspot radar with optional local Ollama summaries",
      "Interactive Dependency Graph UI with live SSE file-watcher updates",
      "Click-to-Open files directly inside running IDE windows (VS Code, Cursor, Antigravity)",
      "Git-tracked .ai-context/ ADRs and marker-safe rules sync across editors",
      "PR blast-radius check and threshold quality gates for GitHub Actions CI"
    ],
    "challenges": [
      "Resolving tsconfig.json path aliases, workspace packages, and relative imports accurately across multi-repo workspaces",
      "Keeping AST re-indexing fast on 1,500+ file repositories using incremental mtimeMs caching",
      "Hardening the localhost web dashboard against CSRF and DNS rebinding attacks",
      "Preventing prompt-injected MCP decisions from propagating into editor rule files without human review",
      "Detecting active IDE project windows reliably across Windows process titles and globalStorage state"
    ],
    "learnings": [
      "Designing zero-dependency MCP servers over stdio with @modelcontextprotocol/sdk",
      "Building deterministic force-directed SVG graphs and Bezier flow visualizations without heavy frontend frameworks",
      "Implementing strict Host/Origin validation, CSRF tokens, and safe process execution in local developer tools",
      "Structuring npm CLI packaging, dry-run safety previews, and automated CI quality gates"
    ],
    "links": [
      {
        "url": "https://whybase.moshiur.pro",
        "name": "Live Demo"
      },
      {
        "url": "https://github.com/moshiurrahmandeap11/whybase",
        "name": "GitHub"
      }
    ],
    "screenshots": [],
    "thumbnail": {
      "url": "https://res.cloudinary.com/ddolcsrkj/image/upload/v1795954652/projects/images/gqfgp32l7nvevuclmnhw.png",
      "publicId": "projects/images/gqfgp32l7nvevuclmnhw",
      "mediaType": "image"
    },
    "video": {
      "url": "https://res.cloudinary.com/ddolcsrkj/video/upload/v1795954657/projects/videos/qlhbdn2ssjs6kgeccw2j.mp4",
      "publicId": "projects/videos/qlhbdn2ssjs6kgeccw2j",
      "mediaType": "video"
    },
    "files": [
      {
        "url": "https://res.cloudinary.com/ddolcsrkj/raw/upload/v1795954655/projects/files/1795954658120-whybase-README.md",
        "name": "whybase-README.md",
        "size": 10945,
        "mimeType": "text/markdown",
        "publicId": "projects/files/1795954658120-whybase-README.md"
      }
    ],
    "order": 2,
    "createdAt": "2026-11-29T12:17:47.994Z",
    "updatedAt": "2026-12-10T18:43:59.698Z"
  },
  {
    "id": 3,
    "_id": "cmxhuhzxv000008i9a8y2voc6",
    "title": "REGAR Switzerland",
    "slug": "regar-switzerland",
    "short_description": "Swiss luxury promotional e-commerce & automated monthly prize-draw platform built on Shopify with live draw countdowns, ticket tracking, and CHF checkout.",
    "description": "REGAR Switzerland (regar.ch) is a live Swiss promotional e-commerce storefront combining curated everyday essential products—such as Whiterax teeth whitening strips—with automated entry tickets into high-value monthly luxury prize draws (Rolex Submariner Date, iPhone 18 Pro Max, and iPhone 18 Pro).\r\n\r\nBuilt for the Swiss French-speaking market (CHF currency), the platform features a dark-navy and champagne-gold luxury visual system, live draw countdown timers, automated order-to-ticket generation, verified winner showcases, multi-brand reward strips, and seamless Shopify checkout with free Swiss express delivery.",
    "techStack": [
      "Shopify",
      "Liquid",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Responsive UI"
    ],
    "features": [
      "Automated order-to-ticket entry system linking purchases to monthly luxury draws",
      "Live countdown timer and real-time draw status banner (Tirage en Direct)",
      "Dedicated ticket verification & order tracking portal (Billets)",
      "Luxury prize showcase featuring Rolex Submariner Date and iPhone 18 Pro tiers",
      "Verified winners carousel with historical draw records",
      "French-localized Swiss storefront with CHF pricing and free Swiss shipping",
      "Newsletter capture and mobile-first responsive shopping cart & checkout"
    ],
    "challenges": [
      "Designing a high-trust Swiss luxury aesthetic that balances promotional urgency with brand credibility",
      "Integrating automated ticket allocation and transparent draw rules directly into the Shopify purchase flow",
      "Optimizing hero watch photography, marquees, and countdown widgets for fast mobile load times"
    ],
    "learnings": [
      "Structuring conversion-focused e-commerce funnels for localized European (CHF/FR) markets",
      "Combining dark luxury editorial typography with clean white product & trust-proof sections",
      "Building reusable Shopify sections for live countdowns, brand marquees, and winner testimonials"
    ],
    "links": [
      {
        "url": "https://regar.ch",
        "name": "Live Website"
      }
    ],
    "screenshots": [],
    "thumbnail": {
      "url": "https://res.cloudinary.com/ddolcsrkj/image/upload/v1796924578/projects/images/sopowhiuypvu9mb6lwro.jpg",
      "publicId": "projects/images/sopowhiuypvu9mb6lwro",
      "mediaType": "image"
    },
    "video": null,
    "files": [],
    "order": 3,
    "createdAt": "2026-12-10T17:43:00.404Z",
    "updatedAt": "2026-12-10T18:42:03.411Z"
  },
  {
    "id": 4,
    "_id": "cmxhvmojf000007i3tess12vp",
    "title": "Fifth Sense Perfumes",
    "slug": "fifth-sense-perfumes",
    "short_description": "Full-stack luxury fragrance e-commerce storefront featuring olfactory pyramid discovery, slide-over Fragrance Bag, Stripe & COD express checkout, customer portal, and AI shopping copilot.",
    "description": "Fifth Sense Perfumes (perfume.labtoai.com) is a full-stack luxury fragrance and niche perfumery e-commerce platform built with a minimalist editorial aesthetic (black, crisp white, warm cream #faf8f5, and champagne-gold accents).\r\n\r\nThe platform delivers a complete end-to-end shopping experience: multi-facet catalog filtering (gender, collection, flacon volume, concentration, and olfactory note search), product detail pages with interactive flacon volume selection and Top/Heart/Base olfactory pyramids, a slide-over Fragrance Bag drawer, cascading Bangladesh Division/District/Thana shipping calculation, Stripe card & Cash-on-Delivery express checkout, a customer dashboard with order & address management, and an embedded Labto AI shopping assistant.",
    "techStack": [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "Tailwind CSS",
      "Labto AI Widget"
    ],
    "features": [
      "Luxury editorial storefront with multi-facet filtering (gender, collection, volume, concentration & note search)",
      "Product detail pages with flacon edition/volume selector and Top, Heart & Base olfactory pyramid",
      "Slide-over Fragrance Bag drawer with live quantity updates and subtotal/shipping calculation",
      "Express Checkout with cascading Division/District/Thana shipping zone pricing",
      "Dual payment support: Stripe Card Payment & Cash on Delivery",
      "Authenticated Customer Portal with order history, saved addresses & account settings",
      "Embedded AI shopping assistant recommending fragrances from the live catalog"
    ],
    "challenges": [
      "Structuring cascading regional shipping zone calculations cleanly inside Express Checkout",
      "Synchronizing persistent cart state between slide-over drawer, full cart page, and checkout summary",
      "Integrating an AI storefront copilot alongside a minimalist luxury UI without visual clutter"
    ],
    "learnings": [
      "Designing high-contrast editorial luxury e-commerce flows with clear variant selection and fast checkout",
      "Building multi-step customer portals with saved shipping addresses and order tracking",
      "Connecting Stripe and regional Cash-on-Delivery workflows in a unified Next.js checkout"
    ],
    "links": [
      {
        "url": "https://perfume.labtoai.com",
        "name": "Live Website"
      }
    ],
    "screenshots": [],
    "thumbnail": {
      "url": "https://res.cloudinary.com/ddolcsrkj/image/upload/v1796926477/projects/images/zwtlse8b42kj20bfxi35.jpg",
      "publicId": "projects/images/zwtlse8b42kj20bfxi35",
      "mediaType": "image"
    },
    "video": null,
    "files": [],
    "order": 4,
    "createdAt": "2026-12-10T18:14:38.523Z",
    "updatedAt": "2026-12-10T18:42:04.212Z"
  },
  {
    "id": 5,
    "_id": "cmxhwhiy3000008jk3o8oouug",
    "title": "8AM NEWS",
    "slug": "8am-news",
    "short_description": "Full-stack bilingual (EN/RU) digital newspaper & student journalism platform featuring breaking news tickers, category feeds, archive filtering, author portfolios, and reader interactions.",
    "description": "8AM NEWS (news.moshiur.pro) is a full-stack multilingual (English/Russian) digital news & student journalism publication platform designed with a classic serif newspaper identity paired with acid-lime editorial highlights and full dark-mode support.\r\n\r\nThe platform features a real-time breaking news bar, an asymmetric multi-column lead grid, Editor's Picks & Most Read (Last 7 Days) rankings, category feeds (Sports, World, Science, Technology, Culture), keyword/date-range archive search, full article pages with reading-time estimates, reactions, bookmarks, nested comments, verified contributor author portfolios, and editorial policy routes.",
    "techStack": [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Cloudinary",
      "Tailwind CSS",
      "Server-Sent Events (SSE)",
      "i18n (EN/RU)"
    ],
    "features": [
      "Bilingual English & Russian (/en and /ru) newsroom with persistent locale routing",
      "Live Breaking News ticker, Editor's Picks, and 7-day Most Read rankings",
      "Category feeds (Sports, World, Science, Technology, Culture) & keyword/date-range search archive",
      "Full article reader with reading time, source references, reactions, bookmarks & comments",
      "Verified Contributor profiles & Author Portfolio pages listing published stories",
      "Authenticated reader accounts (login, registration, password reset) & dark/light themes"
    ],
    "challenges": [
      "Designing an authentic broadsheet-inspired 3-column grid that adapts cleanly to mobile screens",
      "Managing bilingual localized article slugs, categories, and live event streams across EN/RU routes",
      "Building fast search & date-range archive filtering backed by a dedicated REST API"
    ],
    "learnings": [
      "Structuring scalable multi-locale Next.js App Router newsrooms with SSR/ISR optimization",
      "Implementing real-time breaking news event streams alongside reader engagement (bookmarks, reactions, comments)",
      "Pairing classic serif publication typography with modern high-contrast dark mode"
    ],
    "links": [
      {
        "url": "https://news.moshiur.pro/en",
        "name": "Live Website"
      }
    ],
    "screenshots": [],
    "thumbnail": {
      "url": "https://res.cloudinary.com/ddolcsrkj/image/upload/v1796927915/projects/images/i43u9kfhfq88o3mpmhao.jpg",
      "publicId": "projects/images/i43u9kfhfq88o3mpmhao",
      "mediaType": "image"
    },
    "video": null,
    "files": [],
    "order": 5,
    "createdAt": "2026-12-10T18:38:37.611Z",
    "updatedAt": "2026-12-10T18:42:05.035Z"
  },
  {
    "id": 6,
    "_id": "cmxhw3ptt000207i3sa2tgao4",
    "title": "Arnob — Sports Journal",
    "slug": "arnob-sports-journal",
    "short_description": "Bilingual (English/Russian) sports journalism, tactical match analysis, field photography, and sideline video dispatch platform with custom media modals and dark mode.",
    "description": "Arnob — Sports Journal (arnob.moshiur.pro) is a full-stack bilingual (EN/RU) editorial sports journalism platform built for a sports correspondent and photojournalist covering Football, Tennis, Basketball, and Athletics.\r\n\r\nFeaturing an editorial minimalist design with light/dark mode, Lenis smooth scrolling, and a rotating 4-panel sports bento hero, the platform delivers dynamic Field Dispatches filterable by format and sport, full article detail pages with reader comments, photo galleries with interactive lightboxes, sideline video modals powered by Cloudinary, user authentication, newsletter subscriptions, and dynamic site settings.",
    "techStack": [
      "Next.js",
      "TypeScript",
      "React",
      "Node.js",
      "PostgreSQL",
      "Prisma",
      "Cloudinary",
      "Lenis",
      "Tailwind CSS",
      "i18n (EN/RU)"
    ],
    "features": [
      "Full bilingual (English & Russian) localized routing (/en and /ru) across all pages",
      "4-panel auto-rotating sports bento hero grid and filterable Field Dispatches",
      "Dedicated Articles, Photos (with lightbox modal), and Videos (with custom player modal) sections",
      "Sport-based filtering across Football, Tennis, Basketball, and Athletics",
      "Authenticated reader comments, login/registration, and newsletter subscriptions",
      "Light & dark editorial themes with Lenis smooth scrolling and dynamic CMS settings"
    ],
    "challenges": [
      "Building seamless EN/RU localized routing while keeping dynamic CMS content and URL slugs synchronized",
      "Optimizing high-resolution sports photography and Cloudinary sideline video streams for fast modal playback",
      "Designing a clean editorial reading experience that works equally well in crisp white light mode and obsidian dark mode"
    ],
    "learnings": [
      "Structuring scalable bilingual Next.js App Router layouts with locale-aware navigation",
      "Building accessible photo lightbox and custom video player modals with integrated comment threads",
      "Connecting dynamic site settings APIs with clean fallback rendering"
    ],
    "links": [
      {
        "url": "https://arnob.moshiur.pro/en",
        "name": "Live Website"
      }
    ],
    "screenshots": [],
    "thumbnail": {
      "url": "https://res.cloudinary.com/ddolcsrkj/image/upload/v1796927271/projects/images/ubqv4chd8gcnsocpbfbu.jpg",
      "publicId": "projects/images/ubqv4chd8gcnsocpbfbu",
      "mediaType": "image"
    },
    "video": null,
    "files": [],
    "order": 6,
    "createdAt": "2026-12-10T18:27:53.345Z",
    "updatedAt": "2026-12-10T18:42:05.853Z"
  },
  {
    "id": 7,
    "_id": "cmxhuvagi000007jnlyiddyh5",
    "title": "Labtobit Studio",
    "slug": "labtobit-studio",
    "short_description": "3D animated digital product agency landing page featuring interactive geometric sculptures, scroll-pinned showreel transitions, and a radial client network.",
    "description": "Labtobit Studio is a high-contrast, 3D-animated agency landing page built for a custom web development, SaaS, ERP, and AI product studio.\r\n\r\nDesigned with alternating deep obsidian (#0b0b0b) and crisp off-white (#f3f5f8) surfaces accented by electric cyan-to-royal-blue gradients, the experience combines floating 3D geometric sculptures, momentum scrolling, scroll-pinned expanding video showreels, animated SVG ribbons, interactive case study filters, and an interactive hub-and-spoke client testimonial network.",
    "techStack": [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "GSAP",
      "Framer Motion",
      "Tailwind CSS"
    ],
    "features": [
      "Interactive 3D hero scene with floating glossy geometric cross sculptures",
      "Scroll-pinned expanding showreel video frame with ambient sound toggle",
      "Animated curved cyan-blue ribbon backing the Featured Work showcase",
      "Labto AI product spotlight with Storefront & pgvector capability highlights",
      "Interactive Case Studies section with category filter pills",
      "Hub-and-spoke Client Network radial diagram with clickable testimonial nodes",
      "High-contrast solid & outlined display typography with smooth momentum scrolling"
    ],
    "challenges": [
      "Keeping 3D scenes, scroll-pinned GSAP timelines, and animated SVG paths smooth at 60fps across desktop and mobile",
      "Balancing bold agency motion choreography with clean readability across alternating dark and light sections",
      "Building a responsive radial hub-and-spoke testimonial network that adapts cleanly to smaller viewports"
    ],
    "learnings": [
      "Synchronizing Three.js 3D hero elements with GSAP ScrollTrigger timelines and momentum scroll",
      "Structuring reusable, high-contrast agency landing page sections with strong visual hierarchy",
      "Designing interactive SVG network visualizations for social proof and client testimonials"
    ],
    "links": [
      {
        "url": "https://labtobit.moshiur.pro",
        "name": "Live Website"
      }
    ],
    "screenshots": [],
    "thumbnail": {
      "url": "https://res.cloudinary.com/ddolcsrkj/image/upload/v1796925198/projects/images/dgo8dfvdyksh5guopist.jpg",
      "publicId": "projects/images/dgo8dfvdyksh5guopist",
      "mediaType": "image"
    },
    "video": null,
    "files": [],
    "order": 7,
    "createdAt": "2026-12-10T17:53:20.562Z",
    "updatedAt": "2026-12-10T18:42:06.647Z"
  },
  {
    "id": 8,
    "_id": "cmxhvski0000107i3zjfevno0",
    "title": "Just One",
    "slug": "just-one",
    "short_description": "One-command local AI & codebase RAG automator that installs Ollama, profiles RAM/GPU VRAM within a 65% budget, pulls coding models, and configures Continue for VS Code & Cursor.",
    "description": "Just One (v2.5) is an open-source (MIT) one-command local AI & codebase RAG setup tool for Windows, macOS, and Linux. Running a single PowerShell or bash command installs Ollama, inspects system RAM and discrete/unified GPU VRAM, filters coding, autocomplete, and embedding models within a safe 65% memory budget, and automatically writes ~/.continue/config.yaml across VS Code, Cursor, VS Code Insiders, and VSCodium.\r\n\r\nThe companion web interface at one.moshiur.pro includes an OS-aware one-line installer, an interactive 8-step simulated CLI preview, and a dynamic Hardware Compatibility Calculator across 20 RAM × GPU configurations.",
    "techStack": [
      "Shell / Bash",
      "PowerShell",
      "Ollama",
      "Continue.dev",
      "YAML",
      "HTML5",
      "Tailwind CSS",
      "JavaScript"
    ],
    "features": [
      "One-command cross-platform installer for Windows (irm | iex), macOS, and Linux (curl | bash)",
      "Automatic system RAM and GPU VRAM profiling with a 65% peak memory budget",
      "Smart model selection for Chat/Edit (qwen2.5-coder, deepseek-r1), Tab autocomplete, and @codebase embeddings (nomic-embed-text)",
      "Automated Continue (~/.continue/config.yaml) configuration with backups across VS Code, Cursor & VSCodium",
      "Interactive Hardware Compatibility Calculator and animated 8-step CLI preview on one.moshiur.pro",
      "GPU optimization flags including OLLAMA_FLASH_ATTENTION=1 and 24-hour model keep-alive"
    ],
    "challenges": [
      "Accurately detecting discrete NVIDIA VRAM vs Apple Silicon unified memory vs CPU-only systems across OSes",
      "Preventing out-of-memory crashes by enforcing a strict 65% single-model load budget",
      "Safely backing up and updating existing ~/.continue/config.yaml configurations without breaking user settings"
    ],
    "learnings": [
      "Designing idempotent cross-platform bootstrap scripts in PowerShell and POSIX bash",
      "Optimizing local LLM inference ergonomics for everyday IDE autocomplete and @codebase RAG workflows",
      "Building interactive hardware-budget calculators to set clear developer expectations before installation"
    ],
    "links": [
      {
        "url": "https://one.moshiur.pro",
        "name": "Live Website"
      },
      {
        "url": "https://github.com/moshiurrahmandeap11/Just-one",
        "name": "GitHub"
      }
    ],
    "screenshots": [],
    "thumbnail": {
      "url": "https://res.cloudinary.com/ddolcsrkj/image/upload/v1796926751/projects/images/ui9fxrcdagelqkmhrrwi.jpg",
      "publicId": "projects/images/ui9fxrcdagelqkmhrrwi",
      "mediaType": "image"
    },
    "video": null,
    "files": [],
    "order": 8,
    "createdAt": "2026-12-10T18:19:13.224Z",
    "updatedAt": "2026-12-10T18:42:07.489Z"
  }
];
