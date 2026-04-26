"use client";
import { motion } from "framer-motion";

const skills = [
  { name: "React JS", icon: "https://cdn.worldvectorlogo.com/logos/react-2.svg" },
  { name: "Node JS", icon: "https://cdn.worldvectorlogo.com/logos/nodejs-1.svg" },
  { name: "Next.js", icon: "https://cdn.worldvectorlogo.com/logos/next-js.svg" },
  { name: "Laravel", icon: "https://upload.wikimedia.org/wikipedia/commons/9/9a/Laravel.svg" },
  { name: "Solidity", icon: "https://upload.wikimedia.org/wikipedia/commons/3/32/Solidity_logo.svg" },
  { name: "Figma", icon: "https://cdn.worldvectorlogo.com/logos/figma-5.svg" },
  { name: "PostgreSQL", icon: "https://cdn.worldvectorlogo.com/logos/postgresql.svg" },
  { name: "Tailwind", icon: "https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg" },
  { name: "MongoDB", icon: "https://cdn.worldvectorlogo.com/logos/mongodb-icon-1.svg" },
  { name: "JavaScript", icon: "https://upload.wikimedia.org/wikipedia/commons/6/6a/JavaScript-logo.png" },
  { name: "TypeScript", icon: "https://cdn.worldvectorlogo.com/logos/typescript.svg" },
  { name: "GitHub", icon: "https://cdn.worldvectorlogo.com/logos/github-icon-1.svg" },
];

export default function Skills({ blurFadeVariant }) {
  const duplicatedSkills = [...skills, ...skills, ...skills];

  return (
    <section id="skills" className="relative z-30 py-40 bg-transparent overflow-hidden">
      {/* 1. Bungkus seluruh konten dengan motion.div 
          agar blurFadeVariant bekerja untuk seluruh section 
      */}
      <motion.div
        {...blurFadeVariant} // Efek blur & fade masuk ke sini
        className="w-full"
      >
        {/* Container Judul */}
        <div className="max-w-7xl mx-auto px-6 mb-20">
          <h2 className="text-cyan-500 font-mono text-sm tracking-widest uppercase flex items-center gap-4">
            <span className="w-10 h-[1px] bg-cyan-500" /> 02. Technical_Arsenal
          </h2>
        </div>

        {/* Sushi Belt Container */}
        <div className="relative w-full flex items-center justify-center">
          {/* Masking Gradient */}
          <div className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-[#020617] via-[#020617]/80 to-transparent z-20 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l from-[#020617] via-[#020617]/80 to-transparent z-20 pointer-events-none" />

          <motion.div 
            className="flex gap-8 py-10"
            animate={{ x: ["0%", "-33.33%"] }}
            transition={{ 
              duration: 40, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            whileHover={{ animationPlayState: "paused" }}
          >
            {duplicatedSkills.map((skill, i) => (
              <motion.div 
                key={i}
                whileHover={{ 
                  y: -10,
                  borderColor: "rgba(34, 211, 238, 0.4)",
                  backgroundColor: "rgba(34, 211, 238, 0.05)",
                  boxShadow: "0 0 40px rgba(34, 211, 238, 0.1)"
                }}
                className="flex flex-col items-center justify-center min-w-[160px] h-[180px] border border-white/5 bg-slate-900/40 backdrop-blur-xl rounded-[3rem] transition-all duration-500 group relative skew-x-[-1deg]"
              >
                <div className="w-12 h-12 mb-5 group-hover:scale-110 transition-transform duration-500 grayscale group-hover:grayscale-0 opacity-60 group-hover:opacity-100">
                  <img 
                    src={skill.icon} 
                    alt={skill.name} 
                    className="w-full h-full object-contain filter drop-shadow-[0_0_10px_rgba(34,211,238,0.2)]" 
                  />
                </div>
                
                <span className="font-mono text-[9px] text-slate-500 uppercase tracking-[0.2em] group-hover:text-cyan-400 transition-colors">
                  {skill.name}
                </span>

                <div className="absolute top-4 right-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 mt-16 text-center">
          <p className="font-mono text-[8px] text-slate-700 tracking-[0.5em] uppercase">
            [ Hover to inspect transmission // v.2.0 ]
          </p>
        </div>
      </motion.div>
    </section>
  );
}