import { ExperienceItem } from "../data/experience";

export function sortExperience(data: ExperienceItem[]) {
  return [...data].sort((a, b) => {
    const aYear = a.endYear ?? a.startYear;
    const bYear = b.endYear ?? b.startYear;

    return bYear - aYear;
  });
}