export type ExperienceItem = {
  title: string;
  organization: string;
  startYear: number;
  endYear?: number;
  description: string;
  skills: string[];
};

/* =========================
   PROFESSIONAL EXPERIENCE
========================= */

export const professionalExperience: ExperienceItem[] = [
    {
    title: "Daayitwa Nepal Public Policy Fellowship, 2026",
    organization: "Daayitwa | Ministry of Agriculture, Forest, and Environment",
    startYear: 2026,
    endYear: 2026,
    description:
      "Conducted policy research on Operational Conditions and Key Issues of Cold Storage Facilities in Nepal, assessing infrastructure, investment, operating costs, governance, institutional coordination, and farmer access through quantitative and qualitative analysis.",
    skills: [
      "Policy Research",
      "Agricultural Economics",
      "Cold Chain Analysis",
      "QGIS",
      "Quantitative Analysis",
      "Qualitative Research",
      "Public Policy Analysis",
    ],
  },
  {
    title: "Agricultural Internship",
    organization: "Ramat Negev International Training Center, Israel",
    startYear: 2023,
    endYear: 2023,
    description:
      "Hands-on training in modern agricultural systems, irrigation techniques, and farm management practices.",
    skills: ["Agriculture Systems", "Field Training", "International Exposure"],
  },
  {
    title: "Agricultural Internship",
    organization: "Agriculture Development Office (ADO), Dolpa",
    startYear: 2023,
    endYear: 2023,
    description:
      "Worked on rural agricultural development programs and field-level implementation activities.",
    skills: ["Rural Development", "Field Research", "Public Sector"],
  },
  {
    title: "Instructor",
    organization: "Annapurna Polytechnic Institute (CTEVT)",
    startYear: 2025,
    endYear: 2026,
    description:
      "Engaged in academic coordination, instruction, and institutional support for technical education programs.",
    skills: ["Education", "Administration", "Coordination"],
  },
  {
    title: "Education & Outreach Officer",
    organization: "Fame International Education",
    startYear: 2019,
    endYear: 2022,
    description:
      "Supported student counseling, academic guidance, and institutional outreach programs.",
    skills: ["Student Guidance", "Communication", "Education Sector"],
  },
];

/* =========================
   LEADERSHIP EXPERIENCE
========================= */

export const leadershipExperience: ExperienceItem[] = [
  {
    title: "UPG Champion",
    organization: "United People Global (UPG)",
    startYear: 2024,
    description:
      "Selected as a global youth leader and participated in sustainability-focused leadership development programs.",
    skills: ["Global Leadership", "Sustainability", "Youth Impact"],
  },
  {
    title: "Quality Board Exchange Coordinator",
    organization: "IAAS Nepal (LC Puranchaur)",
    startYear: 2021,
    endYear: 2022,
    description:
      "Coordinated agricultural student exchange programs and institutional activities at local committee level.",
    skills: ["Coordination", "Institution Building", "Networking"],
  },
  {
    title: "Member",
    organization: "NYCA (Nepalese Youth for Climate Action)",
    startYear: 2021,
    endYear: 2022,
    description:
      "Participated in youth-led climate action initiatives and environmental awareness programs.",
    skills: ["Youth Engagement", "Leadership", "Climate Action"],
  },
  {
    title: "Crisis Coordination Support",
    organization: "Nepali Student Evacuation (Israel Crisis)",
    startYear: 2023,
    description:
      "Assisted coordination between students, embassy, and government bodies during emergency evacuation efforts.",
    skills: ["Crisis Management", "Communication", "International Coordination"],
  },
  {
    title: "Executive Secretary",
    organization: "Cleanliness Child Club",
    startYear: 2013,
    endYear: 2015,
    description:
      "Led community-driven environmental initiatives promoting cleanliness and plastic-free awareness.",
    skills: ["Environmental Leadership", "Community Mobilization"],
  },
];

/* =========================
   RESEARCH EXPERIENCE
========================= */

export const researchExperience: ExperienceItem[] = [
  {
    title:
      "Indigenous Knowledge & Conservation Strategies (Magar Community, Dolpa)",
    organization: "Agriculture and Forestry University",
    startYear: 2024,
    description:
      "Studied traditional agricultural knowledge systems and conservation practices among indigenous communities in Nepal.",
    skills: ["Field Research", "Ethnography", "Agricultural Systems"],
  },
  {
    title:
      "Value Chain Analysis of Apis cerana & Apis mellifera in Central Nepal",
    organization: "Academic Research",
    startYear: 2026,
    description:
      "Analyzed profitability, production systems, and market value chains of native and introduced honeybee species in Nepal.",
    skills: ["Value Chain Analysis", "Agricultural Economics", "Beekeeping Systems"],
  },
];

/* =========================
   PUBLICATIONS
========================= */

export const publicationExperience: ExperienceItem[] = [
  {
    title:
      "International Conference on Ecological Impact on Agriculture, Business and Technology",
    organization: "Agriculture and Forestry University",
    startYear: 2024,
    description:
      "Presented research on ecological systems and their relationship with agriculture, business, and technology.",
    skills: ["Research Presentation", "Academic Writing", "Interdisciplinary Analysis"],
  },
  {
    title: "Youth Scientist Conference",
    organization: "Mid-Western University",
    startYear: 2024,
    description:
      "Presented research on indigenous agricultural knowledge and conservation strategies in Dolpa, Nepal.",
    skills: ["Research Presentation", "Public Speaking", "Academic Communication"],
  },
];