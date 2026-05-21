import { getAllExperiences } from "./timelineSort";

export function getYearlyStats() {
  const data = getAllExperiences();

  const stats: Record<number, number> = {};

  data.forEach((item) => {
    const year = item.endYear ?? item.startYear;

    stats[year] = (stats[year] || 0) + 1;
  });

  return Object.entries(stats)
    .map(([year, count]) => ({
      year: Number(year),
      count,
    }))
    .sort((a, b) => a.year - b.year);
}