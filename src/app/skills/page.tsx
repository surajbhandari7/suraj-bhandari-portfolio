export default function SkillsPage() {
  return (
    <main className="min-h-screen bg-[#0B1220] text-white px-6 md:px-20 py-24">

      {/* HEADER */}
      <section className="max-w-4xl">
        <h1 className="text-5xl font-bold">
          Skills & Capabilities
        </h1>

        <p className="text-gray-400 mt-4 text-lg leading-relaxed">
          A structured combination of analytical, research, economic,
          and leadership capabilities developed through academic,
          field, and organizational experience.
        </p>
      </section>

      {/* GRID */}
      <section className="grid md:grid-cols-2 gap-6 mt-16">

        {/* DATA & ANALYTICS */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-xl font-semibold text-emerald-400">
            Data Analysis & Statistical Tools
          </h2>

          <ul className="mt-4 space-y-2 text-gray-300">
            <li>• SPSS (Statistical data analysis)</li>
            <li>• STATA (Econometric & regression analysis)</li>
            <li>• Microsoft Excel (Advanced data handling & visualization)</li>
            <li>• Descriptive & inferential statistics</li>
          </ul>
        </div>

        {/* ECONOMICS & RESEARCH */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-xl font-semibold text-blue-400">
            Economics & Research Methods
          </h2>

          <ul className="mt-4 space-y-2 text-gray-300">
            <li>• Econometrics & applied economic modeling</li>
            <li>• Agricultural economics</li>
            <li>• Value chain analysis</li>
            <li>• Research design & methodology</li>
            <li>• Field data collection & survey methods</li>
          </ul>
        </div>

        {/* FINANCE & PROJECTS */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-xl font-semibold text-violet-400">
            Financial & Project Analysis
          </h2>

          <ul className="mt-4 space-y-2 text-gray-300">
            <li>• Financial analysis & feasibility studies</li>
            <li>• Project planning & appraisal</li>
            <li>• Cost-benefit analysis</li>
            <li>• Development project evaluation</li>
          </ul>
        </div>

        {/* COMMUNICATION & WRITING */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
          <h2 className="text-xl font-semibold text-orange-400">
            Communication & Academic Writing
          </h2>

          <ul className="mt-4 space-y-2 text-gray-300">
            <li>• Academic & research report writing</li>
            <li>• Scientific presentation skills</li>
            <li>• Data interpretation & reporting</li>
            <li>• Conference paper presentation</li>
          </ul>
        </div>

        {/* LEADERSHIP & MANAGEMENT */}
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 md:col-span-2">
          <h2 className="text-xl font-semibold text-pink-400">
            Leadership & Organizational Skills
          </h2>

          <div className="grid md:grid-cols-2 gap-4 mt-4 text-gray-300">

            <ul className="space-y-2">
              <li>• Leadership & team coordination</li>
              <li>• Organizational management</li>
              <li>• Youth engagement & mobilization</li>
              <li>• Crisis coordination & communication</li>
            </ul>

            <ul className="space-y-2">
              <li>• Event & program coordination</li>
              <li>• Stakeholder communication</li>
              <li>• Decision-making under pressure</li>
              <li>• Community-based project leadership</li>
            </ul>

          </div>
        </div>

      </section>

    </main>
  );
}