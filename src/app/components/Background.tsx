"use client";

export default function Background() {
  return (
    <div className="fixed inset-0 -z-30 overflow-hidden">

      {/* BASE LAYER (clean + premium) */}
      <div className="absolute inset-0 bg-[#0A0F1C]" />

      {/* SOFT GRADIENT DEPTH */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0A0F1C] via-[#0B1220] to-[#0A0F1C]" />

      {/* CONTROLLED AURORA (LESS CHAOS, MORE PURPOSE) */}
      <div className="absolute top-[-15%] left-[-10%] w-[550px] h-[550px] bg-blue-500/15 rounded-full blur-[160px]" />
      
      <div className="absolute bottom-[-20%] right-[-10%] w-[650px] h-[650px] bg-violet-500/10 rounded-full blur-[180px]" />
      
      <div className="absolute top-[30%] left-[55%] w-[450px] h-[450px] bg-emerald-500/8 rounded-full blur-[150px]" />

      {/* STRUCTURED GRID (SUBTLE BUT PROFESSIONAL) */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* DEPTH VIGNETTE (FOCUS USER ATTENTION) */}
      <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.6))" />

    </div>
  );
}