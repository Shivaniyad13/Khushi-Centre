export const siteConfig = {
  name: "Khushi Centre for Rehabilitation & Research",

  logo: {
    src: "/images/logo-transparent.png",
    alt: "Khushi Centre for Rehabilitation & Research",
    width: 200,
    height: 60,
  },

  topBar: {
    phone: "+91-9217396124",
    email: "admin@khushicentre.in",

    office: "GRS India Group, B-14, Sector 64, Noida",

    socials: [
      { label: "Facebook", href: "https://www.facebook.com/KhushiCentreForRehabilitationResearch/", icon: "facebook" as const },
      { label: "Instagram", href: "https://www.instagram.com/khushicentre2008", icon: "instagram" as const },
      { label: "YouTube", href: "https://youtube.com/@khushicentre", icon: "youtube" as const },
      { label: "Twitter", href: "https://x.com/", icon: "twitter" as const },
    ],
  },

  nav: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "About",
      href: "/about-us",
      children: [
        { label: "Our Team", href: "/our-team" },
        { label: "Articles", href: "/Articles" },
      ],
    },
    {
      label: "Our Programme",
      href: "/our-programme",
      children: [
        { label: "All Programmes", href: "/our-programme" },
        { label: "Healthcare", href: "/our-programme/healthcare" },
        { label: "Education", href: "/our-programme/education" },
        { label: "Agriculture", href: "/our-programme/agriculture" },
        { label: "Livestock", href: "/our-programme/livestock" },
        { label: "Disaster", href: "/our-programme/disaster" },
        { label: "Sustainability", href: "/our-programme/sustainability" },
      ],
    },
    {
      label: "Gallery",
      href: "/gallery",                 // 👈 parent link (optional landing page)
      children: [
        { label: "Images", href: "/gallery" },
        { label: "Videos", href: "/gallery/videos" },
        { label: "News", href: "/gallery/news" },
      ],
    },
    {
      label: "Contact",
      href: "/contact-us",
      children: [
        { label: "Contact Us", href: "/contact-us" },
        { label: "Our Partners", href: "/our-partners" },
      ],
    },
    {
      label: "Campaign",
      href: "/campaign",
      highlight: true,           // 👈 isse button jaisa highlight hoga
    },
  ] as {
    label: string;
    href: string;
    highlight?: boolean;         // 👈 type me add kiya
    children?: {
      label: string;
      href: string;
    }[];
  }[],

  donate: {
    label: "Support Us",
    href: "https://support.khushicentre.in",
  },
};