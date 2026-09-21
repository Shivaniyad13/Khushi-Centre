export const siteConfig = {
  name: "Khushi Centre for Rehabilitation & Research",
  logo: {
    src: "/images/logo.png",
    alt: "Khushi Centre for Rehabilitation & Research",
    width: 200,
    height: 60,
  },
  topBar: {
    phone: "+91-9217396124",
    email: "admin@khushicentre.in",
   
    address: "65/4/2, Sant Kirandass Ashram, Jaunti, Kanjhawala–Qutubgarh Road, New Delhi – 110081, India",
    socials: [
      { label: "Facebook", href: "https://www.facebook.com/KhushiCentreForRehabilitationResearch/", icon: "facebook" as const },
      { label: "Instagram", href: "https://www.instagram.com/khushicentre2008", icon: "instagram" as const },
      { label: "YouTube", href: "https://youtube.com/@khushicentre", icon: "youtube" as const },
      { label: "Twitter", href: "https://x.com/", icon: "twitter" as const },
    ],
  },
  nav: [
    { label: "Home", href: "/" },
    {
      label: "About us",
      href: "/about-us",
      children: [
        { label: "About Khushi Centre", href: "/about-us" },
        { label: "Our Team", href: "/our-team" },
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
      href: "/gallery",
      children: [
        { label: "Images", href: "/gallery" },
        { label: "Videos", href: "/gallery/videos" },
        { label: "News", href: "/gallery/news" },
      ],
    },
    { label: "Contact Us", href: "/contact-us" },
    { label: "Campaign", href: "/campaign" },
  ] as {
    label: string;
    href: string;
    children?: { label: string; href: string }[];
  }[],
  donate: { label: "Donate Now", href: "/donate-now" },
};