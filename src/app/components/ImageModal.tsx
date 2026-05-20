"use client";

import { useState } from "react";

export default function ImageModal({ images }: { images: string[] }) {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="mt-6">

      {/* GRID */}
      <div className="grid md:grid-cols-2 gap-3">
        {images.map((img, i) => (
          <div
            key={i}
            onClick={() => setSelected(img)}
            className="cursor-pointer h-32 rounded-xl overflow-hidden border border-white/10 hover:scale-[1.02] transition"
          >
            <img
              src={img}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* MODAL */}
      {selected && (
        <div
          onClick={() => setSelected(null)}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
        >
          <img
            src={selected}
            className="max-w-3xl max-h-[80vh] rounded-xl border border-white/20"
          />
        </div>
      )}

    </div>
  );
}