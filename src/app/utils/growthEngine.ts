import { getAllExperiences } from "./timelineEngine";

/* =========================
   COUNT EXPERIENCES BY YEAR
========================= */

export function getYearlyStats() {
  const data = getAllExperiences();

  const stats: Record<string, number> = {};

  data.forEach((item) => {
    const year = item.endYear ?? item.startYear;

    if (!stats[year]) {
      stats[year] = 0;
    }

    stats[year] += 1;
  });

  return Object.entries(stats)
    .map(([year, count]) => ({
      year: Number(year),
      count,
    }))
    .sort((a, b) => a.year - b.year);
}