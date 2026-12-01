import { fetchAllBlogsForSeo, fetchBlogs, fetchBlogById, Blog, estimateReadTime } from "@/lib/blogs";
import BlogContent from "@/components/BlogContent";
import { notFound, permanentRedirect } from "next/navigation";
import type { Metadata } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://moshiur.pro";

// Generate static params for all blogs at build time
export async function generateStaticParams() {
  try {
    const blogs = await fetchAllBlogsForSeo();
    return blogs.map((blog) => ({
      id: blog.slug || blog._id,
    }));
  } catch {
    return [];
  }
}

// Generate dynamic metadata for each blog (layout.tsx adds "| Moshiur Rahman DEAP")
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  try {
    const response = await fetchBlogById(id);
    const blog = response.data;
    const canonicalSlug = blog.slug || blog._id;
    const url = `${SITE_URL}/blogs/${canonicalSlug}`;

    const plainText = blog.content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    const seoTitle = blog.metaTitle?.trim() || blog.title;
    const rawDescription =
      blog.metaDescription?.trim() || blog.description?.trim() || plainText;
    const description =
      rawDescription.length > 160
        ? `${rawDescription.slice(0, 157).trimEnd()}...`
        : rawDescription;

    const keywords = Array.from(
      new Set(
        [
          blog.focusKeyword?.trim(),
          ...(blog.secondaryKeywords ?? []),
          ...(blog.tags ?? []),
        ].filter((k): k is string => Boolean(k))
      )
    );

    const ogImage = blog.thumbnail?.url || `${SITE_URL}/blogs/${canonicalSlug}/opengraph-image`;

    return {
      title: seoTitle,
      description,
      ...(keywords.length > 0 ? { keywords } : {}),
      authors: [{ name: blog.author, url: SITE_URL }],
      creator: blog.author,
      publisher: "Moshiur Rahman DEAP",
      openGraph: {
        title: seoTitle,
        description,
        url,
        type: "article",
        publishedTime: blog.createdAt,
        modifiedTime: blog.updatedAt,
        authors: [blog.author],
        ...(blog.category ? { section: blog.category } : {}),
        ...(keywords.length > 0 ? { tags: keywords } : {}),
        siteName: "Moshiur Rahman DEAP",
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: seoTitle,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        site: "@moshiurrahman",
        title: seoTitle,
        description,
        images: [ogImage],
        creator: "@moshiurrahman",
      },
      alternates: {
        canonical: url,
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
  } catch {
    return {
      title: "Blog Post",
      description: "Read technical articles by Moshiur Rahman DEAP.",
    };
  }
}

interface BlogDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { id } = await params;

  let blog: Blog;
  let relatedBlogs: Blog[] = [];

  try {
    const [blogRes, allBlogsRes] = await Promise.all([
      fetchBlogById(id),
      fetchBlogs(1).catch(() => null),
    ]);
    blog = blogRes.data;

    // 308/301 redirect raw ID URLs to clean SEO slug URLs
    if (blog.slug && id !== blog.slug) {
      permanentRedirect(`/blogs/${blog.slug}`);
    }

    if (allBlogsRes?.data) {
      relatedBlogs = allBlogsRes.data.filter((b) => b._id !== blog._id).slice(0, 6);
    }
  } catch (err) {
    // Re-throw Next.js redirect errors
    if (err && typeof err === "object" && "digest" in err) {
      throw err;
    }
    notFound();
  }

  const canonicalSlug = blog.slug || blog._id;
  const articleUrl = `${SITE_URL}/blogs/${canonicalSlug}`;
  const plainText = blog.content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  const readTime = estimateReadTime(blog.content, blog.readTime);
  const seoTitle = blog.metaTitle?.trim() || blog.title;
  const seoDescription =
    blog.metaDescription?.trim() || blog.description?.trim() || plainText.slice(0, 160);
  const seoKeywords = Array.from(
    new Set(
      [
        blog.focusKeyword?.trim(),
        ...(blog.secondaryKeywords ?? []),
        ...(blog.tags ?? []),
      ].filter((k): k is string => Boolean(k))
    )
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        "@id": `${articleUrl}#blogpost`,
        headline: seoTitle,
        description: seoDescription,
        image: {
          "@type": "ImageObject",
          url: blog.thumbnail?.url || `${SITE_URL}/og_image.png`,
          width: 1200,
          height: 630,
        },
        url: articleUrl,
        datePublished: blog.createdAt,
        dateModified: blog.updatedAt,
        wordCount,
        timeRequired: `PT${readTime}M`,
        ...(blog.category ? { articleSection: blog.category } : {}),
        ...(seoKeywords.length > 0 ? { keywords: seoKeywords.join(", ") } : {}),
        author: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: blog.author,
          url: SITE_URL,
        },
        publisher: {
          "@type": "Person",
          "@id": `${SITE_URL}/#person`,
          name: "Moshiur Rahman DEAP",
          url: SITE_URL,
        },
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": articleUrl,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blogs",
            item: `${SITE_URL}/blogs`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: blog.title,
            item: articleUrl,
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
      <BlogContent blog={blog} relatedBlogs={relatedBlogs} />
    </>
  );
}
