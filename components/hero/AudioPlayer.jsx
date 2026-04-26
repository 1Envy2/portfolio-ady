"use client";
import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.2;
    }
  }, []);

  const toggleAudio = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-10 left-10 z-[100] flex items-center gap-4">
      <audio ref={audioRef} loop src="/audio/ambient.mp3" />
      
      <button 
        onClick={toggleAudio}
        className="group relative flex items-center gap-3 px-4 py-2 bg-slate-900/40 backdrop-blur-md border border-white/5 rounded-full hover:border-cyan-500/50 transition-all"
      >
        {/* Ikon Bar Animasi */}
        <div className="flex items-end gap-[2px] h-3">
          {[1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              animate={{
                height: isPlaying ? [4, 12, 6, 12, 4] : 4
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.1
              }}
              className="w-[2px] bg-cyan-400 shadow-[0_0_5px_rgba(34,211,238,0.5)]"
            />
          ))}
        </div>

        <span className="font-mono text-[9px] tracking-[0.2em] text-slate-400 group-hover:text-cyan-400 uppercase transition-colors">
          {isPlaying ? "Signal Active" : "Signal Muted"}
        </span>
      </button>
    </div>
  );
}