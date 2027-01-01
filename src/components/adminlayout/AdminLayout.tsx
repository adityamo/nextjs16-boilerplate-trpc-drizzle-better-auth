"use client";

import { useCallback, useEffect, useState } from "react";
import { Footer } from "./footer";
import { Header } from "./header";
import { DEFAULT_NAV_SECTIONS, DEFAULT_USER } from "./nav-config";
import { SearchDialog } from "./SearchDialog";
import { Sidebar } from "./sidebar";
import type { AdminLayoutProps } from "./types";

const TABLET_MIN_WIDTH = 768;
const DESKTOP_MIN_WIDTH = 1024;

export function AdminLayout({
  children,
  navSections = DEFAULT_NAV_SECTIONS,
  user = DEFAULT_USER,
  breadcrumbs,
  notificationCount = 6,
  brandName = "Pintara",
  footerLeft = "© 2027 Pintara Platform",
  footerRight = "PT Karya Cipta Merdeka",
  onLogout,
}: AdminLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Default to minimized rail on tablet (768px - 1023px) and expanded on desktop (>= 1024px)
  useEffect(() => {
    const syncResponsiveSidebar = () => {
      const width = window.innerWidth;
      if (width >= TABLET_MIN_WIDTH && width < DESKTOP_MIN_WIDTH) {
        setSidebarCollapsed(true);
      } else if (width >= DESKTOP_MIN_WIDTH) {
        setSidebarCollapsed(false);
      }
      if (width >= TABLET_MIN_WIDTH) {
        setMobileOpen(false);
      }
    };

    syncResponsiveSidebar();
    window.addEventListener("resize", syncResponsiveSidebar);
    return () => window.removeEventListener("resize", syncResponsiveSidebar);
  }, []);

  // Global Cmd+K / Ctrl+K shortcut for search and Escape for mobile drawer
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleToggleSidebar = useCallback(() => {
    if (window.innerWidth < TABLET_MIN_WIDTH) {
      setMobileOpen((prev) => !prev);
    } else {
      setSidebarCollapsed((prev) => !prev);
    }
  }, []);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-[#F4F6F8] text-slate-900">
      <Sidebar
        brandName={brandName}
        navSections={navSections}
        user={user}
        collapsed={sidebarCollapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        onOpenSearch={() => setSearchOpen(true)}
        onExpandSidebar={() => setSidebarCollapsed(false)}
        onLogout={onLogout}
      />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden bg-white md:my-2 md:mr-2 md:rounded-2xl md:border md:border-slate-200/80 md:shadow-2xs">
        <Header
          user={user}
          navSections={navSections}
          breadcrumbs={breadcrumbs}
          notificationCount={notificationCount}
          sidebarCollapsed={sidebarCollapsed}
          onToggleSidebar={handleToggleSidebar}
          onLogout={onLogout}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>

        <Footer leftText={footerLeft} rightText={footerRight} />
      </div>

      <SearchDialog
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        navSections={navSections}
      />
    </div>
  );
}
