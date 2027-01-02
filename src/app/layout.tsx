import type { Metadata } from "next";
import "@/style/globals.css";
import { Providers } from "@/providers";
import { fontSans } from "@/config/font";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <Providers>
        <body className={fontSans.className}>{children}</body>
      </Providers>
    </html>
  );
}
