"use client";

import Image from "next/image";
import Link from "next/link";
import { Blog, formatDate, estimateReadTime } from "@/lib/blogs";
import { Calendar, Clock } from "lucide-react";

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  const readTime = estimateReadTime(blog.content, blog.readTime);
  const href = `/blogs/${blog.slug || blog._id}`;

  return (
    <article className="h-full">
      <Link href={href} className="group block h-full">
        <div className="h-full rounded-xl border border-foreground/10 bg-foreground/[0.02] overflow-hidden transition-colors duration-200 hover:border-foreground/25 flex flex-col">
          {/* Thumbnail */}
          <div className="relative aspect-[16/10] overflow-hidden bg-foreground/5">
            {blog.thumbnail?.url ? (
              <Image
                src={blog.thumbnail.url}
                alt={blog.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            ) : null}
            {blog.media && (
              <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-md bg-black/70 text-white text-[11px] font-medium">
                {blog.media.mediaType === "video" ? "Video" : "GIF"}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-5 flex-1 flex flex-col">
            <h3 className="text-lg font-bold text-foreground leading-snug line-clamp-2 mb-2.5 group-hover:text-[#f97316] transition-colors">
              {blog.title}
            </h3>
            <p className="text-sm text-foreground/60 line-clamp-3 mb-4 leading-relaxed flex-1">
              {blog.description}
            </p>
            <div className="flex items-center justify-between text-xs text-foreground/50 pt-3 border-t border-foreground/5">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(blog.createdAt)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {readTime} min read
                </span>
              </div>
              <span className="font-medium truncate max-w-[110px]">{blog.author}</span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
}
