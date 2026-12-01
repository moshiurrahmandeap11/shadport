import { cache } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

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

/**
 * Raw fetch helpers supporting Next.js Incremental Static Regeneration (ISR)
 * and TanStack Query client-side data fetching.
 */

export async function fetchBlogs(page = 1, limit = 10): Promise<BlogsResponse> {
  const res = await fetch(`${API_BASE}/blogs?page=${page}&limit=${limit}&summary=true`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch blogs");
  return res.json();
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
  const res = await fetch(`${API_BASE}/blogs/${idOrSlug}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error("Failed to fetch blog");
  return res.json();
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
