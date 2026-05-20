"use client";

import { motion } from "framer-motion";

type Project = {
  title: string;
  category: string;
  description: string;
  tags: string[];
  status: string;
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-md shadow-lg"
    >
      {/* Category */}
      <span className="text-xs text-blue-400 uppercase">
        {project.category}
      </span>

      {/* Title */}
      <h2 className="text-xl font-bold mt-2">
        {project.title}
      </h2>

      {/* Description */}
      <p className="text-gray-400 text-sm mt-2">
        {project.description}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-4">
        {project.tags.map((tag, i) => (
          <span
            key={i}
            className="text-xs bg-blue-500/10 text-blue-300 px-2 py-1 rounded-md"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Status */}
      <div className="mt-4 text-xs">
        <span
          className={
            project.status === "Completed"
              ? "text-green-400"
              : "text-yellow-400"
          }
        >
          ● {project.status}
        </span>
      </div>
    </motion.div>
  );
}
