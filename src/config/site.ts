import type { FeatureKey } from "./features";

export const siteConfig = {
  name: "Himansu Didwania",
  shortName: "Himansu",
  description:
    "Himansu Didwania is a Founding Engineer at Sarvam AI working on speech synthesis, multilingual AI, and research-to-production systems.",
  siteUrl: "https://hdidwania.github.io",
  repositoryUrl: "https://github.com/hdidwania/hdidwania.github.io",
  githubUrl: "https://github.com/hdidwania",
  linkedInUrl: "https://www.linkedin.com/in/himansu-didwania/",
  twitterUrl: "https://x.com/hdidwania1997",
  email: "hdidwania1997@gmail.com",
  location: "Bengaluru, India",
  ogImage: "/images/og-luthier.svg",
  lastUpdated: "2026-07-17",
  nav: [
    { label: "Work", href: "/work/", section: "work", feature: "work" },
    {
      label: "Projects",
      href: "/projects/",
      section: "projects",
      feature: "projects",
    },
    {
      label: "Writing",
      href: "/writing/",
      section: "writing",
      feature: "writing",
    },
    { label: "Studio", href: "/studio/", section: "studio", feature: "studio" },
    { label: "About", href: "/about/", section: "about" },
  ] satisfies Array<{
    label: string;
    href: string;
    section: string;
    feature?: FeatureKey;
  }>,
  footerNav: [
    { label: "Now", href: "/now/", feature: "now" },
    { label: "Contact", href: "/contact/", feature: "contact" },
    { label: "Archive", href: "/archive/", feature: "archive" },
    { label: "RSS", href: "/rss.xml", feature: "rss" },
    { label: "Colophon", href: "/colophon/" },
  ] satisfies Array<{ label: string; href: string; feature?: FeatureKey }>,
};
