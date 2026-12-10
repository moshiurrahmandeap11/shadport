"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plus, ImageIcon, Video, FileText, Images, X } from "lucide-react";
import toast from "react-hot-toast";
import { useCreateProject } from "@/lib/projects";
import { generateSlug } from "@/lib/slug";

const splitLines = (text: string) =>
  text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

export default function NewProjectPage() {
  const router = useRouter();
  const createMutation = useCreateProject();

  const [title, setTitle] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoKeywordsText, setSeoKeywordsText] = useState("");
  const [slug, setSlug] = useState("");
  const [order, setOrder] = useState(0);
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [techStackText, setTechStackText] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [challengesText, setChallengesText] = useState("");
  const [learningsText, setLearningsText] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");

  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [screenshots, setScreenshots] = useState<File[]>([]);
  const [video, setVideo] = useState<File | null>(null);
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

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slug) {
      setSlug(generateSlug(val));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !shortDescription.trim() || !description.trim()) {
      toast.error("Title, short description, and full description are required");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading("Uploading media & creating project...");

    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      if (seoTitle.trim()) formData.append("seoTitle", seoTitle.trim());
      formData.append("seoKeywords", JSON.stringify(splitLines(seoKeywordsText)));
      formData.append("slug", (slug || generateSlug(title)).trim());
      formData.append("order", String(order));
      formData.append("short_description", shortDescription.trim());
      formData.append("description", description.trim());

      const techStack = techStackText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      formData.append("techStack", JSON.stringify(techStack));
      formData.append("features", JSON.stringify(splitLines(featuresText)));
      formData.append("challenges", JSON.stringify(splitLines(challengesText)));
      formData.append("learnings", JSON.stringify(splitLines(learningsText)));

      const links = [];
      if (liveUrl.trim()) links.push({ name: "Live Demo", url: liveUrl.trim() });
      if (githubUrl.trim()) links.push({ name: "GitHub", url: githubUrl.trim() });
      formData.append("links", JSON.stringify(links));
      formData.append("screenshots", JSON.stringify([]));

      if (thumbnail) formData.append("thumbnail", thumbnail);
      screenshots.forEach((f) => formData.append("screenshots", f));
      if (video) formData.append("video", video);
      docFiles.forEach((f) => formData.append("files", f));

      await createMutation.mutateAsync(formData);
      toast.success("Project created!", { id: toastId });
      router.push("/admin/moshiur/projects");
    } catch {
      toast.error("Failed to create project", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/moshiur/projects"
            className="p-2 rounded-xl bg-white/[0.04] border border-white/[0.07] text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h2 className="text-lg font-semibold text-white">New Project</h2>
            <p className="text-xs text-gray-400">Upload images, video, and docs via Cloudinary</p>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm transition-colors disabled:opacity-50"
        >
          <Plus className="w-4 h-4" />
          {isSubmitting ? "Creating..." : "Create Project"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Core Details */}
        <div className="lg:col-span-8 space-y-5 bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => handleTitleChange(e.target.value)}
                placeholder="e.g. BookShelf"
                required
                className="w-full px-4 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#f97316]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Order
              </label>
              <input
                type="number"
                min={0}
                value={order}
                onChange={(e) => setOrder(Number(e.target.value))}
                className="w-full px-4 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#f97316]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
              SEO Headline / H1 (Optional)
            </label>
            <input
              type="text"
              value={seoTitle}
              onChange={(e) => setSeoTitle(e.target.value)}
              placeholder="e.g. Labto AI: Embeddable AI Sales Agent for E-Commerce"
              className="w-full px-4 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#f97316]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
              Solutions &amp; Search Topics (1 per line, Optional)
            </label>
            <textarea
              value={seoKeywordsText}
              onChange={(e) => setSeoKeywordsText(e.target.value)}
              rows={3}
              placeholder={"ai sales agent for online store\nbest ai chatbot for shopify"}
              className="w-full px-4 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-xs focus:outline-none focus:border-[#f97316]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
              Slug
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="book-shelf"
              required
              className="w-full px-4 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#f97316]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
              Short Description
            </label>
            <textarea
              value={shortDescription}
              onChange={(e) => setShortDescription(e.target.value)}
              rows={2}
              required
              placeholder="One-liner summary shown on project cards..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#f97316] resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
              Full Description (Markdown headings, paragraphs &amp; tables supported)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={8}
              required
              placeholder="## Overview&#10;&#10;Detailed project paragraphs and comparison tables..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#f97316]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
              Tech Stack (comma separated)
            </label>
            <input
              type="text"
              value={techStackText}
              onChange={(e) => setTechStackText(e.target.value)}
              placeholder="Next.js, TypeScript, Node.js, PostgreSQL, Prisma"
              className="w-full px-4 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#f97316]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Features (1 per line)
              </label>
              <textarea
                value={featuresText}
                onChange={(e) => setFeaturesText(e.target.value)}
                rows={4}
                placeholder={"JWT Authentication\nReal-time updates"}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-xs focus:outline-none focus:border-[#f97316]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Challenges (1 per line)
              </label>
              <textarea
                value={challengesText}
                onChange={(e) => setChallengesText(e.target.value)}
                rows={4}
                placeholder={"Scaling WebSockets\nCaching"}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-xs focus:outline-none focus:border-[#f97316]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Learnings (1 per line)
              </label>
              <textarea
                value={learningsText}
                onChange={(e) => setLearningsText(e.target.value)}
                rows={4}
                placeholder={"Prisma Optimization\nNext.js SSR"}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-xs focus:outline-none focus:border-[#f97316]"
              />
            </div>
          </div>
        </div>

        {/* Right: Links & Cloudinary Uploads */}
        <div className="lg:col-span-4 space-y-5">
          {/* Links */}
          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-white">Links</h3>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Live Demo URL</label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-xs focus:outline-none focus:border-[#f97316]"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">GitHub URL</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full px-3.5 py-2 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-xs focus:outline-none focus:border-[#f97316]"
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
                <Image src={thumbnailPreview} alt="Preview" fill className="object-cover" />
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setThumbnail(e.target.files?.[0] || null)}
              className="hidden"
              id="proj-thumb"
            />
            <label
              htmlFor="proj-thumb"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.08] border-dashed cursor-pointer hover:border-[#f97316]"
            >
              <ImageIcon className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-300 truncate">
                {thumbnail ? thumbnail.name : "Upload cover image"}
              </span>
            </label>
          </div>

          {/* Multiple Screenshots */}
          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Screenshots (Multiple)</h3>
              {screenshots.length > 0 && (
                <button
                  type="button"
                  onClick={() => setScreenshots([])}
                  className="text-xs text-gray-400 hover:text-red-400 inline-flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={(e) => setScreenshots(Array.from(e.target.files || []))}
              className="hidden"
              id="proj-screenshots"
            />
            <label
              htmlFor="proj-screenshots"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.08] border-dashed cursor-pointer hover:border-[#f97316]"
            >
              <Images className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-300 truncate">
                {screenshots.length > 0
                  ? `${screenshots.length} screenshot(s) selected`
                  : "Upload up to 10 screenshots"}
              </span>
            </label>
          </div>

          {/* Demo Video */}
          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-white">Demo Video (Optional)</h3>
              {video && (
                <button
                  type="button"
                  onClick={() => setVideo(null)}
                  className="text-xs text-gray-400 hover:text-red-400 inline-flex items-center gap-1"
                >
                  <X className="w-3.5 h-3.5" />
                  Clear
                </button>
              )}
            </div>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideo(e.target.files?.[0] || null)}
              className="hidden"
              id="proj-video"
            />
            <label
              htmlFor="proj-video"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.08] border-dashed cursor-pointer hover:border-[#f97316]"
            >
              <Video className="w-4 h-4 text-gray-400 shrink-0" />
              <span className="text-xs text-gray-300 truncate">
                {video ? video.name : "Upload MP4/MOV/WEBM"}
              </span>
            </label>
          </div>

          {/* Docs / Files */}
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
              id="proj-files"
            />
            <label
              htmlFor="proj-files"
              className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#070b14] border border-white/[0.08] border-dashed cursor-pointer hover:border-[#f97316]"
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
