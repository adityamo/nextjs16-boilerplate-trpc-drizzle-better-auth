"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRightIcon } from "../icons";
import type { NavItem } from "../types";

type SidebarNavItemProps = {
  item: NavItem;
  pathname: string;
  collapsed: boolean;
  onNavigate?: () => void;
  onExpandRequest?: () => void;
};

function isPathActive(pathname: string, href?: string): boolean {
  if (!href) return false;
  if (href === "/dashboard") {
    return pathname === "/" || pathname === "/dashboard";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SidebarNavItem({
  item,
  pathname,
  collapsed,
  onNavigate,
  onExpandRequest,
}: SidebarNavItemProps) {
  const hasChildren = Boolean(item.children && item.children.length > 0);
  const childActive =
    item.children?.some((child) => isPathActive(pathname, child.href)) ?? false;
  const active = isPathActive(pathname, item.href) || childActive;

  const [expanded, setExpanded] = useState(childActive);

  const baseClass =
    "group flex items-center rounded-lg text-[13.5px] transition-colors duration-150";
  const activeClass = active
    ? "bg-[#E6EBF1] font-medium text-slate-900"
    : "text-slate-600 hover:bg-slate-200/50 hover:text-slate-900";

  if (collapsed) {
    if (item.href && !hasChildren) {
      return (
        <Link
          href={item.href}
          onClick={onNavigate}
          title={item.label}
          aria-label={item.label}
          className={`${baseClass} ${activeClass} mx-auto h-9 w-10 justify-center`}
        >
          <span className="shrink-0">{item.icon}</span>
        </Link>
      );
    }

    return (
      <button
        type="button"
        onClick={() => {
          onExpandRequest?.();
          if (hasChildren) setExpanded(true);
        }}
        title={item.label}
        aria-label={item.label}
        className={`${baseClass} ${activeClass} mx-auto h-9 w-10 justify-center`}
      >
        <span className="shrink-0">{item.icon}</span>
      </button>
    );
  }

  if (hasChildren) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className={`${baseClass} ${activeClass} h-9 w-full justify-between px-2.5`}
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="shrink-0 text-slate-500 group-hover:text-slate-800">
              {item.icon}
            </span>
            <span className="truncate">{item.label}</span>
          </span>
          <ChevronRightIcon
            className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-150 ${
              expanded ? "rotate-90" : ""
            }`}
          />
        </button>

        {expanded && (
          <ul className="mt-1 space-y-0.5 pl-9 pr-1">
            {item.children?.map((child) => {
              const isSubActive = isPathActive(pathname, child.href);
              return (
                <li key={child.id}>
                  <Link
                    href={child.href}
                    onClick={onNavigate}
                    className={`block truncate rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${
                      isSubActive
                        ? "bg-[#E6EBF1] font-medium text-slate-900"
                        : "text-slate-500 hover:bg-slate-200/50 hover:text-slate-900"
                    }`}
                  >
                    {child.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    );
  }

  return (
    <Link
      href={item.href ?? "#"}
      onClick={onNavigate}
      className={`${baseClass} ${activeClass} h-9 justify-between px-2.5`}
    >
      <span className="flex min-w-0 items-center gap-3">
        <span
          className={`shrink-0 ${
            active
              ? "text-slate-900"
              : "text-slate-500 group-hover:text-slate-800"
          }`}
        >
          {item.icon}
        </span>
        <span className="truncate">{item.label}</span>
      </span>
      {item.badge !== undefined && (
        <span className="ml-2 rounded-full bg-slate-200 px-1.5 py-0.5 text-[11px] font-medium text-slate-700">
          {item.badge}
        </span>
      )}
    </Link>
  );
}
