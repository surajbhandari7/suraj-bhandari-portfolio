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
 * Uses endYear if exists, otherwise startYear
 */
export function sortByLatest<T extends ExperienceItem>(data: T[]): T[] {
  return [...data].sort((a, b) => {
    const aYear = a.endYear ?? a.startYear;
    const bYear = b.endYear ?? b.startYear;

    return bYear - aYear;
  });
}