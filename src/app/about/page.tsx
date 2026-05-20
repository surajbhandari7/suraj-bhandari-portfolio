"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0B0F1A] text-white px-6 md:px-20 py-28">

      {/* HEADER */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl font-bold"
      >
        About Me
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 mt-4 max-w-3xl"
      >
        A journey of agriculture, research, leadership, and technology -
        built from rural roots to global exposure.
      </motion.p>

      {/* STORY SECTION */}
      <section className="mt-16 max-w-4xl space-y-8 text-gray-300 leading-relaxed">

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          I was born in a remote agricultural community in Nepal, where
          access to resources, education, and opportunities was limited.
          My early life was shaped by farming, manual labor, and
          understanding how deeply agriculture impacts survival and
          development.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.1 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Over time, I developed a strong interest in systems -
          especially how data, economics, and technology can transform
          traditional agriculture into  more efficient,
          sustainable, and scalable enterprises.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.2 }}
          animate={{ opacity: 1, y: 0 }}
        >
          My academic path in Agricultural Economics allowed me to merge
          field experience with analytical thinking. Alongside this, I
          engaged in leadership roles, student organizations, and
          international programs that shaped my ability to think beyond
          local boundaries.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          transition={{ delay: 0.3 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Today, I focus on building research-driven digital systems -
          combining agriculture, data science, and software engineering
          to solve real-world problems in food systems, sustainability,
          and rural development.
        </motion.p>

      </section>

      {/* HIGHLIGHTS */}
      <section className="mt-20 grid md:grid-cols-3 gap-6">

        {[
          {
            title: "Research Driven",
            desc: "Focused on real-world agricultural and economic systems",
          },
          {
            title: "Leadership Experience",
            desc: "Led student organizations and international initiatives",
          },
          {
            title: "Tech Integration",
            desc: "Combining agriculture with modern software systems",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="p-6 rounded-xl bg-white/5 border border-white/10"
          >
            <h3 className="text-xl font-semibold text-blue-400">
              {item.title}
            </h3>
            <p className="text-gray-400 mt-2">
              {item.desc}
            </p>
          </div>
        ))}

      </section>

      {/* CTA */}
      <section className="mt-24 text-center">

        <h2 className="text-2xl md:text-3xl font-bold">
          Let’s build meaningful systems together
        </h2>

        <p className="text-gray-400 mt-2">
          Open to collaboration, research, and impactful tech projects.
        </p>

        <a
          href="/contact"
          className="inline-block mt-6 px-8 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition"
        >
          Contact Me
        </a>

      </section>

    </main>
  );
}