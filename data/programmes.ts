export type Programme = {
  slug: string;
  title: string;
  img: string;
  shortDesc: string;
  desc: string;
  points: string[];
};

export const programmes: Programme[] = [
  {
    slug: "healthcare",
    title: "Healthcare",
    img: "/images/programme-health.jpg",
    shortDesc:
      "Preventive care, mental health support, and community wellness programs.",
    desc: "We believe Healthcare is a fundamental right that nurtures not just the body, but the mind, soul and community as well. Diseases like Cancer and Communicable disease affects millions of lives, often going undiagnosed and undetected due to lack of awareness and access. Our comprehensive healthcare initiatives focus on Physical wellness through preventive care and essential medical services, Emotional well-being through mental health support and counseling, and Societal or community health by addressing the social determinants of health.",
    points: [
      "Preventive care & medical services",
      "Mental health support",
      "Community health programs",
    ],
  },
  {
    slug: "education",
    title: "Education",
    img: "/images/programme-education.jpg",
    shortDesc:
      "Non-formal education, awareness campaigns, and life-skills training.",
    desc: "Timely intervention is a powerful tool not just in health, but in preventing the environmental health hazards that threatens the communities. We believe that education is the foundation for lasting change—when people are informed, they make better decisions, not only for their health but for their families, neighborhoods, and futures. That's why we prioritize community education by non-formal education, training and sensitizing communities about environment health hazards that goes beyond illness.",
    points: [
      "Non-formal education",
      "Awareness campaigns",
      "Life knowledge covering hygiene, nutrition, mental well-being",
    ],
  },
  {
    slug: "agriculture",
    title: "Agriculture",
    img: "/images/programme-agriculture.jpg",
    shortDesc:
      "Natural farming, seed preservation, and sustainable agriculture practices.",
    desc: "Farming is the main source of earning in villages. We promote eco-friendly and sustainable agricultural practices through natural farming, use of bio-fertilizers, water saving methods, and soil care. We focus on eco-friendly techniques that not only increase yields but also protect the environment and ensure long-term productivity. We highly support seed preservation, water conservation, and community-based farming models that strengthen local food systems.",
    points: ["Natural farming", "Seed preservation", "Horticulture & floriculture"],
  },
  {
    slug: "livestock",
    title: "Livestock",
    img: "/images/programme-livestock.jpg",
    shortDesc:
      "Gauvigyan Anusandhan, Panchgavya promotion, and native breed protection.",
    desc: "We recognize the immense ecological, economic, and cultural value of desi Gay in rural life. Our focus goes beyond animal care—we promote Gauvigyan Anusandhan to revive and integrate traditional knowledge systems that support health, agriculture, and sustainable living. Our central approach is the promotion of Panchgavya—a combination of five sacred products from the cow that are milk, curd, ghee, urine, and dung.",
    points: [
      "Gauvigyan Anusandhan",
      "Panchgavya promotion",
      "Protection of native breeds",
    ],
  },
  {
    slug: "disaster",
    title: "Disaster",
    img: "/images/programme-disaster.jpg",
    shortDesc:
      "Emergency aid and long-term rehabilitation for affected communities.",
    desc: "Our dedicated team works tirelessly on the ground to provide emergency aid, including food, clean water, medical supplies, clothing, and temporary shelter. We also focus on long-term rehabilitation, helping families rebuild their lives and communities regain stability.",
    points: ["Emergency aid", "Long-term rehabilitation", "Community stability"],
  },
  {
    slug: "sustainability",
    title: "Sustainability",
    img: "/images/programme-sustainability.jpg",
    shortDesc:
      "Sustainable practices that protect the environment long-term.",
    desc: "True impact is not just about immediate relief—it's about creating solutions that last. We focus on sustainable practices that protect the environment and ensure long-term productivity.",
    points: [
      "Sustainable practices",
      "Environmental protection",
      "Long-term productivity",
    ],
  },
];