import {
  ArticleIcon,
  DashboardIcon,
  OfflineClassIcon,
  OnlineClassIcon,
  ProfileIcon,
  RegistrationIcon,
  SettingsIcon,
  UsersGroupIcon,
} from "./icons";
import type { AdminUser, NavSection } from "./types";

export const DEFAULT_USER: AdminUser = {
  name: "Aditya Septama",
  email: "adityaseptama@gmail.com",
};

export const DEFAULT_NAV_SECTIONS: NavSection[] = [
  {
    id: "overview",
    title: "Overview",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        href: "/dashboard",
        icon: <DashboardIcon />,
      },
    ],
  },
  {
    id: "academic-management",
    title: "Academic Management",
    items: [
      {
        id: "daftar-pendaftaran",
        label: "Daftar Pendaftaran",
        href: "/pendaftaran",
        icon: <RegistrationIcon />,
      },
      {
        id: "kelas-offline",
        label: "Kelas Offline",
        href: "/kelas-offline",
        icon: <OfflineClassIcon />,
      },
      {
        id: "kelas-online",
        label: "Kelas Online",
        href: "/kelas-online",
        icon: <OnlineClassIcon />,
        children: [
          {
            id: "kelas-online-list",
            label: "Semua Kelas",
            href: "/kelas-online",
          },
          {
            id: "kelas-online-materi",
            label: "Materi & Modul",
            href: "/kelas-online/materi",
          },
        ],
      },
      {
        id: "guru-siswa",
        label: "Guru & Siswa",
        href: "/guru-siswa",
        icon: <UsersGroupIcon />,
        children: [
          {
            id: "guru-list",
            label: "Data Guru",
            href: "/guru-siswa/guru",
          },
          {
            id: "siswa-list",
            label: "Data Siswa",
            href: "/guru-siswa/siswa",
          },
        ],
      },
    ],
  },
  {
    id: "content-management",
    title: "Content Management",
    items: [
      {
        id: "artikel",
        label: "Artikle",
        href: "/artikel",
        icon: <ArticleIcon />,
        children: [
          {
            id: "artikel-list",
            label: "Daftar Artikel",
            href: "/artikel",
          },
          {
            id: "artikel-kategori",
            label: "Kategori",
            href: "/artikel/kategori",
          },
        ],
      },
    ],
  },
  {
    id: "pengaturan",
    title: "Pengaturan",
    items: [
      {
        id: "profile",
        label: "Profile",
        href: "/profile",
        icon: <ProfileIcon />,
      },
      {
        id: "pengaturan-umum",
        label: "Pengaturan Umum",
        href: "/pengaturan",
        icon: <SettingsIcon />,
      },
    ],
  },
];
