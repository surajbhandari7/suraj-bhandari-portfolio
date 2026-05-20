"use client";

import { useEffect, useState } from "react";

export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      className="fixed pointer-events-none w-96 h-96 rounded-full blur-3xl opacity-20 bg-blue-500"
      style={{
        left: pos.x - 192,
        top: pos.y - 192,
        position: "fixed",
      }}
    />
  );
}
