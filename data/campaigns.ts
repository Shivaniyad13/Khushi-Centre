export type Campaign = {
  slug: string;
  title: string;
  year: string;
  shortDesc: string;
  description: string;
  image: string;
  externalLink?: string;
  registrationLink?: string;
  status: "ongoing" | "past"; // 👈 naya field
};

export const campaigns: Campaign[] = [
  // ================= ONGOING / UPCOMING (Top 3) =================
  {
    slug: "cancer-mukt-bharat-abhiyan",
    title: "Cancer Mukt Delhi University Abhiyan",
    year: "31 October 2026",
    shortDesc:
      "Join us at the University of Delhi for the Cancer Mukt Delhi University Abhiyan. Scan the QR code or register online.",
    description:
      "Join the Cancer Mukt Delhi University Abhiyan on Saturday, 31 October 2026, from 2:30 PM to 5:30 PM at Dr. B. R. Ambedkar Auditorium, Department of Social Work, University of Delhi, North Campus, New Delhi. Register by scanning the QR code on the event banner or using the online registration link.",
    image: "/images/campaigns/banner_final_marking_edited.png",
    externalLink: "https://cmba.in/",
    registrationLink:
      "https://docs.google.com/forms/d/e/1FAIpQLSdQ8wrh2SRpPUxF6GOginPFVeSPIDeIoiNq8trduB5IOPAmJw/viewform?usp=header",
    status: "ongoing",
  },
  {
    slug: "Mission Bharat",
    title: "Mission Bharat",
    year: "",
    shortDesc: "A Coalition Initiative For VIKSIT BHARAT 2047",
    description:
      "  Mission Bharat brings together individuals, civil society organisations, educational institutions, research laboratories, industry, entrepreneurs, public institutions and development partners to contribute collectively to India's journey towards Viksit Bharat 2047 — rooted in Rashtra Nirman, Innovation, Prosperity and Jan Bhagidari",
    image: "/images/campaigns/mission-bharat.png",
    externalLink: "https://missionbharat.org/",
    status: "ongoing",
  },

  {
    slug: "panchgavya-se-panchparivartan",
    title: "Panchgavya Se Panchparivartan",
    year: "",
    shortDesc: "Honouring tradition. Inspiring innovation. Transforming tomorrow.",
    description:
      "Panchgavya Se Panchparivartan is a social-impact and sustainability movement inspired by India's timeless bio-knowledge system. It connects ancient ecological understanding with modern scientific thinking, green technology, and community-led innovation.",
    image: "/images/campaigns/campaign-panchgavy.png",
    externalLink: "https://gauvigyan.in/",
    status: "ongoing",
  },

  // ================= PAST CAMPAIGNS =================
  {
    slug: "bharat-against-corruption-2013",
    title: "Bharat Against Corruption",
    year: "2013",
    shortDesc: "A movement against corruption and for transparent governance.",
    description:
      "Bharat Against Corruption is a civil society movement demanding a strong Lokpal and Lokayukta, and an end to corruption in public life. We mobilise citizens, conduct awareness campaigns, and advocate for systemic reforms.",
    image: "/images/campaigns/campaign-anti-corruption.jpg",
    status: "past",
  },
  {
    slug: "sampoorn-bharat-yatra-2018",
    title: "Sampoorn Bharat Yatra",
    year: "2018",
    shortDesc: "For peace, prosperity, and resilience across Bharat.",
    description:
      "Sampoorn Bharat Yatra was a nationwide journey for peace, prosperity, and resilience. The yatra connected communities, spread awareness about social issues, and promoted unity in diversity.",
    image: "/images/campaigns/campaign-sampoorn-bharat.jpg",
    status: "past",
  },
  {
    slug: "green-ribbon-campaign-2011",
    title: "Green Ribbon Campaign",
    year: "2011",
    shortDesc: "For mental health awareness and orientation.",
    description:
      "The Green Ribbon Campaign is dedicated to mental health awareness and orientation. We work to reduce stigma, promote mental well-being, and provide support to those affected by mental health challenges.",
    image: "/images/campaigns/campaign-green-ribbon.avif",
    status: "past",
  },
  {
    slug: "kushak-bakula-rinpoche-yatra-2017",
    title: "Kushak Bakula Rinpoche Yatra",
    year: "2017",
    shortDesc: "Nagpur to Leh — a journey of compassion and service.",
    description:
      "The Kushak Bakula Rinpoche Yatra from Nagpur to Leh was a spiritual and humanitarian journey, spreading the message of compassion, service, and communal harmony across the Himalayas.",
    image: "/images/campaigns/Kushak Bakula.png",
    status: "past",
  },
  {
    slug: "swach-bharat-mission-2014",
    title: "Swach Bharat Mission",
    year: "2014",
    shortDesc: "Cleanliness, sanitation, and hygiene for all.",
    description:
      "Swach Bharat Mission is a nationwide cleanliness and sanitation campaign. We organise cleanliness drives, build awareness about hygiene, and promote sustainable waste management practices.",
    image: "/images/campaigns/campaign-swach-bharat.jpg",
    status: "past",
  },
  {
    slug: "buy-back-environment-2012",
    title: "Buy Back Environment",
    year: "2012",
    shortDesc:
      "For environmental health hazards and restoration of degraded ecosystems.",
    description:
      "Buy Back Environment focuses on environmental health hazards and the protection and restoration of degraded ecosystems. We work on afforestation, waste management, and community-led environmental action.",
    image: "/images/campaigns/campaign-buy-back-environment.png",
    externalLink: "https://www.youtube.com/watch?v=f2PDI0qISBc&time_continue=2&source_ve_path=NzY3NTg&embeds_referring_euri=http%3A%2F%2Flocalhost%3A3000%2F",

    status: "past",
  },
  {
    slug: "smiling-borders-2010",
    title: "Smiling Borders",
    year: "2010",
    shortDesc:
      "To know your international borders and mitigate community challenges.",
    description:
      "Smiling Borders is an initiative to know India's international borders and mitigate the challenges faced by border communities. We work on education, healthcare, and livelihood support in border areas.",
    image: "/images/campaigns/campaign-smiling-borders.png",
    status: "past",
  },
  {
    slug: "swasth-bachpan-swasth-bhavishya Abhiyan-2008",
    title: "Swasth Bachpan Swasth Bhavishya Abhiyan",
    year: "2008",
    shortDesc: "Healthy children for a resilient and prosperous nation.",
    description:
      "Swasth Bachpan Swasth Bhavishya Abhiyan is a nationwide campaign ensuring that every child enjoys a healthy childhood and a brighter future. It focuses on preventive healthcare, nutrition awareness, hygiene education, and community participation.",
    image: "/images/campaigns/campaign-swasth-bachpan.png",
    status: "past",
  },
  {
    slug: "feed-india-campaign-2009",
    title: "Feed India Campaign",
    year: "2009",
    shortDesc: "Food for a healthy Bharat.",
    description:
      "Feed India Campaign is a food security initiative that works to end hunger and malnutrition. We distribute food supplies, organise community kitchens, and promote sustainable food systems.",
    image: "/images/campaigns/campaign-feed-india.png",
    status: "past",
  },
];