export type ProjectItem = {
  title: string;
  category: string;
  role: string;
  startYear: number;
  endYear?: number;

  impact: string;
  description: string;

  timeline: string[];
  locations: string[];
  gallery: string[];
};

export const projects: ProjectItem[] = [
  {
    title: "Plastic-Free Ward Initiative",
    category: "Environmental Leadership",
    role: "Founder / Coordinator",
    startYear: 2015,
    endYear: 2016,

    impact: "First plastic-free village model in Nepal",
    description:
      "Community-driven environmental transformation focusing on waste reduction and sustainability systems.",

    timeline: [
      "Community mobilization",
      "Awareness campaigns",
      "Waste segregation system",
      "Plastic reduction enforcement",
      "Model village declaration",
    ],

    locations: ["Serachaur, Nepal"],

    gallery: [
  "/projects/plastic1.jpg",
  "/projects/plastic2.jpg",
  "/projects/plastic3.jpg",
],
  },

  {
    title: "Evacuation of 254 Nepali Students (Israel Crisis)",
    category: "Crisis Leadership",
    role: "Coordination Lead",
    startYear: 2023,

    impact: "Coordinated safe evacuation during conflict situation",
    description:
      "Managed communication between students, embassy, and government during emergency evacuation efforts.",

    timeline: [
      "Crisis detection",
      "Student mapping",
      "Embassy coordination",
      "Government communication",
      "Evacuation execution",
    ],

    locations: ["Israel", "Kadesh Barnea", "Tel Aviv", "Nepal Embassy Israel"],

    gallery: [
  "/projects/israel1.png",
  "/projects/israel2.jpg",
],
  },
];