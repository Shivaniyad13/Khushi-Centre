export type Leader = {
  name: string;
  role: string;
  education?: string;
  image: string;
};

export type TeamMember = {
  name: string;
  image: string;
  role?: string;
  education?: string;
};

export type ProgrammeTeamMember = {
  name: string;
  role?: string;
  education?: string;
  image?: string;
};

export type ProgrammeTeam = {
  slug: string;
  title: string;
  cover?: string;
  members: ProgrammeTeamMember[];
};

// ---------------- Patrons & Advisers ----------------

export type Patron = {
  name: string;
  role?: string;
  education?: string;
};

export const patrons: Patron[] = [
  { name: "Pujya Swamy Gaubhakt Hari Ji Maharaj" },
  { name: "Pujya Swamy Shri Atmanand Giri Ji Maharaj" },
  { name: "Maj Gen (Retd) Ian Cardozo" },
  { name: "Dr Bhure Lal IAS (Retd)" },
  {
    name: "Dr Harsh Vardhan",
    role: "Former Minister, Govt. of India & Former ED, WHO",
    education: "MBBS, MS (ENT)",
  },
  { name: "Dr Jigme Tapka IFS (Retd)" },
  {
    name: "Prof T P Singh",
    role: "Former Head, Dept. of Biophysics, AIIMS Delhi",
  },
  { name: "Prof Ashok Jaryal", role: "Physiologist · 2008–12" },
  { name: "Prof Basu Dev Bannerjee", role: "Biochemist · 2012–16" },
  { name: "Prof Rashmi Mathur", role: "Physiologist · 2016–20" },
  { name: "Dr Anurag Srivastava", role: "Surgeon · 2020–24" },
];

// ---------------- Former Presidents ----------------

export const formerPresidents: Patron[] = [
  { name: "Prof Ashok Jaryal", role: "Physiologist · 2008–12" },
  { name: "Prof Basu Dev Bannerjee", role: "Biochemist · 2012–16" },
  { name: "Prof Rashmi Mathur", role: "Physiologist · 2016–20" },
  { name: "Dr Anurag Srivastava", role: "Surgeon · 2020–24" },
];

// ---------------- Executive Board Members ----------------

export const leadership: Leader[] = [
  {
    name: "Dr. Anurag Srivastava",
    role: "Chairman, Professor & Head Department of Surgical Disciplines - AIIMS, Delhi ",
    education: "PhD (Cardiff), MPH (UNC-Chapel Hill), FRCS (Edin.), MS",
    image: "/images/team/11.jpg",
  },
  {
    name: "Puja Kapil Mishra",
    role: "President",
    image: "/images/team/2.png",
  },

  {
    name: " Adv. Raj Kapoor",
    role: "CEO",
    education: "LL.B.",
    image: "/images/team/12.png",
  },
  {
    name: "Saket Mani Trivedi",
    role: "Founder",
    education: " Ph.D., Scientist",
    image: "/images/team/1.png",
  },
  {
    name: " Dr. Renu Kulshrestha",
    role: "Executive Director",
    education: "Ph.D, M.Sc",
    image: "/images/team/3.png",
  },
  {
    name: "Mandvi Kumari",
    role: "Secretary General",
    education: "M.Ed., MA",
    image: "/images/team/4.png",
  },
  {
    name: "Mukta Sharma",
    role: "Treasurer",
    education: "PG Diploma in Biotechnology, PG Diploma in Bioinformatics",
    image: "/images/team/10.png",
  },
  {
    name: " Dr. Vaidya Nandini Bhojraj",
    education: "M.D. (Ayurveda)",
    role: "Member Secretary",
    image: "/images/team/16.png",
  },
];

// ---------------- Staff & Co-ordinators ----------------

export const teamMembers: TeamMember[] = [
  {
    name: "Kritika Singh",
    role: "HR Head / Admin",
    education: "M.Pharm.",
    image: "/images/team/5.png",
  },
  {
    name: "Shivani Yadav",
    role: "Project Coordinator",
    education: "B.Tech. (CSE)",
    image: "/images/team/9.jpg",
  },
  {
    name: "Rohit Rawat",
    image: "/images/team/6.png",
    education: "M.Sc. (IT)",
  },
  {
    name: "Umesh Kumar",
    image: "/images/team/7.png",
  },
  {
    name: "Daya Shankar Parashar",
    image: "/images/team/17.png",
  },

  {
    name: "Vinod Chaubey",
    image: "/images/team/18.png",
  },
];

// ---------------- Programme-wise teams ----------------

export const programmeTeams: ProgrammeTeam[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    cover: "/images/team/11.jpg",
    members: [
      {
        name: "Dr. Anurag Srivastava",
        role: "Professor & Head, Dept. of Surgical Disciplines, AIIMS, Delhi",
        education: "PhD (Cardiff), MPH (UNC-Chapel Hill), FRCS (Edin.), MS",
        image: "/images/team/11.jpg",
      },
    ],
  },
  {
    slug: "disaster",
    title: "Disaster",
    cover: "/images/team/14.jpeg",
    members: [
      {
        name: "Vinod Kumar",
        // role: "Programme Head – Disaster Response",
        education: "M.Tech. (Mechanical Engineering), MBA (HR), M.Sc. (Defence and Strategy Studies), Fellowship of the Institution of Engineers.",
        image: "/images/team/14.jpeg",
      },
    ],
  },

  {
    slug: "sustainability",
    title: "Sustainability",
    cover: "/images/team/1.png",
    members: [
      {
        name: "Saket Mani Trivedi",
        // role: "Founder",
        education: " Ph.D., Scientist",
        image: "/images/team/1.png",
      },
    ],
  },
  {
    slug: "agriculture",
    title: "Agriculture",
    cover: "/images/team/13.jpeg",
    members: [
      {
        name: "Abhinay Sharma",
        education: "PhD in Life Sciences",
        image: "/images/team/13.jpeg",
      },
    ],
  },
  {
    slug: "education",
    title: "Education",
    cover: "/images/team/10.png",
    members: [
      {
        name: "Mukta Sharma",
        // role: "Treasurer",
        education: "PG Diploma in Biotechnology, PG Diploma in Bioinformatics",
        image: "/images/team/10.png",
      },
    ],
  },
  {
    slug: "livestock",
    title: "Livestock",
    cover: "/images/team/16.png",
    members: [
      {

        name: " Dr. Vaidya Nandini Bhojraj",
        education: "M.D. (Ayurveda)",
        // role: "Member Secretary",
        image: "/images/team/16.png",
      },
    ],
  },
];