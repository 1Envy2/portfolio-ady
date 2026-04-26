"use client";
import { useProgress } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const { progress } = useProgress();
  const [shown, setShown] = useState(true);

  useEffect(() => {
    if (progress === 100) {
      const timer = setTimeout(() => setShown(false), 800); // Sedikit lebih lama untuk efek sinematik
      return () => clearTimeout(timer);
    }
  }, [progress]);

  return (
    <AnimatePresence>
      {shown && (
        <motion.div
          exit={{
            opacity: 0,
            filter: "blur(20px)",
            transition: { duration: 1.2, ease: "easeInOut" },
          }}
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-[#020617] text-white"
        >
          {/* Efek Grainy di Loading Screen agar konsisten dengan bg utama */}
          <div className="absolute inset-0 opacity-[0.15] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] invert" />

          {/* Label Status */}
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-10 font-mono text-[10px] tracking-[0.6em] text-cyan-500/50 uppercase"
          >
            System Booting // Expedition 33
          </motion.h2>

          {/* Progress Bar Container */}
          <div className="relative h-[1px] w-48 bg-white/5 overflow-hidden border border-white/5">
            <motion.div
              className="absolute h-full bg-cyan-400 shadow-[0_0_15px_rgba(34,211,238,0.8)]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>

          {/* Persentase Digital */}
          <div className="mt-6 flex flex-col items-center gap-1">
            <span className="font-mono text-xs text-cyan-400 font-bold tracking-widest">
              {progress.toFixed(0)}%
            </span>
            <span className="text-[8px] font-mono text-slate-600 uppercase tracking-tighter">
              Loading Digital Assets
            </span>
          </div>

          {/* Dekorasi Sudut (UI/UX khas game) */}
          <div className="absolute top-10 left-10 w-4 h-4 border-t border-l border-white/10" />
          <div className="absolute bottom-10 right-10 w-4 h-4 border-b border-r border-white/10" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
