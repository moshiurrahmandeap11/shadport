import { Metadata } from "next";
import { fetchBlogs } from "@/lib/blogs";
import BlogsPageClient from "./BlogsPageClient";

export const metadata: Metadata = {
  title: "Blogs | Moshiur Rahman DEAP — Full Stack & AI Engineer",
  description:
    "Read Moshiur Rahman DEAP's blog for web development insights, MERN Stack tutorials, React.js tips, Next.js guides, and full stack development best practices on JavaScript, TypeScript, PostgreSQL, MongoDB, and modern web technologies.",
  keywords: [
    "moshiur rahman blog",
    "moshiur rahman deap blog",
    "web development blog",
    "mern stack tutorials",
    "react js blog",
    "next js tutorials",
    "node js guides",
    "full stack development tips",
    "javascript tutorials",
    "typescript guides",
    "mongodb tutorials",
    "postgresql tutorials",
    "web developer blog bangladesh",
    "developer insights",
    "coding tutorials",
    "software engineering blog",
    "full stack developer tutorials",
    "tailwind css tutorials",
    "express js guides",
    "frontend development tips",
    "backend development tutorials",
  ],
  openGraph: {
    title: "Blogs | Moshiur Rahman DEAP — Full Stack & AI Engineer",
    description:
      "Web development insights, Next.js guides, TypeScript, PostgreSQL, and MERN Stack tutorials from Moshiur Rahman DEAP.",
    url: "https://moshiur.pro/blogs",
    type: "website",
    siteName: "Moshiur Rahman DEAP — Full Stack & AI Engineer",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Moshiur Rahman DEAP Blog - Web Development Insights",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@__moshiur",
    title: "Blogs | Moshiur Rahman DEAP — Full Stack & AI Engineer",
    description:
      "Web development insights, Next.js guides, and full stack tutorials from Moshiur Rahman DEAP.",
    images: ["/twitter-image"],
    creator: "@__moshiur",
  },
  alternates: {
    canonical: "https://moshiur.pro/blogs",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default async function BlogsPage() {
  let response;
  try {
    response = await fetchBlogs(1);
  } catch {
    response = {
      success: true,
      message: "No blogs available",
      data: [],
      pagination: { currentPage: 1, totalPages: 1, totalItems: 0, itemsPerPage: 10 },
    };
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            "@id": "https://moshiur.pro/blogs#blog",
            url: "https://moshiur.pro/blogs",
            name: "Moshiur Rahman DEAP Blog",
            description:
              "Web development insights, MERN Stack tutorials, React.js tips, and Next.js guides from Moshiur Rahman DEAP.",
            publisher: {
              "@type": "Person",
              "@id": "https://moshiur.pro/#person",
              name: "Moshiur Rahman DEAP",
              url: "https://moshiur.pro",
              image: "https://moshiur.pro/images/moshiur-portrait.jpg",
            },
            author: {
              "@type": "Person",
              "@id": "https://moshiur.pro/#person",
              name: "Moshiur Rahman DEAP",
            },
            image: {
              "@type": "ImageObject",
              url: "https://moshiur.pro/opengraph-image",
              width: 1200,
              height: 630,
            },
            blogPost: response.data.map((blog) => ({
              "@type": "BlogPosting",
              headline: blog.title,
              description: blog.description,
              url: `https://moshiur.pro/blogs/${blog.slug || blog._id}`,
              image: blog.thumbnail?.url || "https://moshiur.pro/opengraph-image",
              datePublished: blog.createdAt,
              dateModified: blog.updatedAt,
              author: {
                "@type": "Person",
                name: blog.author,
              },
            })),
          }),
        }}
      />
      <BlogsPageClient
        initialBlogs={response.data}
        totalPages={response.pagination.totalPages}
        totalItems={response.pagination.totalItems}
      />
    </>
  );
}
