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
  title: "Moshiur Rahman DEAP | Full Stack Developer Bangladesh",
  description:
    "Moshiur Rahman DEAP is a Full Stack Web & Software Developer in Bangladesh building Next.js, TypeScript, Node.js, PostgreSQL & AI apps.",
  keywords: [
    "moshiur rahman",
    "moshiur rahman deap",
    "best developer in bangladesh",
    "top full stack developer bangladesh",
    "mern stack developer bangladesh",
    "best developer on fiverr",
    "best developer on linkedin",
    "react js developer bangladesh",
    "next js developer bangladesh",
    "node js developer bangladesh",
    "hire developer bangladesh",
    "freelance developer bangladesh",
    "web developer bangladesh",
    "software engineer bangladesh",
    "frontend developer bangladesh",
    "backend developer bangladesh",
    "full stack web developer",
    "javascript developer bangladesh",
    "typescript developer",
    "mongodb developer",
    "express js developer",
    "best web developer in bangladesh",
    "top rated developer fiverr",
    "expert developer linkedin",
    "professional developer bangladesh",
    "remote developer bangladesh",
  ],
  openGraph: {
    title: "Moshiur Rahman DEAP | Full Stack Developer Bangladesh",
    description:
      "Moshiur Rahman DEAP is a Full Stack Web & Software Developer in Bangladesh building Next.js, TypeScript, Node.js, PostgreSQL & AI apps.",
    url: "https://moshiur.pro",
    type: "website",
    siteName: "Moshiur Rahman DEAP — Full Stack Developer",
    images: [
      {
        url: "https://moshiur.pro/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Moshiur Rahman DEAP - Full Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@__moshiur",
    title: "Moshiur Rahman DEAP | Full Stack Developer Bangladesh",
    description:
      "Moshiur Rahman DEAP is a Full Stack Web & Software Developer in Bangladesh building Next.js, TypeScript, Node.js, PostgreSQL & AI apps.",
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
            name: "Moshiur Rahman DEAP — Full Stack Web & Software Developer Portfolio",
            description:
              "Portfolio of Moshiur Rahman DEAP, a Full Stack Web & Software Developer in Bangladesh specializing in Next.js, React, TypeScript, Node.js, PostgreSQL, and custom AI software.",
            mainEntity: {
              "@id": "https://moshiur.pro/#person",
            },
            hasPart: [
              {
                "@type": "CreativeWork",
                name: "BookShelf - Full Stack Web Application",
                description: "Modern full-stack web application for digital books",
                url: "https://moshiur.pro/projects/book-shelf",
              },
              {
                "@type": "CreativeWork",
                name: "BD BOOK - Social Media Platform",
                description: "AI-powered social media platform for Bangladesh",
                url: "https://moshiur.pro/projects/bd-book",
              },
              {
                "@type": "CreativeWork",
                name: "Career Crafter - AI Career Guidance",
                description: "AI-powered career guidance platform",
                url: "https://moshiur.pro/projects/career-crafter",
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
