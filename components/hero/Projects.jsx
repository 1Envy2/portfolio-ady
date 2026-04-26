"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projectList = [
  {
    id: 1,
    title: "Aceh Disaster Relief",
    type: "Web System // Data Management",
    desc: "Sistem pendataan bencana alam modern untuk wilayah Aceh.",
    video: "/videos/preview_heoc.mp4",
    demoLink: "https://heoc-aceh.id/", // Ganti dengan link asli
    githubLink: "https://github.com/Putraa70/HEOC-ATAM",
  },
  {
    id: 2,
    title: "catalog-drop-wear",
    type: "Digital Catalog // UI/UX",
    desc: "Katalog produk digital interaktif dengan estetika high-end.",
    video: "/videos/preview_catalog-drop-wear.mp4",
    demoLink: "https://catalog-drop-wear.vercel.app/",
    githubLink: "https://github.com/1Envy2/Catalog-Drop-Wear",
  },
];

export default function Projects() {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 py-40">
      <div className="flex items-center gap-4 mb-20">
        <div className="h-px w-12 bg-cyan-500/50" />
        <h2 className="text-cyan-500 font-mono text-xs tracking-[0.5em] uppercase font-bold">
          02 // DEPLOYED_LOGS
        </h2>
      </div>

      <div className="flex flex-col gap-12">
        {projectList.map((project) => (
          <motion.div
            key={project.id}
            onMouseEnter={() => setHoveredId(project.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="group relative flex flex-col md:flex-row items-center gap-10 p-8 border-b border-white/5 hover:bg-white/[0.02] transition-all duration-500 cursor-pointer"
          >
            {/* Info Proyek */}
            <div className="flex-1 z-10">
              <span className="text-[10px] font-mono text-cyan-500/60 uppercase tracking-widest">
                {project.type}
              </span>
              <h3 className="text-4xl md:text-6xl font-black text-white mt-4 mb-6 tracking-tighter italic group-hover:text-cyan-400 transition-colors">
                {project.title}
              </h3>
              <p className="text-slate-500 font-mono text-xs uppercase leading-relaxed max-w-md mb-8">
                {project.desc}
              </p>

              {/* --- DUAL LINK BUTTONS --- */}
              <div className="flex flex-wrap gap-4">
                <motion.a
                  href={project.demoLink}
                  target="_blank"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 bg-cyan-500 text-black font-mono text-[10px] font-bold px-6 py-3 rounded-full hover:bg-white transition-colors"
                >
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                  </svg>
                  LIVE_DEMO
                </motion.a>

                <motion.a
                  href={project.githubLink}
                  target="_blank"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 border border-white/20 text-white font-mono text-[10px] px-6 py-3 rounded-full hover:border-cyan-500 hover:text-cyan-400 transition-all"
                >
                  <svg
                    width="14"
                    height="14"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                  </svg>
                  SOURCE_CODE
                </motion.a>
              </div>
            </div>

            {/* Video Preview on Hover (Teknik miladicode) */}
            <div className="relative w-full md:w-[400px] h-[250px] overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
              <AnimatePresence>
                {hoveredId === project.id ? (
                  <motion.video
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    autoPlay
                    loop
                    muted
                    className="absolute inset-0 w-full h-full object-cover"
                  >
                    <source src={project.video} type="video/mp4" />
                  </motion.video>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950">
                    <span className="text-slate-800 font-mono text-[10px] tracking-widest">
                      PREVIEW_LOCKED
                    </span>
                  </div>
                )}
              </AnimatePresence>

              {/* Overlay Efek dari Video Galaxy */}
              <div className="absolute inset-0 bg-cyan-500/10 mix-blend-overlay pointer-events-none" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
