"use client";
import { motion } from "framer-motion";
import { useRef, useState } from "react";

export default function MagneticButton({ children, status, className = "" }) {
  const btnRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouse = (e) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = btnRef.current.getBoundingClientRect();
    
    // Jarak kursor dari pusat tombol
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    
    // Faktor penarik (0.3 berarti tombol bergerak 30% mengikuti kursor)
    setPosition({ x: middleX * 0.3, y: middleY * 0.3 });
  };

  const reset = () => {
    setPosition({ x: 0, y: 0 });
  };

  const { x, y } = position;

  return (
    <motion.button
      ref={btnRef}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{ x, y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      type="submit"
      className={`relative px-16 py-6 bg-transparent border border-cyan-500 text-cyan-400 font-black font-mono text-[11px] tracking-[0.5em] hover:bg-cyan-500 hover:text-white transition-all uppercase rounded-full shadow-[0_0_30px_rgba(34,211,238,0.1)] group overflow-hidden ${className}`}
    >
      <span className="relative z-10">{status || children}</span>
      <motion.div 
        className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"
      />
    </motion.button>
  );
}