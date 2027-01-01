"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { CloseIcon, SearchIcon } from "./icons";
import type { NavSection } from "./types";

type SearchDialogProps = {
  open: boolean;
  onClose: () => void;
  navSections: NavSection[];
};

type FlattenedNavItem = {
  id: string;
  label: string;
  href: string;
  section: string;
};

export function SearchDialog({
  open,
  onClose,
  navSections,
}: SearchDialogProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const flatItems = useMemo<FlattenedNavItem[]>(() => {
    const items: FlattenedNavItem[] = [];
    for (const section of navSections) {
      for (const item of section.items) {
        if (item.href) {
          items.push({
            id: item.id,
            label: item.label,
            href: item.href,
            section: section.title,
          });
        }
        if (item.children) {
          for (const child of item.children) {
            items.push({
              id: child.id,
              label: `${item.label} / ${child.label}`,
              href: child.href,
              section: section.title,
            });
          }
        }
      }
    }
    return items;
  }, [navSections]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return flatItems;
    return flatItems.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.section.toLowerCase().includes(q)
    );
  }, [flatItems, query]);

  useEffect(() => {
    if (!open) {
      setQuery("");
      return;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 10);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/40 px-4 pt-20 backdrop-blur-[1px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search navigation"
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-slate-200 px-3.5 py-2.5">
          <SearchIcon className="h-4 w-4 shrink-0 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari menu atau halaman..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close search"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-72 overflow-y-auto p-2">
          {filteredItems.length === 0 ? (
            <p className="px-3 py-6 text-center text-sm text-slate-400">
              Menu tidak ditemukan.
            </p>
          ) : (
            <ul className="space-y-0.5">
              {filteredItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900"
                  >
                    <span className="font-medium">{item.label}</span>
                    <span className="text-xs text-slate-400">
                      {item.section}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
