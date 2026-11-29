"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  X,
  Download,
  ExternalLink,
  FileText,
  FileCode2,
  Image as ImageIcon,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { ProjectDocAsset } from "@/lib/projects";

export type DocPreviewKind = "markdown" | "pdf" | "image" | "text" | "unsupported";

const MARKDOWN_EXTS = [".md", ".mdx", ".markdown"];
const IMAGE_EXTS = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg", ".avif"];
const TEXT_EXTS = [
  ".txt",
  ".json",
  ".yaml",
  ".yml",
  ".xml",
  ".csv",
  ".log",
  ".ts",
  ".tsx",
  ".js",
  ".jsx",
  ".py",
  ".go",
  ".rs",
  ".java",
  ".css",
  ".html",
  ".sh",
];

function getExtension(name: string): string {
  const dotIdx = name.lastIndexOf(".");
  return dotIdx >= 0 ? name.slice(dotIdx).toLowerCase() : "";
}

export function getDocPreviewKind(file: ProjectDocAsset): DocPreviewKind {
  const mime = (file.mimeType || "").toLowerCase();
  const ext = getExtension(file.name || "");

  if (
    mime === "text/markdown" ||
    mime === "text/x-markdown" ||
    MARKDOWN_EXTS.includes(ext)
  ) {
    return "markdown";
  }
  if (mime === "application/pdf" || ext === ".pdf") {
    return "pdf";
  }
  if (mime.startsWith("image/") || IMAGE_EXTS.includes(ext)) {
    return "image";
  }
  if (
    mime.startsWith("text/") ||
    mime === "application/json" ||
    mime === "application/xml" ||
    mime === "application/yaml" ||
    mime === "application/x-yaml" ||
    TEXT_EXTS.includes(ext)
  ) {
    return "text";
  }
  return "unsupported";
}

export function formatFileSize(bytes?: number): string {
  if (!bytes || bytes <= 0) return "";
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface FetchResult {
  url: string;
  content: string;
  error: string | null;
}

interface DocumentPreviewModalProps {
  file: ProjectDocAsset | null;
  onClose: () => void;
}

export default function DocumentPreviewModal({
  file,
  onClose,
}: DocumentPreviewModalProps) {
  const [fetchResult, setFetchResult] = useState<FetchResult | null>(null);

  const kind = file ? getDocPreviewKind(file) : null;
  const needsFetch = Boolean(file && (kind === "markdown" || kind === "text"));
  const activeResult =
    file && fetchResult?.url === file.url ? fetchResult : null;
  const loading = Boolean(needsFetch && !activeResult);
  const content = activeResult?.content ?? "";
  const error = activeResult?.error ?? null;

  useEffect(() => {
    if (!file) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [file, onClose]);

  useEffect(() => {
    if (!file || !needsFetch) return;

    const controller = new AbortController();
    const targetUrl = file.url;

    fetch(targetUrl, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load document (${res.status})`);
        }
        return res.text();
      })
      .then((text) => {
        setFetchResult({ url: targetUrl, content: text, error: null });
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setFetchResult({
          url: targetUrl,
          content: "",
          error: "Could not load file preview directly.",
        });
      });

    return () => controller.abort();
  }, [file, needsFetch]);

  const HeaderIcon =
    kind === "image" ? ImageIcon : kind === "text" ? FileCode2 : FileText;

  return (
    <AnimatePresence>
      {file && (
        <motion.div
          key="doc-preview-backdrop"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${file.name}`}
        >
          <motion.div
            key="doc-preview-panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex flex-col w-full max-w-5xl max-h-[90vh] rounded-2xl border border-foreground/15 bg-background text-foreground shadow-2xl overflow-hidden"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-foreground/10 bg-foreground/[0.02]">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-foreground/5 border border-foreground/10 flex items-center justify-center flex-shrink-0">
                  <HeaderIcon className="w-4 h-4 text-foreground/70" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm sm:text-base font-semibold text-foreground truncate">
                    {file.name}
                  </h3>
                  <p className="text-xs text-foreground/50 truncate">
                    {[file.mimeType, formatFileSize(file.size)]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-foreground/15 text-xs font-medium text-foreground/80 hover:text-foreground hover:bg-foreground/5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Raw
                </a>
                <a
                  href={file.url}
                  download={file.name}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-foreground text-background text-xs font-medium hover:bg-foreground/90 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close document preview"
                  className="p-2 rounded-lg text-foreground/60 hover:text-foreground hover:bg-foreground/10 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div
              data-lenis-prevent
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain slim-scrollbar p-4 sm:p-6"
            >
              {loading && (
                <div className="flex flex-col items-center justify-center py-20 gap-3 text-foreground/60">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span className="text-sm">Loading document preview...</span>
                </div>
              )}

              {!loading && error && (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <AlertCircle className="w-8 h-8 text-orange-500" />
                  <div>
                    <p className="text-sm font-medium text-foreground">{error}</p>
                    <p className="text-xs text-foreground/50 mt-1">
                      You can open or download the original file directly.
                    </p>
                  </div>
                  <a
                    href={file.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Open Original File
                  </a>
                </div>
              )}

              {!loading && !error && kind === "markdown" && (
                <article className="max-w-none text-sm sm:text-[15px] leading-relaxed text-foreground/85">
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                      h1: ({ children }) => (
                        <h1 className="text-2xl sm:text-3xl font-bold text-foreground border-b border-foreground/10 pb-2.5 mt-2 mb-5">
                          {children}
                        </h1>
                      ),
                      h2: ({ children }) => (
                        <h2 className="text-xl sm:text-2xl font-bold text-foreground border-b border-foreground/10 pb-2 mt-8 mb-4">
                          {children}
                        </h2>
                      ),
                      h3: ({ children }) => (
                        <h3 className="text-lg sm:text-xl font-semibold text-foreground mt-6 mb-3">
                          {children}
                        </h3>
                      ),
                      h4: ({ children }) => (
                        <h4 className="text-base font-semibold text-foreground mt-5 mb-2">
                          {children}
                        </h4>
                      ),
                      p: ({ children }) => (
                        <p className="my-3 leading-7 text-foreground/85">{children}</p>
                      ),
                      a: ({ href, children }) => (
                        <a
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-orange-500 hover:underline underline-offset-2 font-medium"
                        >
                          {children}
                        </a>
                      ),
                      ul: ({ children }) => (
                        <ul className="list-disc pl-6 my-3 space-y-1.5 text-foreground/85">
                          {children}
                        </ul>
                      ),
                      ol: ({ children }) => (
                        <ol className="list-decimal pl-6 my-3 space-y-1.5 text-foreground/85">
                          {children}
                        </ol>
                      ),
                      li: ({ children }) => (
                        <li className="leading-7">{children}</li>
                      ),
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-orange-500/80 pl-4 py-0.5 my-4 text-foreground/70 bg-foreground/[0.02] rounded-r-lg">
                          {children}
                        </blockquote>
                      ),
                      hr: () => <hr className="my-6 border-foreground/10" />,
                      pre: ({ children }) => (
                        <pre className="my-4 p-4 rounded-xl bg-[#0d1117] text-[#e6edf3] border border-foreground/10 overflow-x-auto text-xs sm:text-sm font-mono leading-6 [&>code]:!bg-transparent [&>code]:!text-inherit [&>code]:!p-0 [&>code]:!rounded-none">
                          {children}
                        </pre>
                      ),
                      code: ({ className, children, ...props }) => {
                        const isBlock = Boolean(className);
                        if (isBlock) {
                          return (
                            <code className={`${className || ""} font-mono`} {...props}>
                              {children}
                            </code>
                          );
                        }
                        return (
                          <code
                            className="px-1.5 py-0.5 rounded-md bg-foreground/[0.07] text-foreground font-mono text-[0.875em]"
                            {...props}
                          >
                            {children}
                          </code>
                        );
                      },
                      table: ({ children }) => (
                        <div className="my-4 overflow-x-auto rounded-xl border border-foreground/10">
                          <table className="w-full border-collapse text-left text-xs sm:text-sm">
                            {children}
                          </table>
                        </div>
                      ),
                      thead: ({ children }) => (
                        <thead className="bg-foreground/[0.04] border-b border-foreground/10">
                          {children}
                        </thead>
                      ),
                      th: ({ children }) => (
                        <th className="px-3.5 py-2.5 font-semibold text-foreground border-r border-foreground/10 last:border-r-0">
                          {children}
                        </th>
                      ),
                      td: ({ children }) => (
                        <td className="px-3.5 py-2.5 text-foreground/80 border-t border-r border-foreground/10 last:border-r-0">
                          {children}
                        </td>
                      ),
                      img: ({ src, alt }) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={src || ""}
                          alt={alt || ""}
                          className="max-w-full h-auto rounded-lg my-3 inline-block"
                        />
                      ),
                    }}
                  >
                    {content}
                  </ReactMarkdown>
                </article>
              )}

              {!loading && !error && kind === "text" && (
                <pre className="p-4 rounded-xl bg-foreground/[0.03] border border-foreground/10 overflow-x-auto text-xs sm:text-sm font-mono text-foreground/85 leading-6 whitespace-pre-wrap break-words">
                  {content}
                </pre>
              )}

              {!loading && !error && kind === "pdf" && (
                <div className="flex flex-col gap-3">
                  <iframe
                    src={file.url}
                    title={file.name}
                    className="w-full h-[70vh] rounded-xl border border-foreground/10 bg-white"
                  />
                  <p className="text-xs text-foreground/50 text-center">
                    If the PDF does not display inline in your browser, use{" "}
                    <a
                      href={file.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-orange-500 hover:underline"
                    >
                      Open Raw
                    </a>{" "}
                    or Download above.
                  </p>
                </div>
              )}

              {!loading && !error && kind === "image" && (
                <div className="flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={file.url}
                    alt={file.name}
                    className="max-w-full max-h-[72vh] object-contain rounded-xl border border-foreground/10"
                  />
                </div>
              )}

              {!loading && !error && kind === "unsupported" && (
                <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-foreground/5 border border-foreground/10 flex items-center justify-center">
                    <FileText className="w-7 h-7 text-foreground/60" />
                  </div>
                  <div>
                    <p className="text-base font-medium text-foreground">
                      Preview not available for this file format
                    </p>
                    <p className="text-xs text-foreground/50 mt-1">
                      Download or open the file to view it on your device.
                    </p>
                  </div>
                  <a
                    href={file.url}
                    download={file.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background text-sm font-medium hover:bg-foreground/90 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download {file.name}
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
