"use client";

import Link from "next/link";
import Image from "next/image";
import {
  FileText,
  Mail,
  Eye,
  BellDot,
  Plus,
  ArrowUpRight,
  Clock,
} from "lucide-react";
import { useBlogs, useContacts } from "@/lib/hooks";
import { Blog, formatDate } from "@/lib/blogs";
import StatsChart from "@/components/admin/StatsChart";

interface ContactItem {
  _id: string;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export default function AdminDashboardPage() {
  const { data: blogsData, isLoading: blogsLoading } = useBlogs(1);
  const { data: contactsData, isLoading: contactsLoading } = useContacts();

  const blogs = (blogsData?.data ?? []) as (Blog & { views?: number })[];
  const totalBlogs = blogsData?.pagination?.totalItems ?? blogs.length;

  const contacts = (contactsData?.data ?? []) as ContactItem[];
  const totalContacts = contactsData?.count ?? contacts.length;
  const unreadContacts = contacts.filter((c) => !c.isRead).length;
  const totalViews = blogs.reduce((sum, b) => sum + (b.views ?? 0), 0);

  const now = new Date();
  const blogsThisMonth = blogs.filter((b) => {
    const d = new Date(b.createdAt);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  const isLoading = blogsLoading || contactsLoading;

  const statCards = [
    {
      label: "Total Blogs",
      value: totalBlogs,
      icon: FileText,
      href: "/admin/moshiur/blogs",
      accent: "text-[#f97316]",
      bg: "bg-[#f97316]/10 border-[#f97316]/20",
    },
    {
      label: "Total Contacts",
      value: totalContacts,
      icon: Mail,
      href: "/admin/moshiur/contacts",
      accent: "text-emerald-400",
      bg: "bg-emerald-500/10 border-emerald-500/20",
    },
    {
      label: "Unread Messages",
      value: unreadContacts,
      icon: BellDot,
      href: "/admin/moshiur/contacts",
      accent: "text-amber-400",
      bg: "bg-amber-500/10 border-amber-500/20",
    },
    {
      label: "Blog Views (Recent)",
      value: totalViews,
      icon: Eye,
      href: "/admin/moshiur/blogs",
      accent: "text-sky-400",
      bg: "bg-sky-500/10 border-sky-500/20",
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#f97316]" />
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Quick Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 bg-[#0d1322] border border-white/[0.07] rounded-2xl p-4 sm:p-5">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-white">
            Welcome back, Moshiur
          </h2>
          <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
            {unreadContacts > 0
              ? `You have ${unreadContacts} unread contact message${unreadContacts > 1 ? "s" : ""}.`
              : "All caught up! Everything is running smoothly."}
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/moshiur/blogs/new"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#f97316] hover:bg-[#ea580c] text-white transition-colors"
          >
            <Plus className="w-4 h-4" />
            New Blog
          </Link>
          <Link
            href="/admin/moshiur/contacts"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-white/[0.05] hover:bg-white/[0.09] text-gray-200 border border-white/[0.08] transition-colors"
          >
            <Mail className="w-4 h-4 text-emerald-400" />
            Inbox ({unreadContacts})
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group relative rounded-2xl p-5 bg-[#0d1322] border border-white/[0.07] hover:border-white/[0.16] transition-all duration-200"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${card.bg}`}>
                  <Icon className={`w-5 h-5 ${card.accent}`} />
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-white transition-colors" />
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {card.value}
              </p>
              <p className="text-xs sm:text-sm text-gray-400 mt-1 font-medium">
                {card.label}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Activity Overview */}
      <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl p-5 sm:p-6">
        <h3 className="text-base font-semibold text-white mb-4">Content & Inbox Activity</h3>
        <StatsChart
          data={[
            { label: "Total Published Blogs", value: totalBlogs, color: "#f97316" },
            { label: "Blogs This Month", value: blogsThisMonth, color: "#3b82f6" },
            { label: "Total Contact Messages", value: totalContacts, color: "#22c55e" },
            { label: "Unread Messages", value: unreadContacts, color: "#f59e0b" },
          ]}
        />
      </div>

      {/* Two-Column Recent Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Blogs */}
        <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Recent Blogs</h3>
            <Link
              href="/admin/moshiur/blogs"
              className="text-xs font-semibold text-[#f97316] hover:underline"
            >
              View All
            </Link>
          </div>
          {blogs.length === 0 ? (
            <div className="p-8 text-center text-gray-500 text-sm">
              <FileText className="w-9 h-9 mx-auto mb-2.5 text-gray-700" />
              <p>No blogs found</p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.05]">
              {blogs.slice(0, 5).map((blog) => (
                <Link
                  key={blog._id}
                  href={`/admin/moshiur/blogs/edit/${blog._id}`}
                  className="p-4 flex items-center gap-3.5 hover:bg-white/[0.03] transition-colors group"
                >
                  <div className="w-11 h-11 rounded-xl bg-white/[0.05] flex items-center justify-center shrink-0 overflow-hidden">
                    {blog.thumbnail?.url ? (
                      <Image
                        src={blog.thumbnail.url}
                        alt={blog.title}
                        width={44}
                        height={44}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <FileText className="w-4 h-4 text-gray-500" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-white truncate group-hover:text-[#f97316] transition-colors">
                      {blog.title}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2">
                      <span>{blog.author}</span>
                      <span>•</span>
                      <span>{blog.views ?? 0} views</span>
                    </p>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-[#f97316] shrink-0 transition-colors" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Recent Contacts */}
        <div className="bg-[#0d1322] border border-white/[0.07] rounded-2xl overflow-hidden flex flex-col">
          <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between">
            <h3 className="text-base font-semibold text-white">Recent Messages</h3>
            <Link
              href="/admin/moshiur/contacts"
              className="text-xs font-semibold text-[#f97316] hover:underline"
            >
              View Inbox
            </Link>
          </div>
          {contacts.length === 0 ? (
            <div className="p-8 text-center text-gray-500 text-sm">
              <Mail className="w-9 h-9 mx-auto mb-2.5 text-gray-700" />
              <p>No messages yet</p>
            </div>
          ) : (
            <div className="divide-y divide-white/[0.05]">
              {contacts.slice(0, 5).map((contact) => (
                <Link
                  key={contact._id}
                  href="/admin/moshiur/contacts"
                  className="p-4 flex items-start gap-3.5 hover:bg-white/[0.03] transition-colors group"
                >
                  <div
                    className={`w-2.5 h-2.5 rounded-full mt-1.5 shrink-0 ${
                      contact.isRead ? "bg-gray-600" : "bg-[#f97316]"
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-medium text-white truncate group-hover:text-[#f97316] transition-colors">
                        {contact.name}
                      </p>
                      <span className="text-[11px] text-gray-500 shrink-0 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(contact.createdAt)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 truncate mt-0.5">
                      {contact.message}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
