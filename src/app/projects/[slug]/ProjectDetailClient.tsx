"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Project, ProjectDocAsset } from "@/lib/projects";
import {
  GitBranch,
  ExternalLink,
  ArrowLeft,
  ChevronRight,
  CheckCircle2,
  Lightbulb,
  Zap,
  Wrench,
  Film,
  FileText,
  Eye,
  Tag,
} from "lucide-react";
import { useHydrated } from "@/lib/use-hydrated";
import DocumentPreviewModal, {
  formatFileSize,
} from "@/components/DocumentPreviewModal";

gsap.registerPlugin(ScrollTrigger);

interface ProjectDetailClientProps {
  project: Project;
}

export default function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);
  const challengesRef = useRef<HTMLDivElement>(null);
  const learningsRef = useRef<HTMLDivElement>(null);
  const docsRef = useRef<HTMLDivElement>(null);
  const hydrated = useHydrated();
  const [activeDoc, setActiveDoc] = useState<ProjectDocAsset | null>(null);

  useEffect(() => {
    if (!hydrated) return;
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }
      );

      // Content sections stagger
      const sections = [
        contentRef.current,
        videoRef.current,
        galleryRef.current,
        featuresRef.current,
        challengesRef.current,
        learningsRef.current,
        docsRef.current,
      ];

      sections.forEach((section) => {
        if (!section) return;
        gsap.fromTo(
          section.querySelectorAll(".animate-item"),
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, [hydrated]);

  const githubLink = project.links.find((l) =>
    l.name.toLowerCase().includes("github")
  );
  const liveLink = project.links.find((l) =>
    l.name.toLowerCase().includes("live")
  );
  const heroHeadline = project.seoTitle?.trim() || project.title;

  return (
    <article className="min-h-screen bg-background">
      {/* Back Navigation (placed below floating global Navbar to prevent overlap) */}
      <div className="pt-24 sm:pt-28 border-b border-foreground/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link
            href="/#works"
            className="group flex items-center gap-2 text-sm text-foreground/60 hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            Back to Projects
          </Link>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm text-foreground/40">
            <Link href="/projects" className="hover:text-foreground transition-colors">
              Projects
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-foreground/70">{project.title}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <div ref={heroRef} className="pt-10 pb-10 sm:pt-14 sm:pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-item">
            <span className="text-xs font-semibold text-foreground/50 uppercase tracking-widest">
              {project.techStack[0]} Case Study
            </span>
          </div>
          <h1 className="animate-item text-3xl sm:text-5xl lg:text-6xl font-black text-foreground mt-4 tracking-tight leading-[1.08] max-w-5xl">
            {heroHeadline}
          </h1>
          <p className="animate-item text-lg sm:text-xl lg:text-2xl text-foreground/75 mt-5 max-w-4xl leading-relaxed font-medium">
            {project.short_description}
          </p>

          {/* Action Buttons */}
          <div className="animate-item flex items-center gap-3 mt-8">
            {liveLink && (
              <a
                href={liveLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium text-sm hover:bg-foreground/90 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                Live Website
              </a>
            )}
            {githubLink && (
              <a
                href={githubLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-foreground/20 text-foreground font-medium text-sm hover:bg-foreground/5 transition-colors"
              >
                <GitBranch className="w-4 h-4" />
                View Code
              </a>
            )}
          </div>

          {/* Tech Stack Tags */}
          <div className="animate-item flex flex-wrap gap-2 mt-8">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 rounded-full text-xs font-medium bg-foreground/5 text-foreground/70 border border-foreground/10"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Project Preview Thumbnail or Demo Video Section */}
      {project.video?.url ? (
        <div ref={videoRef} className="py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-item flex items-center gap-3 mb-6">
              <Film className="w-5 h-5 text-foreground/60" />
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                {project.title} Demo Video
              </h2>
            </div>
            <div className="animate-item relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden border border-foreground/10 bg-black">
              <video
                src={project.video.url}
                poster={project.thumbnail?.url || undefined}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      ) : project.thumbnail?.url ? (
        <div ref={videoRef} className="py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-item relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden border border-foreground/10 bg-neutral-950">
              <Image
                src={project.thumbnail.url}
                alt={`${project.title} — ${project.short_description}`}
                fill
                priority
                className="object-contain"
                sizes="(max-width: 1280px) 100vw, 1280px"
              />
            </div>
          </div>
        </div>
      ) : null}

      {/* Project Overview & Architecture (Dynamic Markdown + Tables) */}
      {project.description?.trim() && (
        <div ref={contentRef} className="py-10 sm:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2: ({ children }) => (
                  <h2 className="animate-item text-2xl sm:text-3xl font-bold text-foreground tracking-tight mt-10 mb-4 first:mt-0">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="animate-item text-xl sm:text-2xl font-semibold text-foreground mt-8 mb-3">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="animate-item text-base sm:text-lg text-foreground/75 leading-relaxed mb-5">
                    {children}
                  </p>
                ),
                ul: ({ children }) => (
                  <ul className="animate-item list-disc pl-6 space-y-2.5 mb-6 text-base sm:text-lg text-foreground/75">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="animate-item list-decimal pl-6 space-y-2.5 mb-6 text-base sm:text-lg text-foreground/75">
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li className="leading-relaxed">{children}</li>
                ),
                strong: ({ children }) => (
                  <strong className="font-semibold text-foreground">
                    {children}
                  </strong>
                ),
                code: ({ children }) => (
                  <code className="px-1.5 py-0.5 rounded bg-foreground/[0.06] text-foreground font-mono text-sm">
                    {children}
                  </code>
                ),
                blockquote: ({ children }) => (
                  <blockquote className="animate-item border-l-2 border-foreground/30 pl-4 italic text-foreground/70 my-6">
                    {children}
                  </blockquote>
                ),
                a: ({ href, children }) => (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 text-foreground hover:text-foreground/70 transition-colors"
                  >
                    {children}
                  </a>
                ),
                table: ({ children }) => (
                  <div className="animate-item my-8 overflow-x-auto rounded-xl border border-foreground/15 bg-foreground/[0.015]">
                    <table className="w-full border-collapse text-left text-sm sm:text-base">
                      {children}
                    </table>
                  </div>
                ),
                thead: ({ children }) => (
                  <thead className="bg-foreground/[0.05] border-b border-foreground/15">
                    {children}
                  </thead>
                ),
                tbody: ({ children }) => (
                  <tbody className="divide-y divide-foreground/10">
                    {children}
                  </tbody>
                ),
                tr: ({ children }) => (
                  <tr className="hover:bg-foreground/[0.02] transition-colors">
                    {children}
                  </tr>
                ),
                th: ({ children }) => (
                  <th className="px-4 py-3.5 font-semibold text-foreground whitespace-nowrap">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="px-4 py-3.5 text-foreground/75 align-top">
                    {children}
                  </td>
                ),
              }}
            >
              {project.description}
            </ReactMarkdown>
            </div>
          </div>
        </div>
      )}

      {/* Screenshots Gallery */}
      {project.screenshots && project.screenshots.length > 0 && (
        <div ref={galleryRef} className="py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="animate-item text-2xl sm:text-3xl font-bold text-foreground mb-8">
              {project.title} Screenshots
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              {project.screenshots.map((screenshot, index) => (
                <div
                  key={index}
                  className="animate-item relative aspect-video rounded-xl sm:rounded-2xl overflow-hidden border border-foreground/10 bg-neutral-950"
                >
                  <Image
                    src={screenshot}
                    alt={`${project.title} interface preview ${index + 1}`}
                    fill
                    className="object-contain"
                    sizes="(max-width: 640px) 100vw, 50vw"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Features Section */}
      <div ref={featuresRef} className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-item flex items-center gap-3 mb-8">
            <Zap className="w-5 h-5 text-foreground/60" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Key Features &amp; Capabilities
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.features.map((feature, index) => (
              <div
                key={index}
                className="animate-item flex items-start gap-3 p-4 sm:p-5 rounded-xl border border-foreground/10 bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-foreground/40 mt-0.5 flex-shrink-0" />
                <span className="text-sm sm:text-base text-foreground/80">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Challenges Section */}
      <div ref={challengesRef} className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-item flex items-center gap-3 mb-8">
            <Wrench className="w-5 h-5 text-foreground/60" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Technical Challenges &amp; Solutions
            </h2>
          </div>
          <div className="space-y-4">
            {project.challenges.map((challenge, index) => (
              <div
                key={index}
                className="animate-item flex items-start gap-4 p-5 sm:p-6 rounded-xl border border-foreground/10 bg-foreground/[0.02]"
              >
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-foreground/10 flex items-center justify-center text-sm font-bold text-foreground/60">
                  {index + 1}
                </span>
                <span className="text-base sm:text-lg text-foreground/80 pt-1">
                  {challenge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Learnings Section */}
      <div ref={learningsRef} className={`py-12 sm:py-16 ${project.files && project.files.length > 0 || project.seoKeywords && project.seoKeywords.length > 0 ? "" : "pb-24 sm:pb-32"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-item flex items-center gap-3 mb-8">
            <Lightbulb className="w-5 h-5 text-foreground/60" />
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
              Engineering Learnings &amp; Outcomes
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.learnings.map((learning, index) => (
              <div
                key={index}
                className="animate-item flex items-start gap-3 p-4 sm:p-5 rounded-xl border border-foreground/10 bg-foreground/[0.02] hover:bg-foreground/[0.04] transition-colors"
              >
                <Lightbulb className="w-5 h-5 text-foreground/40 mt-0.5 flex-shrink-0" />
                <span className="text-sm sm:text-base text-foreground/80">
                  {learning}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Additional Documents / Files Section */}
      {project.files && project.files.length > 0 && (
        <div ref={docsRef} className={`py-12 sm:py-16 ${project.seoKeywords && project.seoKeywords.length > 0 ? "" : "pb-24 sm:pb-32"}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="animate-item flex items-center gap-3 mb-8">
              <FileText className="w-5 h-5 text-foreground/60" />
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Documents &amp; Files
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.files.map((file, index) => {
                const sizeLabel = formatFileSize(file.size);
                return (
                  <button
                    key={file.publicId || index}
                    type="button"
                    onClick={() => setActiveDoc(file)}
                    className="animate-item w-full text-left flex items-center justify-between gap-3 p-4 sm:p-5 rounded-xl border border-foreground/10 bg-foreground/[0.02] hover:bg-foreground/[0.05] hover:border-foreground/25 transition-colors group cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-lg bg-foreground/5 border border-foreground/10 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-4 h-4 text-foreground/70" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-foreground truncate">
                          {file.name}
                        </div>
                        <div className="text-xs text-foreground/50 truncate">
                          {[file.mimeType, sizeLabel].filter(Boolean).join(" · ")}
                        </div>
                      </div>
                    </div>
                    <Eye className="w-4 h-4 text-foreground/50 group-hover:text-foreground flex-shrink-0 transition-colors" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Solutions & Search Topics (Dynamic SEO Tags) */}
      {project.seoKeywords && project.seoKeywords.length > 0 && (
        <section className="py-12 sm:py-16 pb-24 sm:pb-32 border-t border-foreground/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 mb-6">
              <Tag className="w-5 h-5 text-foreground/60" />
              <h2 className="text-xl sm:text-2xl font-bold text-foreground">
                Solutions &amp; Search Topics
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.seoKeywords.map((topic, index) => (
                <span
                  key={`${topic}-${index}`}
                  className="px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium bg-foreground/[0.03] text-foreground/75 border border-foreground/10"
                >
                  {topic}
                </span>
              ))}
            </div>
          </div>
        </section>
      )}

      <DocumentPreviewModal
        file={activeDoc}
        onClose={() => setActiveDoc(null)}
      />
    </article>
  );
}
