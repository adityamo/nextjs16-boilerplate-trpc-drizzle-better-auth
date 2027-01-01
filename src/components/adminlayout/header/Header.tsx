"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { BellIcon, SidebarToggleIcon } from "../icons";
import type { AdminUser, BreadcrumbItem, NavSection } from "../types";
import { UserAvatar } from "../UserAvatar";

type HeaderProps = {
  user: AdminUser;
  navSections: NavSection[];
  breadcrumbs?: BreadcrumbItem[];
  notificationCount?: number;
  sidebarCollapsed: boolean;
  onToggleSidebar: () => void;
  onLogout?: () => void;
};

function buildBreadcrumbsFromPath(
  pathname: string,
  navSections: NavSection[]
): BreadcrumbItem[] {
  if (pathname === "/" || pathname === "/dashboard") {
    return [{ label: "Home", href: "/dashboard" }, { label: "Dashboard" }];
  }

  for (const section of navSections) {
    for (const item of section.items) {
      if (item.href && pathname === item.href) {
        return [{ label: "Home", href: "/dashboard" }, { label: item.label }];
      }
      if (item.children) {
        const matchedChild = item.children.find(
          (child) => pathname === child.href
        );
        if (matchedChild) {
          return [
            { label: "Home", href: "/dashboard" },
            { label: item.label, href: item.href },
            { label: matchedChild.label },
          ];
        }
      }
    }
  }

  const segments = pathname.split("/").filter(Boolean);
  const last = segments[segments.length - 1] ?? "Dashboard";
  const formatted = last
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  return [{ label: "Home", href: "/dashboard" }, { label: formatted }];
}

export function Header({
  user,
  navSections,
  breadcrumbs,
  notificationCount = 6,
  sidebarCollapsed,
  onToggleSidebar,
  onLogout,
}: HeaderProps) {
  const pathname = usePathname() ?? "/dashboard";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const items = useMemo(
    () => breadcrumbs ?? buildBreadcrumbsFromPath(pathname, navSections),
    [breadcrumbs, pathname, navSections]
  );

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-4 sm:px-6">
      {/* Left: Sidebar Toggle + Breadcrumb */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <SidebarToggleIcon
            className={`h-[18px] w-[18px] transition-transform duration-200 ${
              sidebarCollapsed ? "md:rotate-180" : ""
            }`}
          />
        </button>

        <nav
          aria-label="Breadcrumb"
          className="flex min-w-0 items-center text-[13.5px]"
        >
          {items.map((crumb, index) => {
            const isLast = index === items.length - 1;
            return (
              <span
                key={`${crumb.label}-${index}`}
                className="flex min-w-0 items-center"
              >
                {index > 0 && (
                  <span className="mx-2 text-slate-300" aria-hidden="true">
                    /
                  </span>
                )}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="truncate text-slate-500 transition-colors hover:text-slate-900"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="truncate font-medium text-slate-900">
                    {crumb.label}
                  </span>
                )}
              </span>
            );
          })}
        </nav>
      </div>

      {/* Right: Notification + User Avatar */}
      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          aria-label={`Notifikasi (${notificationCount})`}
          className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
        >
          <BellIcon className="h-[18px] w-[18px]" />
          {notificationCount > 0 && (
            <span className="absolute -right-1.5 -top-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold leading-none text-white ring-2 ring-white">
              {notificationCount > 99 ? "99+" : notificationCount}
            </span>
          )}
        </button>

        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Menu pengguna"
            className="flex rounded-full focus:outline-none focus:ring-2 focus:ring-slate-300"
          >
            <UserAvatar user={user} size="md" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 z-30 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-lg">
              <div className="border-b border-slate-100 px-3 py-2">
                <p className="truncate text-sm font-medium text-slate-900">
                  {user.name}
                </p>
                <p className="truncate text-xs text-slate-400">{user.email}</p>
              </div>
              <div className="pt-1">
                <Link
                  href="/profile"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
                >
                  Profile
                </Link>
                <Link
                  href="/pengaturan"
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-lg px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
                >
                  Pengaturan Umum
                </Link>
                {onLogout && (
                  <button
                    type="button"
                    onClick={() => {
                      setMenuOpen(false);
                      onLogout();
                    }}
                    className="mt-0.5 block w-full rounded-lg px-3 py-1.5 text-left text-sm text-red-600 hover:bg-red-50"
                  >
                    Keluar
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
