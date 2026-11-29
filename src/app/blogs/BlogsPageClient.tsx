"use client";

import { useState } from "react";
import { Blog, useBlogs } from "@/lib/blogs";
import BlogCard from "@/components/BlogCard";
import { SkeletonBlogCard } from "@/components/ui/Skeleton";
import { ChevronLeft, ChevronRight, Search, Tag } from "lucide-react";

interface BlogsPageClientProps {
  initialBlogs: Blog[];
  totalPages: number;
  totalItems: number;
}

export default function BlogsPageClient({
  initialBlogs,
  totalPages,
  totalItems,
}: BlogsPageClientProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");

  const { data, isLoading, isFetching } = useBlogs(currentPage);

  const blogs = currentPage === 1 && !data ? initialBlogs : (data?.data ?? []);
  const pages = data?.pagination?.totalPages ?? totalPages;
  const items = data?.pagination?.totalItems ?? totalItems;

  const filteredBlogs = searchQuery.trim()
    ? blogs.filter(
        (blog) =>
          blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          blog.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          blog.author.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : blogs;

  const goToPage = (page: number) => {
    if (page === currentPage) return;
    setCurrentPage(page);
    setSearchQuery("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const loading = (isLoading || isFetching) && currentPage !== 1;

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-32 pb-8">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-8 h-[2px] bg-[#f97316]" />
          <span className="text-xs sm:text-sm font-medium text-[#f97316] uppercase tracking-widest">
            Writing & Engineering Notes
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight">
              Blogs
            </h1>
            <p className="text-foreground/60 mt-2 max-w-xl text-sm sm:text-base">
              Practical articles on Next.js, TypeScript, Node.js, PostgreSQL, and
              full-stack architecture.
            </p>
          </div>
          <span className="text-sm text-foreground/60 bg-foreground/5 px-4 py-1.5 rounded-lg w-fit font-medium">
            {items} articles
          </span>
        </div>

        {/* Search Bar */}
        <div className="mt-7">
          <div className="relative max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-foreground/5 border border-foreground/10 text-foreground placeholder:text-foreground/40 text-sm focus:outline-none focus:border-[#f97316]/60 transition-colors"
            />
          </div>
        </div>

        <div className="h-px bg-foreground/10 w-full mt-8" />
      </div>

      {/* Blog Grid */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonBlogCard key={i} />
            ))}
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="text-center py-20">
            <Tag className="w-10 h-10 text-foreground/20 mx-auto mb-3" />
            <p className="text-foreground/50 text-sm">
              No blogs found matching your search.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBlogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
      </div>

      {/* Pagination */}
      {pages > 1 && !searchQuery && (
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex items-center justify-center gap-2">
            <button
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1 || loading}
              className="w-9 h-9 rounded-lg border flex items-center justify-center transition-colors disabled:border-foreground/10 disabled:text-foreground/30 disabled:cursor-not-allowed border-foreground/20 text-foreground hover:bg-foreground/5"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: pages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => goToPage(page)}
                disabled={loading}
                className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-colors ${
                  page === currentPage
                    ? "bg-[#f97316] text-white"
                    : "border border-foreground/15 text-foreground/60 hover:bg-foreground/5"
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === pages || loading}
              className="w-9 h-9 rounded-lg border flex items-center justify-center transition-colors disabled:border-foreground/10 disabled:text-foreground/30 disabled:cursor-not-allowed border-foreground/20 text-foreground hover:bg-foreground/5"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
