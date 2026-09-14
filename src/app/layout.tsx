import "./globals.css";

import Navbar from "./components/Navbar";
import Background from "./components/Background";
import CursorGlow from "./components/CursorGlow";
import PageTransition from "./components/PageTransition";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="min-h-screen text-white overflow-x-hidden relative bg-transparent">

        {/* GLOBAL BACKGROUND LAYERS */}
        <Background />

        {/* CURSOR EFFECT */}
        <CursorGlow />

        {/* NAVIGATION */}
        <Navbar />

        {/* PAGE TRANSITIONS */}
        <PageTransition>
          <main className="relative z-10 min-h-screen">
            {children}
          </main>
        </PageTransition>

        {/* GLOBAL SOFT VIGNETTE (adds depth, very subtle) */}
        <div className="fixed inset-0 pointer-events-none -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,0,0,0.4))]" />
        </div>

      </body>
    </html>
  );
}