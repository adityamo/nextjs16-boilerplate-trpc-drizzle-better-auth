import type { ReactNode } from "react";

export type NavSubItem = {
  id: string;
  label: string;
  href: string;
};

export type NavItem = {
  id: string;
  label: string;
  href?: string;
  icon: ReactNode;
  children?: NavSubItem[];
  badge?: string | number;
};

export type NavSection = {
  id: string;
  title: string;
  items: NavItem[];
};

export type AdminUser = {
  name: string;
  email: string;
  avatarUrl?: string;
};

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export type AdminLayoutProps = {
  children: ReactNode;
  navSections?: NavSection[];
  user?: AdminUser;
  breadcrumbs?: BreadcrumbItem[];
  notificationCount?: number;
  brandName?: string;
  footerLeft?: string;
  footerRight?: string;
  onLogout?: () => void;
};
