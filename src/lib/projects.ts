import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAdminAuthHeaders } from "./admin-context";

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
  seoTitle?: string | null;
  seoKeywords?: string[];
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

const projectFetchInit: RequestInit =
  process.env.NODE_ENV === "development"
    ? { cache: "no-store" }
    : { next: { revalidate: 60 } };

export async function fetchProjects(): Promise<ProjectsResponse> {
  const res = await fetch(`${API_BASE}/projects`, projectFetchInit);
  if (!res.ok) throw new Error("Failed to fetch projects");
  return res.json();
}

export async function fetchProjectBySlug(slug: string): Promise<ProjectResponse> {
  const res = await fetch(`${API_BASE}/projects/${slug}`, projectFetchInit);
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
        headers: getAdminAuthHeaders(),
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
        headers: getAdminAuthHeaders(),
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
        headers: getAdminAuthHeaders(),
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
    "seoTitle": "Labto AI: Embeddable AI Sales Agent for E-Commerce",
    "seoKeywords": [
      "ai shopping assistant for ecommerce",
      "ai sales agent for online store",
      "embeddable ai chatbot for website",
      "custom ai chatbot for website",
      "ai website copilot",
      "ecommerce ai chatbot",
      "ai product recommendation chatbot",
      "ai customer support bot for ecommerce",
      "conversational commerce ai agent",
      "ai chatbot for small business website",
      "24/7 ai sales assistant",
      "no code ai chatbot for website",
      "best ai chatbot for shopify",
      "shopify ai shopping assistant",
      "shopify ai sales agent",
      "ai chatbot for woocommerce",
      "woocommerce ai product recommendation bot",
      "ai chatbot for webflow",
      "ai chatbot for nextjs ecommerce",
      "bigcommerce ai chatbot",
      "1 line script ai widget for website",
      "add ai chatbot to website with javascript",
      "ai chatbot that adds items to cart",
      "add to cart inside ai chat",
      "increase ecommerce conversion rate with ai",
      "reduce cart abandonment ai chatbot",
      "ai guided shopping assistant",
      "natural language product search ecommerce",
      "semantic product search for online store",
      "ai storefront assistant",
      "turn website visitors into buyers ai",
      "automated product finder chatbot",
      "ai chatbot trained on my website",
      "ai bot trained on product catalog",
      "rag chatbot for ecommerce",
      "pgvector ecommerce product search",
      "ai chatbot without hallucinations",
      "website crawler ai knowledge base",
      "ai chatbot for return and shipping policy",
      "build custom rag chatbot with nextjs",
      "multi tenant ai chatbot saas",
      "autonomous ecommerce support agent",
      "white label ai chatbot for agencies",
      "affordable ai chatbot for ecommerce",
      "cheap shopify ai chatbot alternative",
      "tidio ai alternative",
      "intercom fin alternative for ecommerce",
      "gorgias ai alternative for small stores",
      "customizable brand ai chat widget",
      "embeddable ai agent software"
    ],
    "short_description": "Autonomous, embeddable AI sales agent & website copilot for Shopify, WooCommerce, Webflow & Next.js featuring pgvector RAG search and 1-click cart injection.",
    "description": "## What Is Labto AI?\r\n\r\n**Labto AI** is an autonomous, embeddable **AI sales agent** and **AI website copilot** engineered for modern e-commerce storefronts and small business websites. Built to turn website visitors into buyers 24/7, it replaces static support widgets with conversational commerce that understands natural buyer intent, answers store policy questions without hallucinations, and triggers direct add-to-cart actions right inside the chat.\r\n\r\nInstead of forcing merchants through complex engineering cycles, store owners can add this custom AI chatbot to any website with a **1-line JavaScript widget**. Whether you run a boutique storefront or a multi-tenant AI SaaS deployment, Labto AI acts as a 24/7 AI sales assistant built to increase e-commerce conversion rates and reduce cart abandonment.\r\n\r\n## No-Code Storefront Integration & Platform Support\r\n\r\nLabto AI integrates into your existing storefront in under two minutes with zero complex backend setup. It supports both no-code store builders and custom React/Next.js stacks:\r\n\r\n| Platform / Stack | Integration Method | Core AI Sales Agent Capabilities |\r\n| :--- | :--- | :--- |\r\n| **Shopify** | 1-line script AI widget | Shopify AI sales agent, catalog sync & cart bridge |\r\n| **WooCommerce** | JavaScript embed tag | WooCommerce AI product recommendation bot & policy RAG |\r\n| **Webflow** | Custom header snippet | Customizable brand AI chat widget & guided discovery |\r\n| **BigCommerce** | Storefront script injection | Natural language product search & instant checkout links |\r\n| **Next.js / Custom JS** | Async embed + CustomEvent API | Custom RAG chatbot built with Next.js & pgvector search |\r\n\r\n## Zero-Hallucination pgvector RAG & Automated Policy Crawler\r\n\r\nGeneric chatbots frequently invent discounts, stock counts, or wrong pricing. Labto AI solves this with strict **pgvector semantic product search** grounded directly in your uploaded catalog and synced store data—delivering an AI chatbot without hallucinations.\r\n\r\nIts automated 4-tier **website crawler AI knowledge base** continuously indexes product catalogs, shipping rules, warranty terms, and FAQ pages. That means your **AI bot trained on your website and product catalog** handles return and shipping policy inquiries alongside live product recommendations in sub-1.2 second streaming responses.\r\n\r\n## 1-Click Cart Bridge: Add Items to Cart Inside AI Chat\r\n\r\nMost e-commerce AI chatbots stop at text replies. Labto AI acts as an **automated product finder chatbot** and **AI storefront assistant** that lets shoppers **add items to cart directly inside the AI chat**.\r\n\r\nWhen a buyer asks for a specific size, budget, or style using natural language product search, the agent surfaces verified catalog matches and dispatches a secure `CustomEvent` Cart Bridge directly to the host storefront—keeping merchant API keys private while converting guided conversations into instant orders.\r\n\r\n## Labto AI vs Legacy Chatbots (Feature & Cost Comparison)\r\n\r\nBuilt as an **affordable AI chatbot for ecommerce** powered by Polar.sh usage billing and 100% unused credit rollover, Labto AI gives growing merchants and agencies a flexible alternative to expensive legacy helpdesks:\r\n\r\n| Capability | Labto AI | Tidio AI / Lyro | Intercom Fin | Gorgias |\r\n| :--- | :--- | :--- | :--- | :--- |\r\n| **Setup Method** | 1-line JS script (< 2 mins) | App / widget install | Heavy SDK & seat setup | Helpdesk ticket setup |\r\n| **pgvector Semantic Product Search** | Built-in native RAG | Limited FAQ matching | General support focus | Rule/ticket workflows |\r\n| **1-Click Add to Cart Inside Chat** | Native Cart Bridge | Add-on / custom flows | Not cart-native | Support-focused |\r\n| **Zero-Hallucination Catalog Grounding** | Strict pgvector grounding | Scripted + AI hybrid | Help-center focused | Macro + ticket AI |\r\n| **100% White-Label Brand Widget** | Included in Pro tier | Higher enterprise tiers | Enterprise / add-on | Branded helpdesk |\r\n| **Pricing Entry** | Free & $2–$5/mo rollover | Starts ~$29+/mo | High per-resolution fee | Ticket-volume tiers |\r\n\r\n## Key Use Cases & Who It Is Built For\r\n\r\n- **Growing Online Stores:** An affordable Shopify AI chatbot alternative, Tidio AI alternative, Intercom Fin alternative, and Gorgias AI alternative tailored for small and mid-sized e-commerce teams.\r\n- **Digital Agencies & SaaS Teams:** A **white-label AI chatbot for agencies** and multi-tenant AI chatbot SaaS with custom domain whitelisting, scoped API keys, and customizable brand chat widgets.\r\n- **Full-Stack Next.js Builders:** A production reference for teams looking to add an embeddable AI agent with semantic product search, automated policy crawling, and decoupled storefront cart orchestration.\r\n\r\n## Frequently Asked Questions (FAQ)\r\n\r\n**How do I add an AI chatbot to my website with JavaScript?**\r\nPaste the 1-line embed script into your site header for Shopify, WooCommerce, Webflow, BigCommerce, or custom Next.js storefronts—no complex backend setup required.\r\n\r\n**Can this AI chatbot add items to cart inside the chat?**\r\nYes. Through the decoupled CustomEvent Cart Bridge, shoppers can trigger 1-click add-to-cart directly from product recommendations inside the conversation to reduce cart abandonment.\r\n\r\n**How does Labto AI avoid wrong prices or hallucinations?**\r\nLabto AI is trained on your website and product catalog using pgvector semantic search, grounding every answer strictly in live store inventory, pricing, and return & shipping policies.\r\n\r\n**Is Labto AI a good Intercom Fin, Gorgias, or Tidio AI alternative?**\r\nYes—built as an affordable, white-label AI sales agent and multi-tenant SaaS with transparent monthly and one-time credit rollover plans starting at $0–$5/month.",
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
      "1-line JavaScript AI sales agent for Shopify, WooCommerce, Webflow, BigCommerce & Next.js",
      "pgvector semantic product search & automated product finder chatbot without hallucinations",
      "1-Click Cart Bridge to add items to cart inside AI chat and reduce cart abandonment",
      "Automated 4-tier website crawler trained on product catalog, FAQs & return/shipping policies",
      "Customizable brand AI chat widget & 100% white-label option for agencies and multi-tenant SaaS",
      "24/7 autonomous e-commerce support agent & conversational commerce guided sales assistant",
      "Affordable Polar.sh billing with 100% credit rollover as a modern Tidio, Intercom Fin & Gorgias alternative"
    ],
    "challenges": [
      "Eliminating pricing and inventory hallucinations by enforcing strict pgvector RAG grounding against synced merchant catalogs",
      "Engineering a decoupled CustomEvent Cart Bridge so the embeddable AI agent triggers native Add-to-Cart actions safely across Shopify, WooCommerce, and custom Next.js stores",
      "Isolating embeddable widget styles and runtime state so merchant stores keep fast Core Web Vitals and clean UI alignment",
      "Designing multi-tenant domain whitelisting, API key scoping, and real-time streaming latency under 1.2 seconds"
    ],
    "learnings": [
      "Building high-converting conversational commerce flows that turn storefront visitors into buyers through guided shopping",
      "Architecting scalable multi-tenant pgvector knowledge ingestion pipelines with Next.js, TypeScript, and PostgreSQL",
      "Positioning an affordable, developer- and merchant-friendly AI SaaS product with hybrid usage-based billing"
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
    "updatedAt": "2026-12-10T19:30:07.745Z"
  },
  {
    "id": 2,
    "_id": "cmx1t1eqh0000s4mq6y11417d",
    "title": "WhyBase",
    "slug": "whybase",
    "seoTitle": "WhyBase: Local MCP Server & AST Dependency Graph for AI Coding",
    "seoKeywords": [
      "mcp server for codebase",
      "local mcp server for coding",
      "model context protocol tools",
      "give ai coding tools memory",
      "persistent memory for ai coding assistants",
      "solve ai context loss in large codebases",
      "mcp server typescript ast",
      "local mcp knowledge server",
      "open source mcp server for developers",
      "zero config mcp stdio server",
      "improve cursor ai codebase context",
      "claude code mcp server for architecture",
      "vs code copilot codebase memory",
      "windsurf ide mcp integration",
      "ai coding rules sync across editors",
      "alternative to codebase vector embeddings",
      "why vector search fails for code refactoring",
      "prevent ai from breaking legacy code",
      "keep ai coding assistant from hallucinating code changes",
      "mcp server for cursor and claude code",
      "codebase dependency graph generator",
      "calculate refactoring blast radius",
      "what breaks if i edit this file",
      "symbol level impact analysis tool",
      "typescript compiler api dependency graph",
      "visualize codebase dependencies locally",
      "interactive svg dependency graph",
      "polyglot codebase dependency analyzer",
      "multi repo dependency graph tool",
      "tsconfig path alias dependency resolver",
      "why does this code exist git history",
      "git blame context for ai assistants",
      "find code bug hotspots using git history",
      "git co change coupling analysis",
      "architecture decision records adr in git",
      "ai context architecture guardrails",
      "explain defensive code before refactoring",
      "track file renames in git dependency analysis",
      "developer onboarding codebase knowledge tool",
      "code archaeology tool for legacy repos",
      "100 percent local codebase analyzer",
      "privacy first ai developer tool no cloud apis",
      "ollama codebase hotspot summary tool",
      "github actions pr blast radius check",
      "automated refactoring risk check in ci",
      "local web dashboard for codebase graph",
      "real time file watcher dependency graph",
      "safe mcp server against prompt injection",
      "static ast parsing vs rag for code",
      "npm cli tool for codebase architecture"
    ],
    "short_description": "100% local MCP knowledge server and AST + Git dependency graph giving AI coding tools memory of why code exists and what breaks on edit.",
    "description": "## Why Traditional @codebase Embeddings Fail — What Is WhyBase?\r\n\r\n**WhyBase** is an open-source (MIT) CLI, **local MCP knowledge server**, and interactive local web dashboard published on npm that solves **AI context loss in large codebases**. While vector `@codebase` search only embeds static snapshots of current file contents, it cannot explain why defensive code exists, which downstream modules depend on a symbol, or what breaks when an AI coding assistant edits a shared utility.\r\n\r\nBy combining deterministic **TypeScript Compiler API (AST) parsing** with **Git commit history** and **Git-tracked architecture decision records (`.ai-context/`)**, WhyBase gives **Cursor, Claude Code, VS Code Copilot, Windsurf, Continue, and Antigravity** persistent memory—100% locally with zero cloud APIs.\r\n\r\n## Supported Editors, Polyglot Languages & Capabilities\r\n\r\nWhyBase acts as a zero-config MCP stdio server exposing 6 diagnostic tools and 3 resources across modern AI IDEs and multi-repo polyglot workspaces:\r\n\r\n| Capability Area | Supported Stack / Editors | How WhyBase Helps |\r\n| :--- | :--- | :--- |\r\n| **AI Coding Assistants** | Cursor, Claude Code, VS Code Copilot, Windsurf, Continue, Antigravity | Persistent MCP codebase memory & marker-safe editor rules sync |\r\n| **AST & Dependency Resolution** | TypeScript, JavaScript, Python, Go, PHP, Rust, Java | Symbol-level & file blast-radius analysis with `tsconfig.json` path aliases |\r\n| **Git Archaeology & Hotspots** | Full Git CLI history & rename tracking | Explains why code exists, surfaces time-weighted bug hotspots & co-change coupling |\r\n| **Local Visual Dashboard** | Interactive SVG force-directed graph + SSE | Real-time file watcher updates, click-to-open files in active IDE windows |\r\n| **CI / PR Quality Gates** | GitHub Actions & local CLI | Automated PR blast-radius checks and refactoring risk thresholds |\r\n\r\n## Calculating Refactoring Blast Radius & Bug Hotspots\r\n\r\nBefore an AI agent or engineer modifies a file, WhyBase answers two critical questions: **why does this code exist** and **what breaks if I edit this file**. Its symbol-level impact analysis traverses imports, exports, and workspace packages across up to 1,500+ file repositories using incremental `mtimeMs` caching for sub-second re-indexing.\r\n\r\nAlongside static AST graphs, WhyBase mines Git blame history and co-change coupling to flag fragile bug hotspots—with optional **local Ollama summaries** for rapid code archaeology and developer onboarding without sending a single line of proprietary source code to external clouds.\r\n\r\n## Static AST + Git vs Vector @codebase Search (Comparison Table)\r\n\r\nUnderstanding why vector search falls short for code refactoring highlights the engineering value of deterministic AST + Git intelligence:\r\n\r\n| Comparison Metric | WhyBase (Static AST + Git) | Vector Embeddings (`@codebase` RAG) |\r\n| :--- | :--- | :--- |\r\n| **Understands \"Why\" Code Exists** | Yes — links Git commit history & `.ai-context/` ADRs | No — indexes only current text chunks |\r\n| **Exact Refactoring Blast Radius** | Deterministic symbol & file caller graph | Approximate text similarity (misses indirect callers) |\r\n| **Prevents Breaking Legacy Code** | Surfaces co-change coupling & fragile bug hotspots | Cannot detect hidden temporal coupling |\r\n| **Editor Rules & Guardrails** | Marker-safe sync across Cursor, Claude, Copilot & Windsurf | No built-in architectural enforcement |\r\n| **Privacy & Cost** | 100% local codebase analyzer, zero cloud API keys | Requires embedding API calls or hosted indexing |\r\n\r\n## Frequently Asked Questions (FAQ)\r\n\r\n**How does WhyBase prevent AI coding assistants from breaking legacy code?**\r\nBy exposing deterministic blast-radius traversal, defensive-code commit reasoning, and Git-tracked `.ai-context/` ADRs via MCP tools before edits are applied.\r\n\r\n**Is WhyBase safe against prompt injection and local network attacks?**\r\nYes. The local web dashboard enforces strict `Host` / `Origin` validation against DNS rebinding, CSRF token protection, and prevents untrusted MCP decisions from overwriting editor rule files without human review.\r\n\r\n**Can WhyBase run inside CI/CD pipelines like GitHub Actions?**\r\nYes. Teams can run automated PR blast-radius threshold checks directly in GitHub Actions to flag high-risk refactoring changes before merge.",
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
    "updatedAt": "2026-12-10T19:33:04.907Z"
  },
  {
    "id": 3,
    "_id": "cmxhuhzxv000008i9a8y2voc6",
    "title": "REGAR Switzerland",
    "slug": "regar-switzerland",
    "seoTitle": "REGAR Switzerland: Swiss Promotional Shopify & Giveaway Store",
    "seoKeywords": [
      "shopify giveaway store development",
      "promotional ecommerce website shopify",
      "shopify prize draw website developer",
      "automated ticket entry system shopify",
      "ecommerce store with monthly giveaway",
      "shopify sweepstakes storefront development",
      "order to ticket automation shopify",
      "shopify raffle and loyalty store",
      "high converting promotional storefront",
      "custom shopify giveaway integration",
      "custom shopify liquid developer",
      "hire shopify storefront developer",
      "bespoke shopify theme development",
      "shopify custom sections developer",
      "shopify ticket tracking portal",
      "shopify brand marquee and winner carousel",
      "fast custom shopify store optimization",
      "shopify mobile first luxury design",
      "shopify checkout conversion customization",
      "headless or custom liquid shopify expert",
      "swiss ecommerce website developer",
      "shopify developer switzerland chf",
      "french localized shopify storefront",
      "european luxury ecommerce development",
      "chf currency shopify store setup",
      "swiss express shipping shopify integration",
      "multilingual french ecommerce website",
      "shopify store for swiss market",
      "international shopify developer remote",
      "european brand shopify case study",
      "live countdown timer ecommerce hero",
      "verified winners testimonial carousel",
      "high trust luxury product landing page",
      "shopify social proof and urgency ux",
      "single product hero shopify store design",
      "luxury prize showcase ecommerce ui",
      "dark navy and gold luxury website design",
      "ecommerce newsletter and order tracking ux",
      "increase average order value with giveaways",
      "conversion focused product showcase page",
      "luxury ecommerce website design case study",
      "shopify developer portfolio project",
      "build promotional ecommerce store from scratch",
      "freelance shopify liquid developer for hire",
      "custom ecommerce platform developer",
      "shopify web developer for luxury brands",
      "real client shopify website example",
      "modern watch and lifestyle giveaway ui",
      "end to end shopify launch specialist",
      "hire ecommerce web developer for european brand"
    ],
    "short_description": "Swiss luxury promotional e-commerce & automated monthly prize-draw platform built on Shopify with live draw countdowns, ticket tracking, and CHF checkout.",
    "description": "## Client Brief — Swiss Promotional E-Commerce on Shopify\r\n\r\n**REGAR Switzerland (regar.ch)** is a live Swiss promotional e-commerce storefront engineered on **Shopify** for the French-speaking European market. Rather than operating like a standard catalog shop, REGAR pairs curated everyday essentials—such as Whiterax teeth whitening strips—with an **automated order-to-ticket entry system** for high-value monthly luxury prize draws including a Rolex Submariner Date, iPhone 18 Pro Max, and iPhone 18 Pro.\r\n\r\nBuilt end-to-end with bespoke **Shopify Liquid** sections, Swiss Franc (**CHF**) checkout localization, and mobile-first luxury UI architecture, the store balances promotional urgency with credible Swiss brand trust.\r\n\r\n## Storefront Architecture & Custom Shopify Modules\r\n\r\nEvery key section was custom-crafted for conversion speed, visual prestige, and transparent giveaway participation:\r\n\r\n| Storefront Module | Implementation Details | Conversion & UX Role |\r\n| :--- | :--- | :--- |\r\n| **Luxury Hero & Countdown Banner** | Dark navy & champagne-gold hero with live draw countdown timer | Establishes urgency (`Tirage en Direct`) and immediate product clarity |\r\n| **Ticket Entry & Billets Portal** | Automated order-to-ticket linkage + dedicated tracking view | Lets buyers verify active monthly giveaway tickets effortlessly |\r\n| **Single-Product Showcase** | Focused product card with instant CHF pricing & free Swiss express shipping | Removes catalog clutter and increases average order value |\r\n| **3-Tier Luxury Prize Grid** | Dedicated showcase cards for 1st, 2nd & 3rd tier monthly rewards | Reinforces high-value incentive clarity across desktop & mobile |\r\n| **Verified Winners Carousel** | Historical winner profiles, dates & prize badges | Builds social proof and sweepstakes transparency for new buyers |\r\n\r\n## Swiss Market Localization & Conversion UX\r\n\r\nDesigned specifically for **Switzerland (CHF currency, French UI copy)**, the storefront guides visitors through a clear three-step conversion funnel (*Acheter → Obtenir des tickets → 3 Gagnants au Tirage*). High-contrast dark navy headers transition smoothly into bright off-white product bands, luxury serif/sans typography, brand partner marquees, and fast Shopify checkout with zero friction.\r\n\r\n## Promotional Storefront vs Standard Shopify Store (Comparison Table)\r\n\r\n| Feature Dimension | REGAR Promotional Storefront | Standard E-Commerce Theme |\r\n| :--- | :--- | :--- |\r\n| **Purchase Motivation** | Everyday product utility + automated luxury prize-draw entry | Product-only transactional purchase |\r\n| **Urgency & Social Proof** | Live countdown hero, 10,000+ participants badge & verified winners | Generic review stars |\r\n| **Order Transparency** | Dedicated `Billets` ticket tracking portal integrated with orders | Standard order confirmation email only |\r\n| **Visual Identity** | Custom navy & champagne-gold Swiss luxury aesthetic | Generic stock template styling |\r\n| **Regional Localization** | Full French copy, CHF pricing & free Swiss express delivery | Default English/USD template assumptions |\r\n\r\n## Frequently Asked Questions (FAQ)\r\n\r\n**How does the automated giveaway ticket system work on Shopify?**\r\nEvery qualifying product purchase automatically generates an entry ticket linked to the customer's order, which can be tracked anytime via the store's dedicated `Billets` portal.\r\n\r\n**Why choose bespoke Shopify Liquid sections instead of heavy third-party page builders?**\r\nCustom Shopify Liquid sections deliver faster mobile load times, tighter brand consistency across dark/light luxury palettes, and cleaner checkout conversions without bloated external scripts.",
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
    "updatedAt": "2026-12-10T19:35:55.501Z"
  },
  {
    "id": 4,
    "_id": "cmxhvmojf000007i3tess12vp",
    "title": "Fifth Sense Perfumes",
    "slug": "fifth-sense-perfumes",
    "seoTitle": "Fifth Sense: Next.js Luxury Perfume E-Commerce & Stripe Store",
    "seoKeywords": [
      "luxury ecommerce website developer",
      "perfume ecommerce website development",
      "custom fragrance storefront design",
      "niche perfumery website development",
      "minimalist luxury ecommerce ui ux",
      "bespoke online store developer",
      "high end fashion and beauty ecommerce",
      "editorial ecommerce storefront nextjs",
      "direct to consumer luxury website",
      "custom brand online shop developer",
      "nextjs ecommerce store development",
      "full stack typescript ecommerce project",
      "nextjs prisma postgresql ecommerce",
      "custom react ecommerce web application",
      "headless commerce frontend nextjs",
      "fast seo friendly ecommerce website",
      "scalable postgresql product catalog",
      "nextjs app router ecommerce architecture",
      "tailwind css luxury store design",
      "custom ecommerce platform vs shopify",
      "stripe checkout integration nextjs",
      "cash on delivery ecommerce integration",
      "dual stripe and cod checkout system",
      "slide over cart drawer nextjs",
      "express checkout ecommerce ux",
      "cascading city area shipping calculator",
      "zone based delivery fee ecommerce",
      "ecommerce promo code and discount engine",
      "variant selection flacon volume cart ux",
      "persistent shopping bag state nextjs",
      "multi facet product filtering ecommerce",
      "fragrance note search ecommerce",
      "olfactory pyramid product detail page",
      "filter products by price volume concentration",
      "luxury product detail page ux",
      "ecommerce catalog search and sorting",
      "high converting luxury product page",
      "warm cream and black editorial ui",
      "mobile responsive luxury checkout design",
      "custom image gallery and badge ecommerce",
      "ecommerce customer dashboard portal",
      "saved shipping addresses ecommerce account",
      "order history and tracking customer portal",
      "ai shopping assistant integration ecommerce",
      "ecommerce store with embedded ai copilot",
      "hire full stack ecommerce developer",
      "freelance nextjs ecommerce developer",
      "bangladesh ecommerce web developer",
      "build custom online store with admin panel",
      "end to end full stack ecommerce case study"
    ],
    "short_description": "Full-stack luxury fragrance e-commerce storefront featuring olfactory pyramid discovery, slide-over Fragrance Bag, Stripe & COD express checkout, customer portal, and AI shopping copilot.",
    "description": "## Luxury Fragrance E-Commerce Built with Next.js & PostgreSQL\r\n\r\n**Fifth Sense Perfumes (perfume.labtoai.com)** is an end-to-end bespoke online store and niche perfumery platform built with **Next.js, TypeScript, Node.js, Prisma, and PostgreSQL**. Designed with a minimalist editorial aesthetic—high-contrast black, crisp white, warm cream (`#faf8f5`), and champagne-gold script accents—the storefront delivers a luxury direct-to-consumer (D2C) shopping experience from fragrance discovery to checkout.\r\n\r\nUnlike rigid cookie-cutter templates, every storefront surface, variant selector, regional shipping calculator, and authenticated customer portal was custom-engineered for conversion clarity and responsive performance.\r\n\r\n## Core Storefront Modules & Engineering Architecture\r\n\r\nEach part of the shopping journey was architected around fast product discovery, seamless variant selection, and frictionless checkout:\r\n\r\n| Storefront Module | Technical Implementation | User & Business Impact |\r\n| :--- | :--- | :--- |\r\n| **Multi-Facet Fragrance Catalog** | Filter by gender, collection, flacon volume, concentration, price & note search | Helps shoppers narrow niche scents in seconds |\r\n| **Olfactory Detail Page (PDP)** | Top, Heart & Base olfactory pyramid + dynamic flacon edition/volume selector | Builds fragrance confidence before adding to bag |\r\n| **Slide-Over Fragrance Bag** | Persistent shopping bag drawer with live quantity controls & subtotal preview | Keeps shoppers in context while managing items |\r\n| **Express Checkout & Shipping** | Cascading Division / District / Thana selector + live zone fee calculation | Accurate regional delivery pricing (Inside Dhaka vs Nationwide) |\r\n| **Dual Payment Workflows** | Integrated Stripe card checkout + regional Cash on Delivery (COD) | Supports both international cards and local COD preferences |\r\n| **Customer Portal & AI Copilot** | Authenticated order tracking, saved addresses, settings & embedded Labto AI | Empowers repeat purchases and guided product recommendations |\r\n\r\n## Express Checkout, Cascading Shipping & Dual Payments\r\n\r\nRegional e-commerce demands flexible checkout logistics. Inside Express Checkout, selecting a customer's **Division, District, and Thana/Area** dynamically queries zone-based shipping rates and estimated delivery windows before presenting **Stripe Card Payment** or **Cash on Delivery** options.\r\n\r\nLogged-in buyers can manage saved delivery addresses, monitor live order status inside the customer portal, or ask the embedded AI sales assistant to recommend long-lasting scents directly from the catalog.\r\n\r\n## Custom Next.js Platform vs Generic Store Template (Comparison Table)\r\n\r\n| Engineering Dimension | Fifth Sense (Custom Next.js + Prisma) | Generic Off-the-Shelf Template |\r\n| :--- | :--- | :--- |\r\n| **Product Metadata Schema** | Native olfactory pyramid, concentration & flacon volume variants | Workaround metafields & plugins |\r\n| **Regional Shipping Logic** | Built-in cascading Division/District/Thana zone fee engine | Paid third-party shipping apps |\r\n| **Payment Flexibility** | Native Stripe + Cash on Delivery in one unified flow | Fragmented gateway plugins |\r\n| **UX & Visual Freedom** | Tailored editorial `#faf8f5` luxury UI with zero theme bloat | Shared generic layout patterns |\r\n| **AI Assistant Integration** | Direct catalog RAG + embedded storefront widget | Bolt-on popups with extra monthly fees |\r\n\r\n## Frequently Asked Questions (FAQ)\r\n\r\n**How does fragrance note and variant filtering work?**\r\nShoppers can filter the live PostgreSQL catalog simultaneously by olfactory note keywords, gender, collection, concentration level, price range, and flacon bottle size.\r\n\r\n**Does the store support both card payments and Cash on Delivery?**\r\nYes. Express Checkout unifies Stripe card processing and regional Cash on Delivery with saved customer addresses and zone-calculated shipping fees.",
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
    "updatedAt": "2026-12-10T19:37:48.678Z"
  },
  {
    "id": 5,
    "_id": "cmxhwhiy3000008jk3o8oouug",
    "title": "8AM NEWS",
    "slug": "8am-news",
    "seoTitle": "8AM NEWS: Multilingual Next.js Digital Newspaper & Journalism Platform",
    "seoKeywords": [
      "news portal website development",
      "custom online newspaper website developer",
      "digital magazine web application",
      "student journalism platform development",
      "independent media website developer",
      "nextjs news website template custom",
      "editorial publishing platform developer",
      "online journalism cms development",
      "modern broadsheet website design",
      "multi author publication web app",
      "nextjs app router news portal",
      "full stack typescript news website",
      "nextjs postgresql prisma cms",
      "server sent events breaking news ticker",
      "real time news feed nextjs sse",
      "cloudinary news media pipeline",
      "fast seo news website nextjs",
      "ssr and isr news portal architecture",
      "tailwind css editorial newspaper ui",
      "custom headless cms for newsroom",
      "multilingual news website nextjs",
      "english and russian news website",
      "nextjs i18n localized news routes",
      "bilingual digital publication platform",
      "localized url slugs for news articles",
      "category based news feed architecture",
      "editors picks and most read ranking",
      "trending news widget 7 days analytics",
      "custom newsroom layout 3 column grid",
      "responsive mobile newspaper web app",
      "news archive search with date range filter",
      "section and keyword article filtering",
      "article reactions and bookmarks nextjs",
      "nested comments newest and most liked",
      "verified contributor author portfolio page",
      "journalist profile and published stories",
      "estimated reading time article reader",
      "reader authentication and bookmarks",
      "editorial policy and corrections pages",
      "source references and newsroom credibility",
      "serif typography editorial web design",
      "dark mode online newspaper ui",
      "high contrast breaking news banner ux",
      "custom cms vs wordpress for news portal",
      "hire news portal web developer",
      "freelance nextjs developer for media",
      "build custom news platform from scratch",
      "full stack software engineer bangladesh",
      "scalable news website case study",
      "custom editorial publishing software"
    ],
    "short_description": "Full-stack bilingual (EN/RU) digital newspaper & student journalism platform featuring breaking news tickers, category feeds, archive filtering, author portfolios, and reader interactions.",
    "description": "## Bilingual Digital Newspaper Built with Next.js & SSE\r\n\r\n**8AM NEWS (news.moshiur.pro)** is a full-stack multilingual (**English & Russian**) digital newspaper and student journalism publication platform engineered with **Next.js App Router, TypeScript, Node.js, PostgreSQL, Prisma, and Cloudinary**. Pairing classic serif newspaper typography with sharp slate-navy dark mode and acid-lime highlights, the platform delivers fast SSR/ISR editorial pages backed by a real-time Server-Sent Events (**SSE**) breaking news feed.\r\n\r\nFrom front-page breaking tickers and 3-column broadsheet grids to verified contributor portfolios and date-filtered archives, every route is built for journalism credibility, fast Core Web Vitals, and seamless bilingual navigation.\r\n\r\n## Newsroom Modules & Publishing Architecture\r\n\r\nEach layer of the digital publication was architected to support multi-author editorial workflows and high-engagement reading experiences:\r\n\r\n| Newsroom Module | Technical Implementation | Editorial & Reader Value |\r\n| :--- | :--- | :--- |\r\n| **Live Breaking News Bar** | Real-time SSE event stream pushing urgent headlines across locales | Instant breaking updates without full page reloads |\r\n| **Multilingual i18n Routing** | Persistent English & Russian routing with localized headlines & decks | Seamless bilingual reading experience |\r\n| **Category & Lead Grid** | 3-column asymmetric lead grid, Sports, World, Science, Tech & Culture | Structured broadsheet hierarchy with Editor's Picks & Most Read |\r\n| **Search & Archive Filter** | Keyword query, section selector, published date range & sort order | Fast historical story retrieval across all editions |\r\n| **Article Reader & Engagement** | Estimated reading time, source references, reactions, bookmarks & comments | Keeps readers engaged with Newest / Most Liked threads |\r\n| **Contributor Portfolios** | Verified Contributor badges & dedicated author portfolio story grids | Gives student journalists credible public byline pages |\r\n\r\n## Archive Filtering, Reader Accounts & Policy Credibility\r\n\r\nBeyond front-page headlines, readers can sign in to bookmark stories, react to dispatches, post nested comments, or explore **Verified Contributor** author portfolios. The archive engine filters stories cleanly by keyword, newsroom section, and publication date window, while dedicated editorial, corrections, privacy, terms, and comment-policy pages reinforce publication trust.\r\n\r\n## Custom Next.js Newsroom vs Standard WordPress Theme (Comparison Table)\r\n\r\n| Capability | 8AM NEWS (Custom Next.js + API) | Generic WordPress News Theme |\r\n| :--- | :--- | :--- |\r\n| **Real-Time Breaking Ticker** | Native Server-Sent Events (SSE) stream | Heavy polling plugins or page reloads |\r\n| **Bilingual Localization** | Built-in EN/RU Next.js route & API support | Expensive WPML/Polylang plugin overhead |\r\n| **Reader Bookmarks & Reactions** | Native PostgreSQL API with persistent user sessions | Fragmented third-party engagement plugins |\r\n| **Contributor Portfolio Pages** | Custom author grids with Verified Contributor badges | Basic archive pages |\r\n| **Core Web Vitals & UI Control** | Zero plugin bloat, crisp serif + dark mode Tailwind UI | Bloated scripts and slow theme assets |\r\n\r\n## Frequently Asked Questions (FAQ)\r\n\r\n**How does bilingual localization work across English and Russian editions?**\r\nSwitching between EN and RU dynamically routes visitors to localized front pages, category feeds, and translated article headlines while remembering their preferred edition.\r\n\r\n**Can readers filter articles by date range, category, and keywords?**\r\nYes. The search archive combines full-text keyword matching, section dropdowns, start/end publication dates, and sorting alongside 7-day Most Read rankings.",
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
    "updatedAt": "2026-12-10T19:39:29.265Z"
  },
  {
    "id": 6,
    "_id": "cmxhw3ptt000207i3sa2tgao4",
    "title": "Arnob — Sports Journal",
    "slug": "arnob-sports-journal",
    "seoTitle": "Arnob Sports Journal: Bilingual Next.js Photojournalism Platform",
    "seoKeywords": [
      "sports journalism website development",
      "photojournalist portfolio website",
      "sports writer and photographer website",
      "editorial sports blog platform",
      "football tactical analysis website",
      "sports correspondent digital portfolio",
      "press and media accreditation portfolio",
      "athletics and tennis journalism website",
      "modern editorial portfolio web design",
      "custom media journal web application",
      "nextjs photojournalism portfolio",
      "full stack typescript media website",
      "bento photo grid hero nextjs",
      "auto rotating sports photography hero",
      "lenis smooth scrolling nextjs website",
      "filterable field dispatches feed",
      "google sans minimalist editorial ui",
      "tailwind css editorial journal design",
      "responsive mobile sports journal ui",
      "dynamic site settings cms nextjs",
      "photo gallery lightbox modal nextjs",
      "custom video player modal react",
      "cloudinary video streaming nextjs app",
      "sideline sports video dispatch platform",
      "high resolution stadium photography gallery",
      "filter gallery by sport category",
      "interactive media modal with comments",
      "optimized cloudinary image delivery nextjs",
      "media showcase website developer",
      "custom image and video cms",
      "bilingual english russian website nextjs",
      "localized sports news website en ru",
      "language switcher nextjs app router",
      "authenticated reader comments system",
      "newsletter subscription form nextjs",
      "jwt cookie authentication nextjs express",
      "multi sport filtering football tennis basketball",
      "custom article reader with cover image",
      "user login and registration modal nextjs",
      "full stack bilingual blog platform",
      "forest green and white editorial theme",
      "dark mode photojournalist website",
      "oversized footer watermark web design",
      "custom journalism website vs medium",
      "hire portfolio website developer",
      "freelance nextjs developer for creatives",
      "build custom journalist website from scratch",
      "full stack web developer bangladesh",
      "sports media web design case study",
      "custom bilingual publishing software"
    ],
    "short_description": "Bilingual (English/Russian) sports journalism, tactical match analysis, field photography, and sideline video dispatch platform with custom media modals and dark mode.",
    "description": "## Editorial Sports Journalism & Photojournalism Platform\r\n\r\n**Arnob — Sports Journal (arnob.moshiur.pro)** is a full-stack bilingual (**English & Russian**) sports journalism, tactical match analysis, and field photojournalism platform built with **Next.js App Router, TypeScript, Node.js, PostgreSQL, Prisma, Cloudinary, and Lenis**. Designed for a sports correspondent and photojournalist covering Football, Tennis, Basketball, and Athletics, the site pairs minimalist editorial typography with an auto-rotating 4-panel sports bento hero.\r\n\r\nReaders can browse unified **Field Dispatches** filtered by format (`All`, `Articles`, `Photos`, `Videos`), explore stadium photography in interactive lightbox modals, stream sideline clips in custom video modals, and switch effortlessly between English and Russian editions.\r\n\r\n## Media Modules & Editorial System Architecture\r\n\r\nEvery section balances high-impact visual journalism with clean editorial performance in both crisp white light mode and obsidian dark mode:\r\n\r\n| Journal Module | Technical Implementation | Editorial & Reader Benefit |\r\n| :--- | :--- | :--- |\r\n| **4-Panel Rotating Bento Hero** | Responsive CSS Grid showcasing Football, Tennis, Basketball & Athletics | Immediate visual immersion above the fold |\r\n| **Field Dispatches Feed** | Unified filterable stream across Articles, Photos, Videos & 4 sports beats | Lets readers filter tactical coverage by medium or sport |\r\n| **Interactive Photo Lightboxes** | Accessible modal gallery with high-res Cloudinary image delivery & comments | Distraction-free viewing for field photography |\r\n| **Custom Sideline Video Modals** | Cloudinary video streaming inside custom-styled React playback controls | Smooth highlight playback without leaving the feed |\r\n| **Bilingual EN / RU Locale Engine** | Persistent English & Russian routes (`/en` and `/ru`) + dynamic CMS copy | Serves international sports audiences cleanly |\r\n| **Accreditation & Press Bio** | Structured Chief Editor bio, covered beats, press inquiries & newsletter | Establishes press credibility for clubs and media desks |\r\n\r\n## Bilingual Authentication, Comments & Dark/Light Editorial UX\r\n\r\nAlongside dynamic CMS settings and newsletter sign-ups, registered readers can authenticate via cookie-backed **JWT sessions** to post comments directly inside articles, photo lightboxes, and video modals. Lenis smooth scrolling, Google Sans typography, deep forest-green accents, and a stark dark footer with oversized watermark typography give the publication a distinctive magazine finish.\r\n\r\n## Custom Sports Journal vs Generic Blog Platform (Comparison Table)\r\n\r\n| Feature Comparison | Arnob Sports Journal (Next.js) | Medium / Substack / Generic Blog |\r\n| :--- | :--- | :--- |\r\n| **Multimedia Showcase** | Dedicated Articles, Photo Lightbox & Sideline Video Player modals | Text-first feeds with limited gallery UX |\r\n| **Bilingual EN/RU Switching** | Native localized App Router editions across every route | Duplicate manual posts or separate sites |\r\n| **Visual Identity & Dark Mode** | Custom bento hero, forest-green editorial UI & dark mode toggle | Fixed third-party platform branding |\r\n| **Data Ownership & Comments** | Self-hosted PostgreSQL + Prisma API with full press portfolio control | Platform lock-in and external paywalls |\r\n\r\n## Frequently Asked Questions (FAQ)\r\n\r\n**How are articles, photos, and sideline videos organized?**\r\nAll dispatches are tagged by both format (Articles, Photos, Videos) and sport category (Football, Tennis, Basketball, Athletics) so visitors can filter across the entire archive instantly.\r\n\r\n**Does switching between English and Russian preserve the current section?**\r\nYes. Toggling EN or RU maps visitors between localized English and Russian routes across homepage dispatches, media galleries, and authentication pages.",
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
    "updatedAt": "2026-12-10T19:41:04.798Z"
  },
  {
    "id": 7,
    "_id": "cmxhuvagi000007jnlyiddyh5",
    "title": "Labtobit Studio",
    "slug": "labtobit-studio",
    "seoTitle": "Labtobit Studio: 3D Animated Next.js & Three.js Agency Landing Page",
    "seoKeywords": [
      "3d animated agency website",
      "creative web development agency landing page",
      "interactive 3d website developer",
      "digital product studio website design",
      "awwwards style website development",
      "nextjs 3d agency portfolio",
      "custom animated agency website developer",
      "modern tech studio landing page",
      "saas and erp agency website",
      "creative frontend developer portfolio",
      "threejs 3d sculptures hero section",
      "gsap scrolltrigger pinned video expansion",
      "scroll pinned showreel animation",
      "animated svg curved ribbon background",
      "momentum scrolling website nextjs",
      "framer motion interactive landing page",
      "60fps 3d web animation optimization",
      "floating 3d geometric shapes website",
      "webgl interactive hero section",
      "custom scroll reveal text animations",
      "interactive radial client network diagram",
      "hub and spoke testimonials component",
      "filterable agency case studies grid",
      "numbered service cards 2x2 grid ui",
      "solid and outlined display typography",
      "obsidian black and cyan gradient theme",
      "high contrast alternating dark light sections",
      "featured work showcase device mockups",
      "sound toggle ambient video player ui",
      "pill navigation agency header design",
      "web development studio landing page ui",
      "custom dashboards and erp development agency",
      "ai product studio showcase page",
      "headless ecommerce agency showcase",
      "full stack software agency landing page",
      "b2b digital agency website design",
      "tech startup agency landing page template",
      "custom software agency ui ux",
      "interactive agency testimonial ui",
      "modern studio website react typescript",
      "hire 3d nextjs website developer",
      "freelance gsap and threejs developer",
      "creative frontend engineer for agencies",
      "build animated landing page with nextjs",
      "lusion style animated agency website",
      "react threejs gsap landing page case study",
      "tailwind css creative agency landing page",
      "high converting agency website design",
      "fullstack creative web developer bangladesh",
      "bespoke animated studio website development"
    ],
    "short_description": "3D animated digital product agency landing page featuring interactive geometric sculptures, scroll-pinned showreel transitions, and a radial client network.",
    "description": "## 3D Animated Agency Landing Page Built with Next.js & Three.js\r\n\r\n**Labtobit Studio (labtobit.moshiur.pro)** is a bespoke, 3D-animated digital product and custom software agency landing page built with **Next.js, React, TypeScript, Three.js, GSAP ScrollTrigger, Framer Motion, and Tailwind CSS**. Engineered for a studio specializing in web applications, SaaS products, administrative dashboards, ERP systems, and headless e-commerce, the site turns an agency pitch into an interactive motion-driven showcase.\r\n\r\nVisual contrasts alternate cleanly between deep obsidian (`#0b0b0b`) bookends and crisp off-white (`#f3f5f8`) editorial bands, anchored by electric cyan-to-royal-blue gradients and solid-versus-outlined geometric display typography.\r\n\r\n## Interactive 3D & Motion Architecture\r\n\r\nEvery section pairs storytelling choreography with 60fps browser performance across desktop and mobile viewports:\r\n\r\n| Agency Section | Motion & Technical Implementation | Visual & UX Purpose |\r\n| :--- | :--- | :--- |\r\n| **3D Sculptures Hero** | Floating glossy & matte Three.js geometric cross objects | Immediate tactile studio identity above the fold |\r\n| **Pinned Showreel Video** | GSAP ScrollTrigger scroll-pinned expanding video frame + sound toggle | Immerses visitors in the studio approach seamlessly |\r\n| **2x2 Capabilities Grid** | Numbered cards covering Web Dev, Dashboards/ERP, SaaS & E-Commerce | Clarifies core software engineering services quickly |\r\n| **Featured Work Ribbon** | Animated curved cyan-blue SVG ribbon behind device mockups | Connects client builds with fluid motion continuity |\r\n| **Labto AI & Case Studies** | Category filter pills + interactive product spotlight cards | Demonstrates proprietary AI tooling and client research |\r\n| **Radial Client Network** | Hub-and-spoke SVG testimonial diagram connecting 9 clickable client nodes | Replaces static quotes with interactive social proof |\r\n\r\n## High-Contrast Choreography & Radial Client Network\r\n\r\nBeyond scroll-triggered typography reveals and momentum scrolling, the **Client Network** visualization renders an interactive radial hub centered on the `LB` monogram. Clicking any surrounding client node illuminates the connecting gradient path and updates the live testimonial card—giving B2B buyers an engaging, memorable way to verify client satisfaction.\r\n\r\n## Custom 3D Agency Landing Page vs Static Template (Comparison Table)\r\n\r\n| Design & Tech Metric | Labtobit Studio (Three.js + GSAP) | Static Agency Template |\r\n| :--- | :--- | :--- |\r\n| **Hero Presence** | Interactive 3D geometric sculptures + solid/outlined display type | Flat stock banner image |\r\n| **Scroll Storytelling** | Scroll-pinned expanding showreel + animated curved SVG ribbons | Simple fade-in animations |\r\n| **Testimonial UX** | Interactive 9-node hub-and-spoke Client Network diagram | Plain 3-column quote cards |\r\n| **Motion Performance** | Coordinated 60fps GSAP + Framer Motion timelines | Disjointed CSS transitions |\r\n| **Agency Differentiation** | Bespoke Awwwards-inspired studio brand experience | Generic SaaS template layout |\r\n\r\n## Frequently Asked Questions (FAQ)\r\n\r\n**How are 3D graphics and GSAP scroll animations kept smooth at 60fps?**\r\nAll scroll-linked timelines run on GPU-composited transforms with isolated `gsap.context()` cleanup and lightweight procedural Three.js geometry instead of heavy unoptimized meshes.\r\n\r\n**What software capabilities does the Labtobit Studio page highlight?**\r\nIt spotlights custom web development, Dashboards & ERP systems, SaaS products, headless e-commerce storefronts, and embedded AI tooling like Labto AI.",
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
    "updatedAt": "2026-12-10T19:42:37.905Z"
  },
  {
    "id": 8,
    "_id": "cmxhvski0000107i3zjfevno0",
    "title": "Just One",
    "slug": "just-one",
    "seoTitle": "Just One: 1-Command Local AI & Ollama Setup for VS Code & Cursor",
    "seoKeywords": [
      "one command local ai setup",
      "automated ollama installation script",
      "local ai coding assistant setup tool",
      "install ollama and coding models automatically",
      "free local copilot alternative setup",
      "ollama flash attention gpu configuration",
      "zero config local llm setup cli",
      "local ai environment bootstrap script",
      "cross platform ollama installer windows mac linux",
      "privacy first local ai setup for developers",
      "setup continue dev with ollama automatically",
      "vs code local ai setup script",
      "cursor ide local ollama configuration",
      "auto generate continue config yaml",
      "offline ai autocomplete for vs code",
      "vscodium local llm extension setup",
      "local copilot in vs code without api key",
      "continue extension yaml v1 config generator",
      "vs code insiders local ai setup",
      "switch from github copilot to local ollama",
      "best local coding llm for 8gb ram",
      "best ollama model for 16gb ram",
      "ollama model calculator for gpu vram",
      "hardware compatibility calculator for local llm",
      "nvidia rtx local coding model preset",
      "apple silicon unified memory ollama models",
      "prevent ollama out of memory crashes",
      "qwen2.5 coder ollama vs code setup",
      "deepseek r1 local coding assistant",
      "65 percent memory budget llm selector",
      "local codebase rag with nomic embed text",
      "offline @codebase search in continue dev",
      "qwen2.5 coder 1.5b tab autocomplete",
      "free ai tab autocomplete vs code",
      "100 percent offline codebase embeddings",
      "local semantic code search ollama",
      "run ai coding models without internet",
      "ollama 24 hour keep alive configuration",
      "multi model local coding stack setup",
      "private enterprise ai coding setup no cloud",
      "powershell irm iex installer script",
      "bash curl bootstrap local ai script",
      "interactive terminal simulator web ui",
      "developer tool landing page zinc dark ui",
      "hardware ram gpu compatibility checker web app",
      "open source local ai automation mit",
      "github local ai setup script windows mac",
      "safe backup continue config before overwrite",
      "local developer tool case study",
      "build developer cli landing page tailwind"
    ],
    "short_description": "One-command local AI & codebase RAG automator that installs Ollama, profiles RAM/GPU VRAM within a 65% budget, pulls coding models, and configures Continue for VS Code & Cursor.",
    "description": "## One-Command Local AI Setup for VS Code, Cursor & VSCodium\r\n\r\n**Just One (one.moshiur.pro)** is an open-source (MIT) cross-platform local AI & codebase RAG automator (`v2.5`) engineered for **Windows (PowerShell)**, **macOS**, and **Linux (bash)**. Running a single terminal command installs **Ollama**, profiles your hardware RAM and GPU VRAM, pulls right-sized coding, tab-autocomplete, and embedding models within a strict **65% peak memory budget**, and writes a clean Continue (`~/.continue/config.yaml`) setup across VS Code, Cursor, VS Code Insiders, and VSCodium.\r\n\r\nDesigned as a zero-API-key, privacy-first alternative to paid cloud copilots, the companion site at `one.moshiur.pro` also includes an OS-aware command copier, an animated 8-step CLI terminal preview, and an interactive **Hardware Compatibility Calculator** across 20 RAM and GPU combinations.\r\n\r\n## Hardware-Aware Model Presets & 65% Memory Budgeting\r\n\r\nDownloading oversized models causes out-of-memory stalls on developer laptops. Just One inspects discrete NVIDIA RTX VRAM and Apple Silicon unified memory first, then filters an optimal 3-tier local LLM stack:\r\n\r\n| Hardware Tier | Chat / Edit Model(s) | Tab Autocomplete | Codebase Embeddings |\r\n| :--- | :--- | :--- | :--- |\r\n| **8 GB RAM / Entry GPU** | `qwen2.5-coder:3b` / lightweight preset | `qwen2.5-coder:1.5b` | `nomic-embed-text` |\r\n| **16 GB RAM / RTX 8 GB** | `qwen2.5-coder:7b`, `deepseek-r1:7b` | `qwen2.5-coder:1.5b` | `nomic-embed-text` |\r\n| **24 GB–32 GB+ / RTX 12–24 GB** | `qwen2.5-coder:14b` + `deepseek-r1:8b` | `qwen2.5-coder:1.5b` | `nomic-embed-text` |\r\n\r\n## Interactive Web Installer, Runtime Tuning & Config Safety\r\n\r\nUnder the hood, the runtime configures `OLLAMA_FLASH_ATTENTION=1`, sets a 24-hour model keep-alive window on port `11434`, safely backs up any existing `~/.continue/config.yaml` before writing YAML v1 presets, and skips cloud API-key onboarding prompts so developers can immediately use local `@codebase` search and offline tab autocomplete.\r\n\r\n## Just One vs Manual Ollama + Continue Setup (Comparison Table)\r\n\r\n| Setup Step | Just One (`v2.5` Automator) | Manual Ollama + Continue Setup |\r\n| :--- | :--- | :--- |\r\n| **Setup Time** | 1 command (`irm \\| iex` or `curl \\| bash`) | 20–45 minutes of manual docs & YAML edits |\r\n| **VRAM / RAM Sizing** | Automated 65% memory-budget model calculator | Trial-and-error out-of-memory crashes |\r\n| **GPU Performance Flags** | Auto-configures Flash Attention & 24h keep-alive | Requires manual environment variables |\r\n| **Editor Integration** | Auto-backs up & writes `~/.continue/config.yaml` | Manual YAML formatting & onboarding skips |\r\n| **IDE Coverage** | VS Code, Cursor, VS Code Insiders & VSCodium | Configured one extension at a time |\r\n\r\n## Frequently Asked Questions (FAQ)\r\n\r\n**How does Just One pick models without crashing my laptop?**\r\nIt measures available discrete GPU VRAM or Apple Silicon/system RAM, enforces a strict 65% peak single-model memory budget, and selects verified Qwen2.5 Coder, DeepSeek R1, and Nomic Embed Text presets that fit comfortably.\r\n\r\n**Does Just One overwrite my existing Continue configuration?**\r\nNo. Before writing a fresh `~/.continue/config.yaml` v1 configuration, it automatically creates a timestamped backup of your existing Continue settings.",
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
    "updatedAt": "2026-12-10T19:44:05.553Z"
  }
];
