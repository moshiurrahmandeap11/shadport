import Link from "next/link";
import { Metadata } from "next";
import { createMetadata, createFaqSchema } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "FAQ | Moshiur Rahman DEAP — Full Stack Web & Software Developer",
  description:
    "Frequently asked questions about hiring Moshiur Rahman DEAP as a freelance or remote full stack developer in Bangladesh—covering Next.js, TypeScript, Node.js, PostgreSQL, SEO, and project timelines.",
  keywords: [
    "hire web developer bangladesh",
    "freelance software engineer bangladesh",
    "hire nextjs developer",
    "remote full stack developer",
    "nextjs seo optimization",
    "headless wordpress nextjs",
    "web application developer bangladesh",
  ],
  url: "/faq",
});

const faqs = [
  {
    question: "What services do you offer as a full-stack web & software developer?",
    answer:
      "I provide end-to-end full-stack web development and custom software development—including Next.js and React.js frontends, TypeScript and Node.js / Express backends, PostgreSQL and MongoDB database architecture with Prisma ORM, e-commerce platforms, SaaS MVPs, and AI/LLM integrations.",
  },
  {
    question: "Can I hire you as a freelance software engineer or remote full-stack developer outside Bangladesh?",
    answer:
      "Yes. While I am based in Dhaka, Bangladesh, I work remotely with startups, agencies, and founders worldwide across the US, Europe, and the Middle East on both fixed-scope projects and long-term retainers.",
  },
  {
    question: "What is your stack for Next.js SEO optimization and Core Web Vitals?",
    answer:
      "I build with the Next.js App Router, TypeScript, and Tailwind CSS using Server Components (SSR) and Incremental Static Regeneration (ISR), paired with dynamic XML sitemaps, canonical URLs, Open Graph tags, and structured JSON-LD schema for fast Core Web Vitals and strong Google indexing.",
  },
  {
    question: "Do you build headless WordPress with Next.js?",
    answer:
      "Yes. For content-heavy sites and blogs, I integrate headless WordPress via the WP REST API with Rank Math SEO and Next.js ISR—giving teams an easy editorial dashboard while keeping the frontend blazingly fast and SEO-ready.",
  },
  {
    question: "How do you handle Next.js Server Actions vs API routes and Prisma in production?",
    answer:
      "I use Next.js Server Actions for tightly coupled form mutations, dedicated Node.js / Express or route handlers for external REST APIs and webhooks, and the Prisma singleton pattern with PostgreSQL connection pooling to prevent connection exhaustion in serverless environments.",
  },
  {
    question: "What is your typical project process and timeline?",
    answer:
      "My process has four phases: (1) Requirement Gathering & Architecture, (2) Planning & UI/Data Modeling, (3) Iterative Full-Stack Development with regular demos, and (4) Deployment & Ongoing Maintenance. Landing pages typically take 1–2 weeks, full-stack web applications take 4–8 weeks, and larger SaaS platforms take 2–3 months.",
  },
  {
    question: "Do you offer ongoing maintenance and post-launch support?",
    answer:
      "Yes, I offer monthly maintenance and feature retainers covering bug fixes, dependency and security updates, Core Web Vitals monitoring, and new feature rollouts.",
  },
  {
    question: "How do we get started on a project?",
    answer:
      "Reach out via the contact form on my portfolio or email contact@moshiur.pro. We will review your goals, tech requirements, timeline, and budget, and I will send a clear scope and milestone proposal.",
  },
];

export default function FAQPage() {
  const jsonLd = createFaqSchema(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-8 sm:pb-12">
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px] bg-[#f97316]" />
            <span className="text-xs sm:text-sm font-medium text-[#f97316] uppercase tracking-widest">
              Support
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-foreground tracking-tight">
            Frequently Asked
            <br />
            Questions
          </h1>
          <p className="text-foreground/50 mt-4 max-w-lg text-lg">
            Everything you need to know about working with me.
          </p>
        </div>

        {/* FAQ List */}
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 sm:pb-24">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group rounded-2xl border border-foreground/10 bg-foreground/[0.02] overflow-hidden open:bg-foreground/[0.04] transition-colors"
              >
                <summary className="flex items-center justify-between p-5 sm:p-6 cursor-pointer list-none">
                  <h3 className="text-base sm:text-lg font-semibold text-foreground pr-4">
                    {faq.question}
                  </h3>
                  <span className="flex-shrink-0 w-8 h-8 rounded-full border border-foreground/20 flex items-center justify-center text-foreground/60 group-open:rotate-45 group-open:bg-[#f97316] group-open:border-[#f97316] group-open:text-white transition-all duration-300">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 4v16m8-8H4"
                      />
                    </svg>
                  </span>
                </summary>
                <div className="px-5 sm:px-6 pb-5 sm:pb-6">
                  <p className="text-sm sm:text-base text-foreground/70 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-12 text-center">
            <p className="text-foreground/60 mb-4">
              Still have questions? Feel free to reach out.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium text-sm hover:bg-foreground/90 transition-colors"
            >
              Contact Me
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 17L17 7M17 7H7M17 7v10"
                />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
