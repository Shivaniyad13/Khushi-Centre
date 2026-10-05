export type Leader = {
  name: string;
  role: string;
  image: string;
};

export type TeamMember = {
  name: string;
  image: string;
  role?: string;
};

export type ProgrammeTeamMember = {
  name: string;
  role?: string;
  image?: string;
};

export type ProgrammeTeam = {
  slug: string;
  title: string;
  cover?: string; // group / lead photo for the team card
  members: ProgrammeTeamMember[];
};

export const leadership: Leader[] = [
  {
    name: "Puja Kapil Mishra",
    role: "President",
    image: "/images/team/2.png",
  },
  {
    name: "Raj Kapoor",
    role: "CEO",
    image: "/images/team/12.png",
  },
  {
    name: "Saket Mani Trivedi",
    role: "Founder & Managing Trustee",
    image: "/images/team/1.png",
  },
  {
    name: "Renu Kulshrestha",
    role: "Executive Director",
    image: "/images/team/3.png",
  },
  {
    name: "Mandvi Kumari",
    role: "Secretary General",
    image: "/images/team/4.png",
  },
  {
    name: "Mukta Sharma",
    role: "Member Secretary",
    image: "/images/team/10.png",
  },
];

export const teamMembers: TeamMember[] = [

   {
    name: "Kritika Singh",
    role: "HR Head / Admin",
    image: "/images/team/5.png",
  },
  {
    name: "Shivani Yadav",
    role: "Project Coordinator",
    image: "/images/team/9.jpg",
  },
 
  { name: "Rohit Rawat", image: "/images/team/6.png" },
  { name: "Umesh Kumar", image: "/images/team/7.png" },
  { name: "Anand Kumar", image: "/images/team/8.png" },
];

// ---------------- Programme-wise teams ----------------
// Har programme ke members yahan add karo.
// Image path: /images/team/<programme>-<n>.jpg  (ya jo bhi rakhna ho)
export const programmeTeams: ProgrammeTeam[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    cover: "/images/team/11.jpg",
    members: [
      // {
      //   name: "Dr. A. Sharma",
      //   role: "Programme Lead",
      //   image: "/images/team/healthcare-1.jpg",
      // },
    ],
  },
  {
    slug: "education",
    title: "Education",
    // cover: "/images/team/education-team.jpg",
    members: [],
  },
  {
    slug: "agriculture",
    title: "Agriculture",
    // cover: "/images/team/agriculture-team.jpg",
    members: [],
  },
  {
    slug: "livestock",
    title: "Livestock",
    // cover: "/images/team/livestock-team.jpg",
    members: [],
  },
  {
    slug: "disaster",
    title: "Disaster",
    // cover: "/images/team/disaster-team.jpg",
    members: [],
  },
  {
    slug: "sustainability",
    title: "Sustainability",
    // cover: "/images/team/sustainability-team.jpg",
    members: [],
  },
];