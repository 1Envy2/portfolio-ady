"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function BentoBox({ children, className = "", colSpan = "" }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      // 1. Definisikan wrapper dengan p-[1px] dan rounded yang sama
      className={`relative rounded-[3rem] p-[1.5px] overflow-hidden transition-all duration-500 ${colSpan} ${
        isHovered ? "shadow-[0_0_30px_rgba(34,211,238,0.2)]" : ""
      }`}
    >
      {/* 2. Garis Berputar (Hanya muncul saat Hover) */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            // inset dibuat agak lebar agar putarannya terlihat di border
            className="absolute inset-[-150%] z-0 bg-[conic-gradient(from_0deg,transparent_0deg,transparent_180deg,#22d3ee_270deg,transparent_360deg)] animate-[spin_3s_linear_infinite]"
          />
        )}
      </AnimatePresence>

      {/* 3. Konten Utama Box (Z-index 10) */}
      {/* Kita pindahkan transisi background dan border solid ke sini */}
      <div 
        className={`relative z-10 h-full w-full rounded-[3rem] bg-[#020617]/95 backdrop-blur-xl flex flex-col transition-all duration-500 ${
          isHovered ? 'bg-[#030a1f] border border-cyan-500' : 'border border-white/10'
        } ${className}`}
      >
        {children}
      </div>

      {/* 4. Overlay Glow Tambahan di Atas Konten (Z-index 20) */}
      <div 
        className={`absolute inset-0 z-20 pointer-events-none rounded-[3rem] transition-opacity duration-500 ${
          isHovered ? 'shadow-[inset_0_0_15px_rgba(34,211,238,0.15)] opacity-100' : 'opacity-0'
        }`} 
      />
    </motion.div>
  );
}