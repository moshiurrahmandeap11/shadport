import { fetchProjects, staticProjects } from "@/lib/projects";
import { fetchAllBlogsForSeo } from "@/lib/blogs";

export const revalidate = 60;

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://moshiur.pro";

export default async function sitemap() {
  const routes = [
    {
      url: `${BASE_URL}/`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 1.0,
    },
    {
      url: `${BASE_URL}/projects`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/blogs`,
      lastModified: new Date(),
      changeFrequency: "daily" as const,
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/faq`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    },
  ];

  // Project routes (live API with static fallback)
  let projects = staticProjects;
  try {
    const res = await fetchProjects();
    if (res?.data?.length) {
      projects = res.data;
    }
  } catch {
    // Fallback to staticProjects
  }

  const projectRoutes = projects.map((project) => ({
    url: `${BASE_URL}/projects/${project.slug}`,
    lastModified: project.updatedAt ? new Date(project.updatedAt) : new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // All Blog routes (all pages, using SEO slug when available)
  let blogRoutes: { url: string; lastModified: Date; changeFrequency: "weekly"; priority: number }[] = [];
  try {
    const blogs = await fetchAllBlogsForSeo();
    blogRoutes = blogs.map((blog) => ({
      url: `${BASE_URL}/blogs/${blog.slug || blog._id}`,
      lastModified: new Date(blog.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    }));
  } catch {
    // If fetching fails, return without blog routes
  }

  return [...routes, ...projectRoutes, ...blogRoutes];
}
