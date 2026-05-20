import {
  professionalExperience,
  leadershipExperience,
  researchExperience,
  publicationExperience,
} from "../data/experience";

import { sortByLatest } from "../utils/timelineSort";

export default function ExperiencePage() {
  return (
    <main className="min-h-screen bg-[#0B1220] text-white px-6 md:px-20 py-24">

      {/* HEADER */}
      <section className="max-w-4xl">
        <h1 className="text-5xl font-bold">
          Experience & Journey
        </h1>

        <p className="text-gray-400 mt-4 text-lg leading-relaxed">
          A structured and automatically sorted timeline of professional,
          leadership, research, and academic experiences.
        </p>
      </section>

      {/* PROFESSIONAL */}
      <Section title="Professional Experience" color="emerald">
        {sortByLatest(professionalExperience).map((item, i) => (
          <Card key={i} item={item} />
        ))}
      </Section>

      {/* LEADERSHIP */}
      <Section title="Leadership & Organizational Experience" color="blue">
        {sortByLatest(leadershipExperience).map((item, i) => (
          <Card key={i} item={item} />
        ))}
      </Section>

      {/* RESEARCH */}
      <Section title="Research Experience" color="violet">
        {sortByLatest(researchExperience).map((item, i) => (
          <Card key={i} item={item} />
        ))}
      </Section>

      {/* PUBLICATIONS */}
      <Section title="Publications & Conferences" color="orange">
        {sortByLatest(publicationExperience).map((item, i) => (
          <Card key={i} item={item} />
        ))}
      </Section>

    </main>
  );
}

/* ---------------- SECTION ---------------- */

function Section({
  title,
  color,
  children,
}: {
  title: string;
  color: "emerald" | "blue" | "violet" | "orange";
  children: React.ReactNode;
}) {
  const colorMap = {
    emerald: "text-emerald-400",
    blue: "text-blue-400",
    violet: "text-violet-400",
    orange: "text-orange-400",
  };

  return (
    <section className="mt-20">

      <h2 className={`text-2xl font-semibold ${colorMap[color]}`}>
        {title}
      </h2>

      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {children}
      </div>

    </section>
  );
}

/* ---------------- CARD ---------------- */

function Card({ item }: any) {
  return (
    <div className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition">

      {/* TITLE */}
      <h3 className="text-lg font-semibold text-white">
        {item.title}
      </h3>

      {/* ORGANIZATION + YEAR */}
      <p className="text-sm text-gray-400 mt-1">
        {item.organization} • {item.startYear}
        {item.endYear ? ` - ${item.endYear}` : ""}
      </p>

      {/* DESCRIPTION */}
      <p className="text-gray-300 mt-4 text-sm leading-relaxed">
        {item.description}
      </p>

      {/* SKILLS */}
      <div className="flex flex-wrap gap-2 mt-4">
        {item.skills?.map((skill: string, i: number) => (
          <span
            key={i}
            className="text-xs px-2 py-1 rounded-full bg-white/10 border border-white/10 text-gray-300"
          >
            {skill}
          </span>
        ))}
      </div>

    </div>
  );
}