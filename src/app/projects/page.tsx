import { projects } from "../data/projects";
import ImageModal from "../components/ImageModal";

export default function ProjectsPage() {
  const sorted = [...projects].sort(
    (a, b) => b.startYear - a.startYear
  );

  return (
    <main className="min-h-screen bg-[#0B1220] text-white px-6 md:px-20 py-24">

      {/* HEADER */}
      <section className="max-w-4xl">
        <h1 className="text-5xl font-bold">
          Impact Projects & Case Studies
        </h1>

        <p className="text-gray-400 mt-4 text-lg">
          Real-world leadership, crisis coordination, and environmental transformation.
        </p>
      </section>

      {/* PROJECTS */}
      <section className="mt-16 space-y-20">

        {sorted.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}

      </section>

    </main>
  );
}
function ProjectCard({ project }: any) {
  return (
    <div className="relative">

      {/* timeline line */}
      <div className="absolute left-[-18px] top-0 bottom-0 w-[2px] bg-white/10" />
      <div className="absolute left-[-24px] top-6 w-3 h-3 rounded-full bg-emerald-400" />

      <div className="p-8 rounded-2xl bg-white/5 border border-white/10">

        {/* HEADER */}
        <h2 className="text-2xl font-bold">{project.title}</h2>

        <p className="text-gray-400 text-sm mt-1">
          {project.category} • {project.startYear}
          {project.endYear ? ` - ${project.endYear}` : ""}
        </p>

        <span className="inline-block mt-3 text-xs px-3 py-1 rounded-full bg-white/10">
          {project.role}
        </span>

        {/* IMPACT */}
        <div className="mt-6 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
          <p className="text-emerald-300 font-medium">
            🎯 {project.impact}
          </p>
        </div>

        {/* DESCRIPTION */}
        <p className="text-gray-300 mt-6">
          {project.description}
        </p>

        {/* TIMELINE */}
        <div className="mt-6 flex flex-wrap gap-2">
          {project.timeline.map((step: string, i: number) => (
            <span
              key={i}
              className="text-xs px-3 py-1 rounded-full bg-white/10"
            >
              {step}
            </span>
          ))}
        </div>

        {/* LOCATIONS */}
        <div className="mt-6 text-sm text-gray-300 space-y-1">
          {project.locations.map((loc: string, i: number) => (
            <p key={i}>📍 {loc}</p>
          ))}
        </div>

        {/* IMAGE GALLERY (MODAL) */}
        <ImageModal images={project.gallery} />

      </div>
    </div>
  );
}