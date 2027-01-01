"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CloseIcon,
  ExternalLogoutIcon,
  PintaraLogoIcon,
  SearchIcon,
} from "../icons";
import type { AdminUser, NavSection } from "../types";
import { UserAvatar } from "../UserAvatar";
import { SidebarNavItem } from "./SidebarNavItem";

type SidebarProps = {
  brandName: string;
  navSections: NavSection[];
  user: AdminUser;
  collapsed: boolean;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenSearch: () => void;
  onExpandSidebar: () => void;
  onLogout?: () => void;
};

type SidebarBodyProps = {
  brandName: string;
  navSections: NavSection[];
  user: AdminUser;
  pathname: string;
  isCollapsed: boolean;
  isMobileDrawer?: boolean;
  onCloseMobile: () => void;
  onOpenSearch: () => void;
  onExpandSidebar: () => void;
  onLogout?: () => void;
};

function SidebarBody({
  brandName,
  navSections,
  user,
  pathname,
  isCollapsed,
  isMobileDrawer = false,
  onCloseMobile,
  onOpenSearch,
  onExpandSidebar,
  onLogout,
}: SidebarBodyProps) {
  return (
    <div className="flex h-full flex-col bg-[#F4F6F8]">
      {/* Brand */}
      <div
        className={`flex h-14 shrink-0 items-center ${
          isCollapsed ? "justify-center px-2" : "justify-between px-4"
        }`}
      >
        <Link
          href="/dashboard"
          onClick={isMobileDrawer ? onCloseMobile : undefined}
          className="flex items-center gap-2.5 focus:outline-none"
        >
          <PintaraLogoIcon className="h-7 w-7 shrink-0" />
          {!isCollapsed && (
            <span className="text-[20px] font-bold tracking-tight text-slate-900">
              {brandName}
            </span>
          )}
        </Link>

        {isMobileDrawer && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/60 hover:text-slate-800 md:hidden"
            aria-label="Tutup menu"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Search */}
      <div className={isCollapsed ? "px-2 pb-3 pt-1" : "px-3.5 pb-4 pt-1"}>
        {isCollapsed ? (
          <button
            type="button"
            onClick={onOpenSearch}
            title="Search (⌘K)"
            aria-label="Search"
            className="mx-auto flex h-9 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-200/60 hover:text-slate-900"
          >
            <SearchIcon className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex h-9 w-full items-center justify-between rounded-lg border border-slate-200/90 bg-white px-3 text-sm text-slate-400 shadow-2xs transition-colors hover:border-slate-300 hover:text-slate-500"
          >
            <span className="flex items-center gap-2">
              <SearchIcon className="h-3.5 w-3.5 text-slate-400" />
              <span className="text-[13px]">Search</span>
            </span>
            <kbd className="font-sans text-[11px] font-medium text-slate-400">
              ⌘ K
            </kbd>
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav
        aria-label="Sidebar navigation"
        className={`flex-1 overflow-y-auto ${
          isCollapsed ? "space-y-2 px-2 pb-4" : "space-y-5 px-3 pb-4"
        }`}
      >
        {navSections.map((section) => (
          <div key={section.id}>
            {!isCollapsed && (
              <p className="mb-1.5 px-2.5 text-[11.5px] font-medium text-slate-400">
                {section.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.id}>
                  <SidebarNavItem
                    item={item}
                    pathname={pathname}
                    collapsed={isCollapsed}
                    onNavigate={isMobileDrawer ? onCloseMobile : undefined}
                    onExpandRequest={onExpandSidebar}
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom User Card (hidden when minimized on desktop/tablet) */}
      {!isCollapsed && (
        <div className="mt-auto flex shrink-0 items-center justify-between gap-2 px-3.5 py-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <UserAvatar user={user} size="md" />
            <div className="min-w-0">
              <p className="truncate text-[13px] font-medium text-slate-900">
                {user.name}
              </p>
              <p className="truncate text-[11.5px] text-slate-400">
                {user.email}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onLogout}
            title="Keluar"
            aria-label="Keluar"
            className="shrink-0 rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700"
          >
            <ExternalLogoutIcon className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export function Sidebar({
  brandName,
  navSections,
  user,
  collapsed,
  mobileOpen,
  onCloseMobile,
  onOpenSearch,
  onExpandSidebar,
  onLogout,
}: SidebarProps) {
  const pathname = usePathname() ?? "/dashboard";

  return (
    <>
      {/* Desktop & Tablet Persistent Sidebar */}
      <aside
        className={`hidden shrink-0 flex-col transition-[width] duration-200 ease-in-out md:flex ${
          collapsed ? "w-[72px]" : "w-[252px]"
        }`}
      >
        <SidebarBody
          brandName={brandName}
          navSections={navSections}
          user={user}
          pathname={pathname}
          isCollapsed={collapsed}
          onCloseMobile={onCloseMobile}
          onOpenSearch={onOpenSearch}
          onExpandSidebar={onExpandSidebar}
          onLogout={onLogout}
        />
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] md:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Mobile Slide-Over Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[264px] transform border-r border-slate-200/80 bg-[#F4F6F8] shadow-xl transition-transform duration-200 ease-in-out md:hidden ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
      >
        <SidebarBody
          brandName={brandName}
          navSections={navSections}
          user={user}
          pathname={pathname}
          isCollapsed={false}
          isMobileDrawer
          onCloseMobile={onCloseMobile}
          onOpenSearch={onOpenSearch}
          onExpandSidebar={onExpandSidebar}
          onLogout={onLogout}
        />
      </aside>
    </>
  );
}
