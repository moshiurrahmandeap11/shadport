import { Metadata } from "next";
import { fetchProjectBySlug, staticProjects } from "@/lib/projects";
import ProjectDetailClient from "./ProjectDetailClient";
import { notFound } from "next/navigation";

export const revalidate = 60;

function trimMetaDescription(text: string, maxLen = 155): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  return `${clean.slice(0, maxLen - 3).trimEnd()}...`;
}

// Generate static params for all projects (fallback to static for build)
export async function generateStaticParams() {
  // During build, use static projects since API may not be available
  return staticProjects.map((project) => ({
    slug: project.slug,
  }));
}

// Generate dynamic metadata for each project
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;

  let project = staticProjects.find((p) => p.slug === slug);
  try {
    const res = await fetchProjectBySlug(slug);
    if (res?.data) {
      project = res.data;
    }
  } catch {
    // Fallback to staticProjects
  }

  if (!project) {
    return {
      title: "Project Not Found",
      description: "This project could not be found.",
    };
  }

  const title = project.seoTitle?.trim() || `${project.title} — Case Study`;
  const description = trimMetaDescription(project.short_description);
  const url = `https://moshiur.pro/projects/${slug}`;
  const ogImage =
    project.thumbnail?.url ||
    project.screenshots[0] ||
    "https://moshiur.pro/opengraph-image";

  return {
    title,
    description,
    authors: [
      { name: "Moshiur Rahman DEAP", url: "https://moshiur.pro" },
      { name: "Moshiur Rahman", url: "https://moshiur.pro" },
    ],
    creator: "Moshiur Rahman DEAP",
    publisher: "Moshiur Rahman DEAP",
    openGraph: {
      title: `${title} | Moshiur Rahman DEAP`,
      description,
      url,
      type: "article",
      siteName: "Moshiur Rahman DEAP — Full Stack & AI Engineer",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.title} — ${description}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      site: "@__moshiur",
      title: `${title} | Moshiur Rahman DEAP`,
      description,
      images: [ogImage],
      creator: "@__moshiur",
    },
    alternates: {
      canonical: url,
    },
  };
}

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;

  let project = staticProjects.find((p) => p.slug === slug);
  try {
    const res = await fetchProjectBySlug(slug);
    if (res?.data) {
      project = res.data;
    }
  } catch {
    // Fallback to staticProjects
  }

  if (!project) {
    notFound();
  }

  const schemaImages = Array.from(
    new Set(
      [project.thumbnail?.url, ...project.screenshots].filter((u): u is string =>
        Boolean(u)
      )
    )
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `https://moshiur.pro/projects/${slug}#project`,
        name: project.seoTitle?.trim() || project.title,
        description: project.short_description,
        image: schemaImages.map((imgUrl) => ({
          "@type": "ImageObject",
          url: imgUrl,
        })),
        url: `https://moshiur.pro/projects/${slug}`,
        author: {
          "@id": "https://moshiur.pro/#person",
        },
        creator: {
          "@id": "https://moshiur.pro/#person",
        },
        technologyUsed: project.techStack.map((tech: string) => ({
          "@type": "Thing",
          name: tech,
        })),
        featureList: project.features,
        isPartOf: {
          "@id": "https://moshiur.pro/#website",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://moshiur.pro",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: "https://moshiur.pro/projects",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `https://moshiur.pro/projects/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailClient project={project} />
    </>
  );
}
