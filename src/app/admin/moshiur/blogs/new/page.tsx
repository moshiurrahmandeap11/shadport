"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Plus, ImageIcon, Video, FileText, X } from "lucide-react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import QuillEditor, { QuillEditorRef } from "@/components/editor/QuillEditor";
import { useCreateBlog } from "@/lib/blogs";
import { generateSlug } from "@/lib/slug";

export default function NewBlogPage() {
  const router = useRouter();
  const editorRef = useRef<QuillEditorRef>(null);
  const createMutation = useCreateBlog();

  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [slugEdited, setSlugEdited] = useState(false);
  const [author, setAuthor] = useState("Moshiur Rahman");
  const [description, setDescription] = useState("");
  const [metaTitle, setMetaTitle] = useState("");
  const [metaDescription, setMetaDescription] = useState("");
  const [focusKeyword, setFocusKeyword] = useState("");
  const [secondaryKeywords, setSecondaryKeywords] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [editorContent, setEditorContent] = useState("");
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [media, setMedia] = useState<File | null>(null);
  const [docFiles, setDocFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!thumbnail) {
      setThumbnailPreview(null);
      return;
    }
    const url = URL.createObjectURL(thumbnail);
    setThumbnailPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [thumbnail]);

  const handleEditorChange = useCallback((content: string) => {
    setEditorContent(content);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const content = editorRef.current?.getContent() || editorContent;
    const plainText = content.replace(/<[^>]*>/g, "").trim();

    if (!title.trim() || !plainText || !author.trim()) {
      toast.error("Title, content, and author are required");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading("Publishing blog...");

    try {
      const data = new FormData();
      data.append("title", title.trim());
      if (slug.trim()) data.append("slug", slug.trim());
      data.append("author", author.trim());
      data.append(
        "description",
        description.trim() || metaDescription.trim() || plainText.substring(0, 150)
      );
      data.append("content", content);
      if (metaTitle.trim()) data.append("metaTitle", metaTitle.trim());
      if (metaDescription.trim()) data.append("metaDescription", metaDescription.trim());
      if (focusKeyword.trim()) data.append("focusKeyword", focusKeyword.trim());
      if (secondaryKeywords.trim()) data.append("secondaryKeywords", secondaryKeywords.trim());
      if (category.trim()) data.append("category", category.trim());
      if (tags.trim()) data.append("tags", tags.trim());
      if (thumbnail) data.append("thumbnail", thumbnail);
      if (media) data.append("media", media);
      docFiles.forEach((f) => data.append("files", f));

      await createMutation.mutateAsync(data);

      toast.success("Blog published!", { id: toastId });
      router.push("/admin/moshiur/blogs");
    } catch {
      toast.error("Failed to create blog", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-7xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/moshiur/blogs"
            className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.07] text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h2 className="text-lg font-semibold text-white">Create Article</h2>
            <p className="text-xs text-gray-400">Write and publish directly to your blog</p>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="w-4 h-4" />
          {isSubmitting ? "Publishing..." : "Publish Blog"}
        </button>
      </div>

      {/* 2-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Title + Editor */}
        <div className="lg:col-span-8 space-y-5 bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 sm:p-6">
          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                const val = e.target.value;
                setTitle(val);
                if (!slugEdited) {
                  setSlug(generateSlug(val));
                }
              }}
              placeholder="Enter article title..."
              required
              className="w-full px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.08] text-white placeholder:text-gray-600 text-sm sm:text-base font-medium focus:outline-none focus:border-[#f97316]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
              Content
            </label>
            <QuillEditor
              ref={editorRef}
              defaultValue=""
              placeholder="Write your article..."
              onChange={handleEditorChange}
            />
          </div>

          {/* SEO Settings */}
          <div className="pt-4 border-t border-white/[0.07] space-y-4">
            <h3 className="text-sm font-semibold text-white">SEO Settings</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                  SEO Title
                </label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder="Custom search engine title"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-[#f97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                  Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => {
                    setSlugEdited(true);
                    setSlug(e.target.value);
                  }}
                  placeholder="url-friendly-slug"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-[#f97316]"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Meta Description
                </label>
                <span className="text-[11px] text-gray-500">
                  {metaDescription.length}/160
                </span>
              </div>
              <textarea
                value={metaDescription}
                onChange={(e) => setMetaDescription(e.target.value)}
                placeholder="Compelling search summary (140-160 characters recommended)"
                rows={2}
                maxLength={200}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-[#f97316] resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                  Focus Keyword
                </label>
                <input
                  type="text"
                  value={focusKeyword}
                  onChange={(e) => setFocusKeyword(e.target.value)}
                  placeholder="e.g. Prisma Singleton Pattern"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-[#f97316]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                  Category
                </label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="e.g. Backend Development"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-[#f97316]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Secondary Keywords (comma separated)
              </label>
              <input
                type="text"
                value={secondaryKeywords}
                onChange={(e) => setSecondaryKeywords(e.target.value)}
                placeholder="Next.js Prisma, Prisma Client, Prisma Database Connection"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-[#f97316]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Tags (comma separated)
              </label>
              <input
                type="text"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
                placeholder="Next.js, Prisma, TypeScript, Database"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-[#f97316]"
              />
            </div>
          </div>
        </div>

        {/* Right: Metadata & Media */}
        <div className="lg:col-span-4 space-y-5">
          {/* Details */}
          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-4">
            <h3 className="text-sm font-semibold text-white">Details</h3>

            <div>
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Author
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#f97316]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  Summary
                </label>
                <span className="text-[11px] text-gray-500">
                  {description.length}/160
                </span>
              </div>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional short summary (auto-filled from content if empty)"
                rows={3}
                maxLength={160}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white placeholder:text-gray-600 text-sm focus:outline-none focus:border-[#f97316] resize-none"
              />
            </div>
          </div>

          {/* Thumbnail */}
          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Thumbnail</h3>
              {thumbnail && (
                <button
                  type="button"
                  onClick={() => setThumbnail(null)}
                  className="text-xs text-gray-400 hover:text-red-400 inline-flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>

            {thumbnailPreview && (
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-white/[0.08]">
                <Image
                  src={thumbnailPreview}
                  alt="Thumbnail preview"
                  fill
                  className="object-cover"
                />
              </div>
            )}

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
              className="hidden"
              id="thumbnail"
            />
            <label
              htmlFor="thumbnail"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.08] border-dashed cursor-pointer hover:border-[#f97316] transition-colors"
            >
              <ImageIcon className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-300 truncate">
                {thumbnail ? thumbnail.name : "Upload cover image"}
              </span>
            </label>
          </div>

          {/* Optional Media */}
          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Media (Optional)</h3>
              {media && (
                <button
                  type="button"
                  onClick={() => setMedia(null)}
                  className="text-xs text-gray-400 hover:text-red-400 inline-flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>

            <input
              type="file"
              accept="image/*,video/*"
              onChange={(e) => setMedia(e.target.files?.[0] || null)}
              className="hidden"
              id="media"
            />
            <label
              htmlFor="media"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.08] border-dashed cursor-pointer hover:border-[#f97316] transition-colors"
            >
              <Video className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-300 truncate">
                {media ? media.name : "Upload video or GIF"}
              </span>
            </label>
          </div>

          {/* Documents / Files */}
          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Documents / Files</h3>
              {docFiles.length > 0 && (
                <button
                  type="button"
                  onClick={() => setDocFiles([])}
                  className="text-xs text-gray-400 hover:text-red-400 inline-flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>

            {docFiles.length > 0 && (
              <ul className="space-y-1 text-xs text-gray-300">
                {docFiles.map((f, i) => (
                  <li key={i} className="truncate">• {f.name}</li>
                ))}
              </ul>
            )}

            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx,.txt,.md,.csv,.zip,.xls,.xlsx,.ppt,.pptx"
              onChange={(e) => setDocFiles(Array.from(e.target.files || []))}
              className="hidden"
              id="blog-files"
            />
            <label
              htmlFor="blog-files"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.08] border-dashed cursor-pointer hover:border-[#f97316] transition-colors"
            >
              <FileText className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-300 truncate">
                {docFiles.length > 0
                  ? `${docFiles.length} file(s) selected`
                  : "Upload PDF, DOCX, ZIP..."}
              </span>
            </label>
          </div>
        </div>
      </div>
    </form>
  );
}
