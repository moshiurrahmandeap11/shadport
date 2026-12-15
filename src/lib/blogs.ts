import { cache } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getAdminAuthHeaders } from "./admin-context";

export interface Thumbnail {
  url: string;
  publicId: string;
  mediaType: string;
}

export interface Media {
  url: string;
  publicId: string;
  mediaType: string;
}

export interface DocAsset {
  name: string;
  url: string;
  publicId: string;
  mimeType: string;
  size: number;
}

export interface Blog {
  _id: string;
  title: string;
  slug?: string | null;
  content: string;
  author: string;
  description: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  focusKeyword?: string | null;
  secondaryKeywords?: string[];
  category?: string | null;
  tags?: string[];
  thumbnail: Thumbnail;
  media: Media | null;
  files?: DocAsset[];
  views?: number;
  likes?: number;
  readTime?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface BlogsResponse {
  success: boolean;
  message: string;
  data: Blog[];
  pagination: Pagination;
}

export interface BlogResponse {
  success: boolean;
  message: string;
  data: Blog;
}

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api";
const WP_API_ROOT = (process.env.NEXT_PUBLIC_WP_API_URL || "https://blogs.moshiur.pro/wp-json").replace(/\/+$/, "");

interface WPTerm {
  id: number;
  name: string;
  slug: string;
  taxonomy: string;
}

interface WPPost {
  id: number;
  slug: string;
  link: string;
  date_gmt?: string;
  date: string;
  modified_gmt?: string;
  modified: string;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  _embedded?: {
    author?: Array<{ name?: string }>;
    "wp:featuredmedia"?: Array<{
      id?: number;
      source_url?: string;
      mime_type?: string;
    }>;
    "wp:term"?: WPTerm[][];
  };
}

interface RankMathHeadResponse {
  success: boolean;
  head?: string;
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(Number(dec)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripHtml(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function extractMetaContent(headHtml: string, attrName: string, attrValue: string): string | null {
  const escaped = attrValue.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(`<meta[^>]*${attrName}=["']${escaped}["'][^>]*content=["']([^"']*)["'][^>]*>`, "i"),
    new RegExp(`<meta[^>]*content=["']([^"']*)["'][^>]*${attrName}=["']${escaped}["'][^>]*>`, "i"),
  ];
  for (const re of patterns) {
    const match = headHtml.match(re);
    if (match?.[1]) return decodeHtmlEntities(match[1].trim());
  }
  return null;
}

function mapWpPostToBlog(post: WPPost, rankMathHead?: string | null): Blog {
  const featured = post._embedded?.["wp:featuredmedia"]?.[0];
  const authorName = post._embedded?.author?.[0]?.name?.trim() || "Moshiur Rahman DEAP";

  const termGroups = post._embedded?.["wp:term"] ?? [];
  const allTerms = termGroups.flat();
  const categories = allTerms
    .filter((t) => t.taxonomy === "category" && t.slug !== "uncategorized")
    .map((t) => decodeHtmlEntities(t.name));
  const tags = allTerms
    .filter((t) => t.taxonomy === "post_tag")
    .map((t) => decodeHtmlEntities(t.name));

  const title = stripHtml(post.title?.rendered || "");
  const description = stripHtml(post.excerpt?.rendered || "");
  const wpSiteOrigin = WP_API_ROOT.replace(/\/wp-json$/, "");
  const rawContent = post.content?.rendered || "";
  const content = rawContent.replace(
    new RegExp(`href=["']${wpSiteOrigin.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/([^/"']+)/?["']`, "gi"),
    'href="/blogs/$1"'
  );

  let metaTitle: string | null = null;
  let metaDescription: string | null = null;
  let focusKeyword: string | null = null;
  let secondaryKeywords: string[] = [];

  if (rankMathHead) {
    metaTitle =
      extractMetaContent(rankMathHead, "property", "og:title") ||
      extractMetaContent(rankMathHead, "name", "twitter:title");
    metaDescription =
      extractMetaContent(rankMathHead, "name", "description") ||
      extractMetaContent(rankMathHead, "property", "og:description");
    const rawKeywords = extractMetaContent(rankMathHead, "name", "keywords");
    if (rawKeywords) {
      const kwList = rawKeywords
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean);
      if (kwList.length > 0) {
        focusKeyword = kwList[0];
        secondaryKeywords = kwList.slice(1);
      }
    }
  }

  return {
    _id: String(post.id),
    title,
    slug: post.slug,
    content,
    author: authorName,
    description,
    metaTitle,
    metaDescription,
    focusKeyword,
    secondaryKeywords,
    category: categories[0] ?? null,
    tags,
    thumbnail: {
      url: featured?.source_url || "",
      publicId: featured?.id ? String(featured.id) : "",
      mediaType: featured?.mime_type || "image/jpeg",
    },
    media: null,
    files: [],
    createdAt: post.date_gmt ? `${post.date_gmt}Z` : post.date,
    updatedAt: post.modified_gmt ? `${post.modified_gmt}Z` : post.modified,
  };
}

async function fetchRankMathHead(postUrl: string): Promise<string | null> {
  try {
    const res = await fetch(
      `${WP_API_ROOT}/rankmath/v1/getHead?url=${encodeURIComponent(postUrl)}`,
      { next: { revalidate: 60 } }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as RankMathHeadResponse;
    return data.success && data.head ? data.head : null;
  } catch {
    return null;
  }
}

/**
 * Raw fetch helpers supporting Next.js Incremental Static Regeneration (ISR)
 * and TanStack Query client-side data fetching via Headless WordPress.
 */

export async function fetchBlogs(page = 1, limit = 10): Promise<BlogsResponse> {
  const res = await fetch(
    `${WP_API_ROOT}/wp/v2/posts?_embed&status=publish&per_page=${limit}&page=${page}`,
    { next: { revalidate: 60 } }
  );
  if (!res.ok) throw new Error("Failed to fetch blogs from WordPress");

  const posts = (await res.json()) as WPPost[];
  const totalItems = Number(res.headers.get("X-WP-Total") || posts.length);
  const totalPages = Math.max(1, Number(res.headers.get("X-WP-TotalPages") || 1));

  return {
    success: true,
    message: "Blogs fetched from WordPress",
    data: posts.map((post) => mapWpPostToBlog(post)),
    pagination: {
      currentPage: page,
      totalPages,
      totalItems,
      itemsPerPage: limit,
    },
  };
}

export async function fetchAllBlogsForSeo(): Promise<Blog[]> {
  const first = await fetchBlogs(1, 50);
  const all = [...first.data];
  const totalPages = first.pagination?.totalPages ?? 1;
  for (let p = 2; p <= totalPages; p++) {
    const next = await fetchBlogs(p, 50);
    all.push(...next.data);
  }
  return all;
}

export const fetchBlogById = cache(async (idOrSlug: string): Promise<BlogResponse> => {
  let post: WPPost | undefined;

  const slugRes = await fetch(
    `${WP_API_ROOT}/wp/v2/posts?slug=${encodeURIComponent(idOrSlug)}&_embed`,
    { next: { revalidate: 60 } }
  );
  if (slugRes.ok) {
    const slugPosts = (await slugRes.json()) as WPPost[];
    post = slugPosts[0];
  }

  if (!post && /^\d+$/.test(idOrSlug)) {
    const idRes = await fetch(`${WP_API_ROOT}/wp/v2/posts/${idOrSlug}?_embed`, {
      next: { revalidate: 60 },
    });
    if (idRes.ok) {
      post = (await idRes.json()) as WPPost;
    }
  }

  if (!post) throw new Error("Failed to fetch blog from WordPress");

  const rankMathHead = post.link ? await fetchRankMathHead(post.link) : null;

  return {
    success: true,
    message: "Blog fetched from WordPress",
    data: mapWpPostToBlog(post, rankMathHead),
  };
});

// ── TanStack Query hooks ──────────────────────────────────────────────────

const blogsQueryKey = (page: number) => ["blogs", "list", page] as const;
const blogDetailQueryKey = (id: string) => ["blogs", "detail", id] as const;

export function useBlogs(page = 1) {
  return useQuery<BlogsResponse, Error>({
    queryKey: blogsQueryKey(page),
    queryFn: () => fetchBlogs(page),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useBlog(id: string) {
  return useQuery<BlogResponse, Error>({
    queryKey: blogDetailQueryKey(id),
    queryFn: () => fetchBlogById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
}

export function usePrefetchBlog() {
  const queryClient = useQueryClient();
  return (id: string) => {
    queryClient.prefetchQuery({
      queryKey: blogDetailQueryKey(id),
      queryFn: () => fetchBlogById(id),
      staleTime: 1000 * 60 * 5,
    });
  };
}

// ── Mutations ───────────────────────────────────────────────────────────────

export function useDeleteBlog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`${API_BASE}/blogs/${id}`, {
        method: "DELETE",
        headers: getAdminAuthHeaders(),
      });
      if (!res.ok) throw new Error("Failed to delete blog");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });
}

export function useCreateBlog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (formData: FormData) => {
      const res = await fetch(`${API_BASE}/blogs`, {
        method: "POST",
        headers: getAdminAuthHeaders(),
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to create blog");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
    },
  });
}

export function useUpdateBlog() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, formData }: { id: string; formData: FormData }) => {
      const res = await fetch(`${API_BASE}/blogs/${id}`, {
        method: "PUT",
        headers: getAdminAuthHeaders(),
        body: formData,
      });
      if (!res.ok) throw new Error("Failed to update blog");
      return res.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["blogs"] });
      queryClient.invalidateQueries({ queryKey: blogDetailQueryKey(variables.id) });
    },
  });
}

// ── Utilities ───────────────────────────────────────────────────────────────

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function estimateReadTime(content: string, precomputed?: number): number {
  if (precomputed && precomputed > 0) return precomputed;
  const wordsPerMinute = 200;
  const text = content.replace(/<[^>]*>/g, "").trim();
  if (!text) return 1;
  const wordCount = text.split(/\s+/).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}
