"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const baseTags = [
  "Agricultural Economist",
  "Financial Analyst",
  "Project Appraisal and Evaluation",
  "Research",
  "Leadership",
  "Data Science",
];

export default function Home() {
  const [tags, setTags] = useState<
    { text: string; top: number; left: number }[]
  >([]);

  useEffect(() => {
    const generated = baseTags.map((text, i) => ({
      text,
      top: 15 + i * 12,
      left: i % 2 === 0 ? 5 : 75,
    }));

    setTags(generated);
  }, []);

  return (
    <main className="relative min-h-screen bg-[#0B0F1A] text-white overflow-hidden">

      {/* IMPROVED BACKGROUND */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-black to-purple-900/30" />
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_30%_30%,rgba(59,130,246,0.4),transparent_60%)]" />

      {/* HERO */}
      <section className="relative z-10 grid md:grid-cols-2 items-center min-h-screen px-10 gap-10">

        {/* TEXT SIDE */}
        <div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-6xl font-bold leading-tight"
          >
            Suraj Bhandari
          </motion.h1>

          <p className="text-gray-400 mt-4 text-lg">
            Agricultural Economist • Researcher • Development Leader
          </p>

          <p className="text-gray-300 mt-6 leading-relaxed max-w-xl">
            I work at the intersection of agriculture, data science, and
            leadership — building real-world solutions for sustainability,
            rural development, and crisis coordination.
          </p>

          {/* CTA */}
          <div className="mt-8 flex gap-4">
            <a
              href="/projects"
              className="px-6 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition"
            >
              View Projects
            </a>

            <a
              href="/contact"
              className="px-6 py-3 border border-white/20 rounded-xl hover:bg-white/10 transition"
            >
              Contact
            </a>
          </div>
        </div>

        {/* IMAGE SIDE */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="relative w-[320px] h-[320px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <Image
              src="/profile.png"
              alt="Suraj Bhandari"
              fill
              sizes="(max-width: 800px) 200vw, 100vw"
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

      </section>

      {/* FLOATING TAGS (CONTROLLED — NOT RANDOM ANYMORE) */}
      {tags.map((tag, i) => (
        <motion.div
          key={i}
          className="absolute px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-gray-300 backdrop-blur-md"
          style={{
            top: `${tag.top}%`,
            left: `${tag.left}%`,
          }}
          animate={{ y: [0, -8, 0] }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: i * 0.3,
          }}
        >
          {tag.text}
        </motion.div>
      ))}

      {/* STATS (CENTERED + PREMIUM LOOK) */}
      <section className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-6 px-10 py-20 max-w-6xl mx-auto">

        {[
          { label: "Projects", value: "2+" },
          { label: "Research", value: "2+" },
          { label: "Leadership", value: "5+" },
          { label: "Experience", value: "3+ Years" },
        ].map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="p-6 rounded-xl bg-white/5 border border-white/10 text-center"
          >
            <h2 className="text-3xl font-bold text-blue-400">
              {s.value}
            </h2>
            <p className="text-gray-400 mt-2">
              {s.label}
            </p>
          </motion.div>
        ))}
      </section>

      {/* ABOUT */}
      <section className="relative z-10 px-10 py-20 text-center max-w-4xl mx-auto">

        <h2 className="text-3xl font-bold mb-4">
          Building Impact Through Agriculture & Technology
        </h2>

        <p className="text-gray-400 leading-relaxed">
          I combine agricultural economics, research, and modern
          data systems to build impactful solutions in sustainability,
          food systems, and rural development.
        </p>

      </section>

      {/* CTA FINAL */}
      <section className="relative z-10 text-center py-20">

        <h2 className="text-2xl font-bold">
          Let’s build something meaningful
        </h2>

        <a
          href="/contact"
          className="inline-block mt-6 px-8 py-3 bg-blue-500 rounded-xl hover:bg-blue-600 transition"
        >
          Get in Touch
        </a>

      </section>

    </main>
  );
}