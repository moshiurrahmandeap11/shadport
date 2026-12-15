"use client";

import Image from "next/image";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import { Blog, formatDate, estimateReadTime } from "@/lib/blogs";
import { ArrowLeft, Calendar, Clock, Eye, Share2, ArrowRight, FileDown } from "lucide-react";
import toast from "react-hot-toast";
import ReadingProgress from "./ReadingProgress";

interface BlogContentProps {
  blog: Blog;
  relatedBlogs?: Blog[];
}

export default function BlogContent({ blog, relatedBlogs = [] }: BlogContentProps) {
  const readTime = estimateReadTime(blog.content, blog.readTime);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: blog.title,
          text: blog.description,
          url: window.location.href,
        });
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <ReadingProgress />

      {/* Full-Width Sticky Header Strip (sits behind z-50 floating Navbar so nothing peeks through) */}
      <div className="sticky top-0 z-40 bg-background/95 backdrop-blur-md border-b border-foreground/10 pt-20 sm:pt-22 pb-3">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-medium text-foreground/70 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Blogs</span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs text-foreground/45">
              <Link href="/blogs" className="hover:text-foreground transition-colors">
                Blogs
              </Link>
              <span>/</span>
              <span className="text-foreground/75 truncate max-w-[260px]">{blog.title}</span>
            </div>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-foreground/10 text-xs font-medium text-foreground/70 hover:text-foreground hover:bg-foreground/5 transition-colors"
              title="Share article"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>
        </div>
      </div>

      {/* Full-Width Editorial Layout + Right Suggestion Sidebar */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Article Column */}
          <article className="lg:col-span-8 min-w-0">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mb-4 text-xs sm:text-sm text-foreground/55">
              {blog.category && (
                <span className="px-2.5 py-0.5 rounded-md bg-[#f97316]/10 text-[#f97316] text-xs font-semibold">
                  {blog.category}
                </span>
              )}
              <span className="font-semibold text-foreground/80">{blog.author}</span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {formatDate(blog.createdAt)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {readTime} min read
              </span>
              {typeof blog.views === "number" && (
                <span className="flex items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5" />
                  {blog.views} views
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-foreground leading-[1.15] tracking-tight mb-6">
              {blog.title}
            </h1>

            {/* Thumbnail */}
            {blog.thumbnail?.url && (
              <div className="rounded-xl overflow-hidden mb-8 bg-foreground/[0.03] border border-foreground/10 flex justify-center">
                <Image
                  src={blog.thumbnail.url}
                  alt={blog.title}
                  width={1200}
                  height={800}
                  className="w-full max-h-[420px] object-contain"
                  sizes="(max-width: 1024px) 100vw, 900px"
                  priority
                />
              </div>
            )}

            {/* Media (Video/GIF) if exists */}
            {blog.media?.url && (
              <div className="mb-8 rounded-xl overflow-hidden border border-foreground/10">
                {blog.media.mediaType === "video" || blog.media.url.endsWith(".mp4") ? (
                  <video
                    src={blog.media.url}
                    controls
                    className="w-full"
                    poster={blog.thumbnail?.url}
                  />
                ) : (
                  <Image
                    src={blog.media.url}
                    alt={`${blog.title} media`}
                    width={900}
                    height={500}
                    className="w-full object-cover"
                  />
                )}
              </div>
            )}

            {/* Rich Text Body */}
            <div
              className="prose prose-base sm:prose-lg dark:prose-invert max-w-none blog-content rich-text-content"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(blog.content, {
                  ADD_ATTR: ["target", "rel"],
                }),
              }}
            />

            {/* Tags */}
            {blog.tags && blog.tags.length > 0 && (
              <div className="mt-8 pt-6 border-t border-foreground/10 flex flex-wrap items-center gap-2">
                {blog.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg bg-foreground/5 border border-foreground/10 text-xs font-medium text-foreground/70"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            {/* Attached Documents / Files */}
            {blog.files && blog.files.length > 0 && (
              <div className="mt-10 pt-6 border-t border-foreground/10">
                <h2 className="text-sm font-bold uppercase tracking-wider text-foreground mb-3">
                  Attachments & Resources
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {blog.files.map((file, idx) => (
                    <a
                      key={file.publicId || idx}
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-foreground/10 bg-foreground/[0.02] hover:border-[#f97316]/50 transition-colors"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-foreground truncate">
                          {file.name}
                        </p>
                        <p className="text-[11px] text-foreground/50">
                          {(file.size / 1024).toFixed(1)} KB
                        </p>
                      </div>
                      <FileDown className="w-4 h-4 text-[#f97316] shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </article>

          {/* Right Suggestion Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-36 space-y-6">
            <div className="rounded-xl border border-foreground/10 bg-foreground/[0.02] p-5">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-foreground/10">
                <h2 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Suggested Articles
                </h2>
                <Link
                  href="/blogs"
                  className="text-xs font-medium text-[#f97316] hover:underline inline-flex items-center gap-1"
                >
                  All
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>

              {relatedBlogs.length === 0 ? (
                <p className="text-xs text-foreground/50 py-4">
                  No other articles available yet.
                </p>
              ) : (
                <div className="divide-y divide-foreground/10">
                  {relatedBlogs.map((item) => {
                    const itemReadTime = estimateReadTime(item.content, item.readTime);
                    return (
                      <Link
                        key={item._id}
                        href={`/blogs/${item.slug || item._id}`}
                        className="group py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5"
                      >
                        <div className="relative w-20 h-14 rounded-lg overflow-hidden bg-foreground/5 shrink-0 border border-foreground/10">
                          {item.thumbnail?.url ? (
                            <Image
                              src={item.thumbnail.url}
                              alt={item.title}
                              fill
                              className="object-cover"
                              sizes="80px"
                            />
                          ) : null}
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-2 group-hover:text-[#f97316] transition-colors">
                            {item.title}
                          </h3>
                          <p className="text-[11px] text-foreground/50 mt-1 flex items-center gap-2">
                            <span>{formatDate(item.createdAt)}</span>
                            <span>•</span>
                            <span>{itemReadTime} min</span>
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
