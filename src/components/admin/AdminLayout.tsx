"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdmin } from "@/lib/admin-context";
import { useContacts } from "@/lib/hooks";
import {
  LayoutDashboard,
  FileText,
  FolderKanban,
  Mail,
  LogOut,
  Menu,
  X,
  Plus,
  ExternalLink,
  Sparkles,
} from "lucide-react";

const navItems = [
  { label: "Overview", href: "/admin/moshiur", icon: LayoutDashboard, exact: true },
  { label: "Blogs", href: "/admin/moshiur/blogs", icon: FileText, exact: false },
  { label: "Projects", href: "/admin/moshiur/projects", icon: FolderKanban, exact: false },
  { label: "Contacts", href: "/admin/moshiur/contacts", icon: Mail, exact: false },
];

function getPageMeta(pathname: string): { title: string; subtitle: string } {
  if (pathname === "/admin/moshiur") {
    return { title: "Dashboard", subtitle: "Overview of your portfolio & content" };
  }
  if (pathname === "/admin/moshiur/blogs/new") {
    return { title: "New Blog Post", subtitle: "Write and publish a new article" };
  }
  if (pathname.startsWith("/admin/moshiur/blogs/edit/")) {
    return { title: "Edit Blog Post", subtitle: "Update article content and media" };
  }
  if (pathname.startsWith("/admin/moshiur/blogs")) {
    return { title: "Blogs", subtitle: "Manage all published articles" };
  }
  if (pathname === "/admin/moshiur/projects/new") {
    return { title: "New Project", subtitle: "Add a new portfolio project" };
  }
  if (pathname.startsWith("/admin/moshiur/projects/edit/")) {
    return { title: "Edit Project", subtitle: "Update project details and media" };
  }
  if (pathname.startsWith("/admin/moshiur/projects")) {
    return { title: "Projects", subtitle: "Manage your portfolio projects" };
  }
  if (pathname.startsWith("/admin/moshiur/contacts")) {
    return { title: "Contacts", subtitle: "Messages from portfolio visitors" };
  }
  return { title: "Admin CMS", subtitle: "Portfolio management" };
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { admin, logout } = useAdmin();
  const pathname = usePathname();
  const { data: contactsData } = useContacts();

  const contacts = (contactsData?.data ?? []) as { isRead?: boolean }[];
  const unreadCount = contacts.filter((c) => !c.isRead).length;
  const pageMeta = getPageMeta(pathname);

  return (
    <div className="min-h-screen bg-[#070b14] text-white flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 bg-[#0d1322] border-r border-white/[0.07] transform transition-transform duration-300 ease-out lg:translate-x-0 flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand */}
        <div className="h-16 px-5 border-b border-white/[0.07] flex items-center justify-between">
          <Link href="/admin/moshiur" className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#f97316] to-[#ef4444] flex items-center justify-center shadow-lg shadow-[#f97316]/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-white font-bold text-sm tracking-tight leading-none">
                Moshiur.pro
              </h2>
              <p className="text-gray-400 text-[11px] font-medium mt-1">
                Admin CMS
              </p>
            </div>
          </Link>

          <button
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="p-3.5 space-y-1 flex-1 overflow-y-auto">
          <p className="px-3 py-2 text-[10px] font-semibold text-gray-500 uppercase tracking-widest">
            Workspace
          </p>
          {navItems.map((item) => {
            const isActive = item.exact
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            const showUnreadBadge = item.href === "/admin/moshiur/contacts" && unreadCount > 0;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
                  isActive
                    ? "bg-[#f97316]/15 text-[#f97316] border border-[#f97316]/25 shadow-sm"
                    : "text-gray-400 hover:text-white hover:bg-white/[0.04] border border-transparent"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-[#f97316]" : "text-gray-400"
                  }`}
                />
                <span className="flex-1">{item.label}</span>
                {showUnreadBadge && (
                  <span className="px-2 py-0.5 text-[11px] font-semibold rounded-full bg-[#f97316] text-white">
                    {unreadCount}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="pt-4 mt-4 border-t border-white/[0.07]">
            <p className="px-3 py-2 text-[10px] font-semibold text-gray-500 uppercase tracking-widest">
              Quick Links
            </p>
            <Link
              href="/admin/moshiur/blogs/new"
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/[0.04] transition-all"
            >
              <Plus className="w-4 h-4 text-[#f97316]" />
              <span>Write New Blog</span>
            </Link>
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-gray-400 hover:text-white hover:bg-white/[0.04] transition-all"
            >
              <ExternalLink className="w-4 h-4 text-gray-400" />
              <span>View Live Site</span>
            </Link>
          </div>
        </nav>

        {/* Footer */}
        <div className="p-3.5 border-t border-white/[0.07] space-y-2">
          <div className="px-3 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f97316] to-[#ef4444] flex items-center justify-center text-xs font-bold text-white shrink-0">
              {admin?.email?.charAt(0).toUpperCase() || "A"}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">Admin</p>
              <p className="text-[11px] text-gray-400 truncate">{admin?.email}</p>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all"
          >
            <LogOut className="w-3.5 h-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Sticky Top Header */}
        <header className="h-16 border-b border-white/[0.07] bg-[#0d1322]/85 backdrop-blur-xl flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden p-2 rounded-xl text-gray-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.07] transition-all"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-semibold text-white truncate leading-tight">
                {pageMeta.title}
              </h1>
              <p className="text-xs text-gray-400 hidden sm:block truncate">
                {pageMeta.subtitle}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-xs text-gray-300 font-medium">
              {new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <Link
              href="/admin/moshiur/blogs/new"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#f97316] hover:bg-[#ea580c] text-white text-xs sm:text-sm font-semibold transition-colors shadow-lg shadow-[#f97316]/20"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">New Blog</span>
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
}
