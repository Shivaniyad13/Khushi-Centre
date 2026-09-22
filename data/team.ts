export type Leader = {
  name: string;
  role: string;
  image: string;
};

export type TeamMember = {
  name: string;
  image: string;
};

export const leadership: Leader[] = [
  {
    name: "Saket Mani Trivedi",
    role: "Founder & Managing Trustee",
    image: "/images/team/1.png",
  },
  {
    name: "Puja Kapil Mishra",
    role: "President",
    image: "/images/team/2.png",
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
    name: "Kritika Singh",
    role: "HR Head / Admin",
    image: "/images/team/5.png",
  },
   {
    name: "Shivani Yadav",
    role: "Project Coordinator ",
    image: "/images/team/9.jpg",
  },
];

export const teamMembers: TeamMember[] = [
  { name: "Rohit Rawat", image: "/images/team/6.png" },
  { name: "Umesh Kumar", image: "/images/team/7.png" },
  { name: "Anand Kumar", image: "/images/team/8.png" },
];