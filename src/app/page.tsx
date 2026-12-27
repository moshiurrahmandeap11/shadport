import type { Metadata } from "next";
import HeroBanner from "@/components/HeroBanner";
import ShowreelVideo from "@/components/ShowreelVideo";
import HighlightText from "@/components/HighlightText";
import WorkProcess from "@/components/WorkProcess";
import WhyChooseMe from "@/components/WhyChooseMe";
import TechStack from "@/components/TechStack";
import Works from "@/components/Works";
import Testimonials from "@/components/Testimonials";
import ContactCTA from "@/components/ContactCTA";

export const metadata: Metadata = {
  title: "Moshiur Rahman DEAP | Full Stack & AI Engineer",
  description:
    "Moshiur Rahman DEAP is a Full Stack & AI Engineer at AviroSoft, based in Dhaka, Bangladesh—building Next.js, TypeScript, Node.js, PostgreSQL & AI apps.",
  keywords: [
    "moshiur rahman",
    "moshiur rahman deap",
    "moshiur deap",
    "avirosoft",
    "full stack and ai engineer",
    "full stack developer dhaka",
    "full stack developer bangladesh",
    "next js developer bangladesh",
    "react js developer bangladesh",
    "node js developer bangladesh",
    "typescript developer",
    "postgresql developer",
    "prisma developer",
    "ai & llm integration",
    "mern stack developer bangladesh",
    "hire developer bangladesh",
    "freelance developer bangladesh",
    "web developer bangladesh",
    "software engineer bangladesh",
    "frontend developer bangladesh",
    "backend developer bangladesh",
    "full stack web developer",
    "javascript developer bangladesh",
    "mongodb developer",
    "express js developer",
    "remote developer bangladesh",
  ],
  openGraph: {
    title: "Moshiur Rahman DEAP | Full Stack & AI Engineer",
    description:
      "Moshiur Rahman DEAP is a Full Stack & AI Engineer at AviroSoft, based in Dhaka, Bangladesh—building Next.js, TypeScript, Node.js, PostgreSQL & AI apps.",
    url: "https://moshiur.pro",
    type: "website",
    siteName: "Moshiur Rahman DEAP — Full Stack & AI Engineer",
    images: [
      {
        url: "https://moshiur.pro/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Moshiur Rahman DEAP — Full Stack & AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@__moshiur",
    title: "Moshiur Rahman DEAP | Full Stack & AI Engineer",
    description:
      "Moshiur Rahman DEAP is a Full Stack & AI Engineer at AviroSoft, based in Dhaka, Bangladesh—building Next.js, TypeScript, Node.js, PostgreSQL & AI apps.",
    images: ["https://moshiur.pro/twitter-image"],
    creator: "@__moshiur",
  },
  alternates: {
    canonical: "https://moshiur.pro",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": "https://moshiur.pro/#profilepage",
            url: "https://moshiur.pro",
            name: "Moshiur Rahman DEAP — Full Stack & AI Engineer Portfolio",
            description:
              "Portfolio of Moshiur Rahman DEAP, a Full Stack & AI Engineer at AviroSoft based in Dhaka, Bangladesh specializing in Next.js, React, TypeScript, Node.js, PostgreSQL, and custom AI software.",
            mainEntity: {
              "@id": "https://moshiur.pro/#person",
            },
            hasPart: [
              {
                "@type": "CreativeWork",
                name: "Labto AI - Embeddable AI Shopping Assistant & Website Copilot",
                description:
                  "Autonomous, embeddable AI shopping assistant & website copilot for Shopify, WooCommerce, Webflow & Next.js featuring pgvector RAG search and 1-click cart injection.",
                url: "https://moshiur.pro/projects/labto-ai",
              },
              {
                "@type": "CreativeWork",
                name: "WhyBase - Local MCP Knowledge Server & AST Dependency Graph",
                description:
                  "100% local MCP knowledge server and AST + Git dependency graph giving AI coding tools memory of why code exists and what breaks on edit.",
                url: "https://moshiur.pro/projects/whybase",
              },
              {
                "@type": "CreativeWork",
                name: "REGAR Switzerland - Swiss Luxury E-Commerce & Giveaway Platform",
                description:
                  "Swiss luxury promotional e-commerce & automated monthly prize-draw platform built on Shopify with live draw countdowns and CHF checkout.",
                url: "https://moshiur.pro/projects/regar-switzerland",
              },
              {
                "@type": "CreativeWork",
                name: "Fifth Sense Perfumes - Luxury Fragrance E-Commerce Storefront",
                description:
                  "Full-stack luxury fragrance e-commerce storefront featuring olfactory pyramid discovery, slide-over Fragrance Bag, Stripe & COD express checkout, and AI shopping copilot.",
                url: "https://moshiur.pro/projects/fifth-sense-perfumes",
              },
              {
                "@type": "CreativeWork",
                name: "8AM NEWS - Multilingual Digital Newspaper Platform",
                description:
                  "Full-stack bilingual (EN/RU) digital newspaper & student journalism platform featuring breaking news tickers, category feeds, archive filtering, and author portfolios.",
                url: "https://moshiur.pro/projects/8am-news",
              },
              {
                "@type": "CreativeWork",
                name: "Arnob — Sports Journal - Bilingual Sports Journalism Platform",
                description:
                  "Bilingual (English/Russian) sports journalism, tactical match analysis, field photography, and sideline video dispatch platform with custom media modals and dark mode.",
                url: "https://moshiur.pro/projects/arnob-sports-journal",
              },
              {
                "@type": "CreativeWork",
                name: "Labtobit Studio - 3D Animated Agency Landing Page",
                description:
                  "3D animated digital product agency landing page featuring interactive geometric sculptures, scroll-pinned showreel transitions, and a radial client network.",
                url: "https://moshiur.pro/projects/labtobit-studio",
              },
              {
                "@type": "CreativeWork",
                name: "Just One - One-Command Local AI Setup for Code Editors",
                description:
                  "One-command local AI & codebase RAG automator that installs Ollama, profiles RAM/GPU VRAM, pulls coding models, and configures Continue for VS Code & Cursor.",
                url: "https://moshiur.pro/projects/just-one",
              },
            ],
          }),
        }}
      />
      <div className="flex flex-col flex-1 bg-background font-sans">
        <HeroBanner />
        <ShowreelVideo />
        <HighlightText />
        <WorkProcess />
        <WhyChooseMe />
        <TechStack />
        <Works />
        <Testimonials />
        <ContactCTA />
      </div>
    </>
  );
}
