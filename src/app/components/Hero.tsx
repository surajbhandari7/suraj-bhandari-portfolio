"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const baseItems = [
  "Next.js",
  "Research",
  "AI Systems",
  "Agriculture",
  "Leadership",
  "Data Analysis",
];

export default function Hero() {
  const [items, setItems] = useState<
    { text: string; top: number; left: number }[]
  >([]);

  useEffect(() => {
    const generated = baseItems.map((text) => ({
      text,
      top: Math.random() * 80,
      left: Math.random() * 80,
    }));

    setItems(generated);
  }, []);

  return (
    <section className="relative min-h-screen">
      
      {/* FLOATING TAGS */}
      {items.map((item, i) => (
        <motion.div
          key={i}
          className="absolute px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md"
          style={{
            top: `${item.top}%`,
            left: `${item.left}%`,
          }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
          }}
        >
          {item.text}
        </motion.div>
      ))}

    </section>
  );
}