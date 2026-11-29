"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Pencil, Trash2, Search, FolderKanban, ExternalLink } from "lucide-react";
import toast from "react-hot-toast";
import { useProjects, useDeleteProject, Project } from "@/lib/projects";

export default function AdminProjectsPage() {
  const { data, isLoading } = useProjects();
  const deleteMutation = useDeleteProject();
  const [searchQuery, setSearchQuery] = useState("");
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);

  const projects = (data?.data ?? []) as Project[];

  const filtered = searchQuery.trim()
    ? projects.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.slug.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.techStack.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : projects;

  const handleDelete = async (slug: string, title: string) => {
    if (!confirm(`Delete project "${title}"?`)) return;
    setDeletingSlug(slug);
    const toastId = toast.loading("Deleting project...");
    try {
      await deleteMutation.mutateAsync(slug);
      toast.success("Project deleted", { id: toastId });
    } catch {
      toast.error("Failed to delete project", { id: toastId });
    } finally {
      setDeletingSlug(null);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64 text-sm text-gray-400">
        Loading projects...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative max-w-sm w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0d1322] border border-white/[0.08] text-white placeholder:text-gray-500 text-sm focus:outline-none focus:border-[#f97316]"
          />
        </div>

        <Link
          href="/admin/moshiur/projects/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Project
        </Link>
      </div>

      {/* Projects List */}
      {filtered.length === 0 ? (
        <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-12 text-center">
          <FolderKanban className="w-10 h-10 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 text-sm">No projects found.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((project) => {
            const cover = project.thumbnail?.url || project.screenshots?.[0];
            return (
              <div
                key={project.slug}
                className="bg-[#0d1322] border border-white/[0.07] rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[16/9] bg-[#070b14] border-b border-white/[0.06]">
                  {cover ? (
                    <Image
                      src={cover}
                      alt={project.title}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-600">
                      <FolderKanban className="w-8 h-8" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-md bg-black/70 text-xs font-medium text-gray-200">
                    Order: {project.order}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-base font-semibold text-white truncate">
                    {project.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2 flex-1">
                    {project.short_description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md bg-white/[0.05] text-[11px] text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-4 pt-4 border-t border-white/[0.06]">
                    <Link
                      href={`/projects/${project.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Preview
                    </Link>

                    <div className="flex items-center gap-2">
                      <Link
                        href={`/admin/moshiur/projects/edit/${project.slug}`}
                        className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-gray-300 hover:text-white transition-colors"
                        title="Edit"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        onClick={() => handleDelete(project.slug, project.title)}
                        disabled={deletingSlug === project.slug}
                        className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors disabled:opacity-50"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
