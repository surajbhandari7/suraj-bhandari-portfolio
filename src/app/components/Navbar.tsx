"use client";

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-white/5 border-b border-white/10">
      <div className="flex justify-between items-center px-10 py-7 max-w-6xl mx-auto">

        {/* LOGO */}
        <h1 className="text-xl font-bold text-blue-400">
          Suraj Bhandari
        </h1>

        {/* LINKS */}
        <div className="flex gap-8 text-sm text-gray-300">

          <Link href="/">Home</Link>

          <Link href="/about">About</Link>

          <Link href="/experience">Experience</Link>

          <Link href="/projects">Projects</Link>

          <Link href="/skills">Skills</Link>

          <Link href="/contact">Contact</Link>

        </div>
      </div>
    </nav>
  );
}