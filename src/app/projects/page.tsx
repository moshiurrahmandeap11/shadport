import { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects | Moshiur Rahman DEAP — Full Stack Web & Software Developer",
  description:
    "Explore real-world full stack web development, SaaS, e-commerce, and custom software projects built with Next.js, React, TypeScript, Node.js, Prisma, PostgreSQL, and MERN stack.",
  keywords: [
    "moshiur rahman projects",
    "moshiur rahman deap portfolio",
    "full stack projects",
    "nextjs projects",
    "typescript postgresql projects",
    "mern stack projects",
    "web application developer bangladesh",
    "custom software development portfolio",
  ],
  openGraph: {
    title: "Projects | Moshiur Rahman DEAP — Full Stack Developer",
    description:
      "Full stack web applications and custom software built with Next.js, TypeScript, Node.js, PostgreSQL, and MERN stack.",
    url: "https://moshiur.pro/projects",
    type: "website",
  },
  alternates: {
    canonical: "https://moshiur.pro/projects",
  },
};

export const revalidate = 60;

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
