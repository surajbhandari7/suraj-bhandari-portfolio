import {
  professionalExperience,
  leadershipExperience,
  researchExperience,
  publicationExperience,
} from "@/app/data/experience";

export type ExperienceItem = {
  title: string;
  organization: string;
  startYear: number;
  endYear?: number;
  description: string;
  skills: string[];
};

/**
 * Sort newest first automatically
 */
export function sortByLatest<T extends ExperienceItem>(data: T[]): T[] {
  return [...data].sort((a, b) => {
    const aYear = a.endYear ?? a.startYear;
    const bYear = b.endYear ?? b.startYear;

    return bYear - aYear;
  });
}

/**
 * Merge all experience categories
 */
export function getAllExperiences(): ExperienceItem[] {
  return [
    ...professionalExperience,
    ...leadershipExperience,
    ...researchExperience,
    ...publicationExperience,
  ];
}