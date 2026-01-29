// src/content/site.ts
export type SiteNavItem = {
  label: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  tagline: string;
  description: string;
  url: string;
  locale: string;
  author: {
    name: string;
    email?: string;
    url?: string;
    socials?: {
      x?: string;
      github?: string;
      linkedin?: string;
    };
  };
  nav: SiteNavItem[];
  seo: {
    ogImage?: string;
    robots: string;
    themeColor: string;
  };
};

export const site: SiteConfig = {
  name: "Slippi Krystal",
  tagline: "Slippi data like you've seen it 👀",
  description:
    "A place for the melee community to share data and engage with melee trends",
  url: import.meta.env.SITE_URL ?? "https://slippikrystal.gg",
  locale: "en",
  author: {
    name: "Pearce Odegard",
    email: "foo@bar.com",
    url: "",
    socials: {
      github: "https://github.com/podegard89",
      linkedin: "https://www.linkedin.com/in/pearce-odegard/",
    },
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Legal", href: "/legal" },
  ],
  seo: {
    ogImage: "/images/og/og-default.jpg",
    robots: "index,follow",
    themeColor: "#fbfbf9",
  },
};
