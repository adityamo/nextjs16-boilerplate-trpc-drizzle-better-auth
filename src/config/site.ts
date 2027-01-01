export type SiteConfig = typeof siteConfig;

const siteUrl = process.env.SITE_URL?.trim();

export const siteConfig = {
  name: "Nextjs 16 | Boilerplate",
  description: "Template Nextjs 16 Boilerplate, Drizzle, Better-auth, T3",
  author: "aditya septama",
  keywords: [],
  siteUrl,
  creator: "aditya-septama",
};
