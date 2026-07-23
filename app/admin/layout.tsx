import type { Metadata } from "next";

// /admin is noindex/nofollow and excluded from the sitemap (CLAUDE.md).
export const metadata: Metadata = {
  title: "Menu Editor — Fusion Salon (Admin)",
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-muted">{children}</div>;
}
