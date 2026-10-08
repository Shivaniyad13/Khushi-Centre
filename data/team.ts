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

// ---------------- Patrons & Advisers ----------------

export type Patron = {
  name: string;
  role?: string;
};

export const patrons: Patron[] = [
  {
    name: "Pujya Swamy Gaubhakt Hari Ji Maharaj",
    // role: "Patron",
  },
  {
    name: "Pujya Swamy Shri Atmanand Giri Ji Maharaj",
    // role: "Patron",
  },
  {
    name: "Maj Gen (Retd) Ian Cardozo",
    // role: "Patron",
  },
  {
    name: "Dr Bhure Lal IAS (Retd)",
    // role: "Patron",
  },

  {
    name: "Dr Harsh Vardhan",
     role: "Former Minister, Govt. of India & Former ED, WHO",
  },
  {
    name: "Dr Jigme Tapka IFS (Retd)",
    // role: "Patron",
  },
  
  {
    name: "Prof T P Singh",
    role: "Former Head, Dept. of Biophysics, AIIMS Delhi",
  },

  // ---------------- Advisors & Former Presidents ----------------
  {
    name: "Prof Ashok Jaryal",
    role: "Physiologist · 2008–12",
  },
  {
    name: "Prof Basu Dev Bannerjee",
    role: "Biochemist · 2012–16",
  },
  {
    name: "Prof Rashmi Mathur",
    role: "Physiologist · 2016–20",
  },
  {
    name: "Dr Anurag Srivastava",
    role: "Surgeon · 2020–24",
  },
];

// ---------------- Advisors & Former Presidents ----------------

export const formerPresidents: Patron[] = [
  {
    name: "Prof Ashok Jaryal",
    role: "Physiologist · 2008–12",
  },
  {
    name: "Prof Basu Dev Bannerjee",
    role: "Biochemist · 2012–16",
  },
  {
    name: "Prof Rashmi Mathur",
    role: "Physiologist · 2016–20",
  },
  {
    name: "Dr Anurag Srivastava",
    role: "Surgeon · 2020–24",
  },
];

// ---------------- Executive Board Members ----------------

export const leadership: Leader[] = [

  {
    name: "Puja Kapil Mishra",
    role: "President",
    image: "/images/team/2.png",
  },
  {
    name: "Dr. Anurag Srivastava",
    role: "Chair man",
    image: "/images/team/11.jpg",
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

   {
    name: "",
    role: "Treasurer",
    image: "/images/",
  },
];

// ---------------- Staff & Co-ordinators ----------------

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
  {
    name: "Rohit Rawat",
    image: "/images/team/6.png",
  },
  {
    name: "Umesh Kumar",
    image: "/images/team/7.png",
  },
  {
    name: "Anand Kumar",
    image: "/images/team/8.png",
  },
];

// ---------------- Programme-wise teams ----------------
// Har programme ke members yahan add karo.
// Image path: /images/team/<programme>-<n>.jpg
// (ya jo bhi image path rakhna ho)

export const programmeTeams: ProgrammeTeam[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    cover: "/images/team/11.jpg",
    members: [],
  },

 

  {
    slug: "disaster",
    title: "Disaster",
    cover: "/images/team/14.jpeg",
    members: [],
  },
  {
    slug: "sustainability",
    title: "Sustainability",
    cover: "/images/team/1.png",
    members: [],
  },
   {
    slug: "agriculture",
    title: "Agriculture",
    cover: "/images/team/13.jpeg",
    members: [],
  },
  {
    slug: "education",
    title: "Education",
    cover: "/images/team/4.png",
    members: [],
  },

  {
    slug: "livestock",
    title: "Livestock",
    // cover: "/images/team/15.jpeg",
    members: [],
  },

  
];