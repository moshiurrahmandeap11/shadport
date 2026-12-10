"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Save, ImageIcon, Video, FileText, Images, X } from "lucide-react";
import toast from "react-hot-toast";
import { useProject, useUpdateProject } from "@/lib/projects";

const splitLines = (text: string) =>
  text
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

export default function EditProjectPage() {
  const params = useParams();
  const router = useRouter();
  const slugParam = params.slug as string;

  const { data, isLoading } = useProject(slugParam);
  const updateMutation = useUpdateProject();

  const [title, setTitle] = useState("");
  const [seoTitle, setSeoTitle] = useState("");
  const [seoKeywordsText, setSeoKeywordsText] = useState("");
  const [order, setOrder] = useState(0);
  const [shortDescription, setShortDescription] = useState("");
  const [description, setDescription] = useState("");
  const [techStackText, setTechStackText] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [challengesText, setChallengesText] = useState("");
  const [learningsText, setLearningsText] = useState("");
  const [liveUrl, setLiveUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [existingScreenshots, setExistingScreenshots] = useState<string[]>([]);
  const [existingThumbnail, setExistingThumbnail] = useState<string | null>(null);
  const [existingDocs, setExistingDocs] = useState<{ name: string; url: string }[]>([]);

  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(null);
  const [screenshots, setScreenshots] = useState<File[]>([]);
  const [video, setVideo] = useState<File | null>(null);
  const [docFiles, setDocFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (data?.data) {
      const p = data.data;
      setTitle(p.title);
      setSeoTitle(p.seoTitle || "");
      setSeoKeywordsText((p.seoKeywords || []).join("\n"));
      setOrder(p.order ?? 0);
      setShortDescription(p.short_description || "");
      setDescription(p.description || "");
      setTechStackText((p.techStack || []).join(", "));
      setFeaturesText((p.features || []).join("\n"));
      setChallengesText((p.challenges || []).join("\n"));
      setLearningsText((p.learnings || []).join("\n"));
      setLiveUrl(p.links?.find((l) => l.name.toLowerCase().includes("live"))?.url || "");
      setGithubUrl(p.links?.find((l) => l.name.toLowerCase().includes("git"))?.url || "");
      setExistingScreenshots(p.screenshots || []);
      setExistingThumbnail(p.thumbnail?.url || null);
      setExistingDocs(p.files || []);
    }
  }, [data]);

  useEffect(() => {
    if (!thumbnail) {
      setThumbnailPreview(null);
      return;
    }
    const url = URL.createObjectURL(thumbnail);
    setThumbnailPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [thumbnail]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const toastId = toast.loading("Saving changes...");

    try {
      const formData = new FormData();
      formData.append("title", title.trim());
      formData.append("seoTitle", seoTitle.trim());
      formData.append("seoKeywords", JSON.stringify(splitLines(seoKeywordsText)));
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
      formData.append("screenshots", JSON.stringify(existingScreenshots));

      if (thumbnail) formData.append("thumbnail", thumbnail);
      screenshots.forEach((f) => formData.append("screenshots", f));
      if (video) formData.append("video", video);
      docFiles.forEach((f) => formData.append("files", f));

      await updateMutation.mutateAsync({ slug: slugParam, formData });
      toast.success("Project updated!", { id: toastId });
      router.push("/admin/moshiur/projects");
    } catch {
      toast.error("Failed to update project", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-gray-400">
        Loading project...
      </div>
    );
  }

  const activeThumb = thumbnailPreview || existingThumbnail;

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
            <h2 className="text-lg font-semibold text-white">Edit Project</h2>
            <p className="text-xs text-gray-400">Slug: {slugParam}</p>
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white font-semibold text-sm transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {isSubmitting ? "Saving..." : "Save Changes"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-5 bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 sm:p-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-1.5">
                Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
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
              rows={4}
              placeholder={"ai sales agent for online store\nbest ai chatbot for shopify"}
              className="w-full px-4 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-xs focus:outline-none focus:border-[#f97316]"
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
              rows={10}
              required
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
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-xs focus:outline-none focus:border-[#f97316]"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-5">
          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-white">Links</h3>
            <div>
              <label className="block text-xs text-gray-400 mb-1">Live Demo URL</label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-xs focus:outline-none focus:border-[#f97316]"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-400 mb-1">GitHub URL</label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl bg-[#070b14] border border-white/[0.08] text-white text-xs focus:outline-none focus:border-[#f97316]"
              />
            </div>
          </div>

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
                  Revert
                </button>
              )}
            </div>
            {activeThumb && (
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-white/[0.08]">
                <Image src={activeThumb} alt="Thumbnail" fill className="object-cover" />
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
                {thumbnail ? thumbnail.name : "Replace cover image"}
              </span>
            </label>
          </div>

          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              Screenshots ({existingScreenshots.length} existing)
            </h3>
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
                  ? `+${screenshots.length} new screenshot(s)`
                  : "Add more screenshots"}
              </span>
            </label>
          </div>

          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-white">Demo Video</h3>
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
                {video ? video.name : "Upload new video"}
              </span>
            </label>
          </div>

          <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 space-y-3">
            <h3 className="text-sm font-semibold text-white">Documents / Files</h3>
            {existingDocs.length > 0 && (
              <ul className="space-y-1 text-[11px] text-gray-400">
                {existingDocs.map((d, i) => (
                  <li key={i} className="truncate">• {d.name}</li>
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
                  ? `+${docFiles.length} new file(s)`
                  : "Attach PDF, DOCX, ZIP..."}
              </span>
            </label>
          </div>
        </div>
      </div>
    </form>
  );
}
