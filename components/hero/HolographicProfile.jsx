"use client";
import { motion } from "framer-motion";
import Image from "next/image"; // Import ini di paling atas

export default function HolographicProfile() {
  return (
    <div className="relative w-full h-full p-8 border border-white/5 bg-slate-900/20 backdrop-blur-xl rounded-[2rem] flex flex-col items-center justify-center group overflow-hidden">
      {/* Efek Pendaran Cahaya di Belakang Foto */}
      <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/5 blur-2xl rounded-full transition-all duration-700 pointer-events-none" />

      {/* Container Foto Profil */}
      <div className="relative w-40 h-40 mb-8 rounded-full overflow-hidden border-2 border-cyan-500/20 shadow-[0_0_20px_rgba(34,211,238,0.2)] group-hover:border-cyan-500/50 group-hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all duration-500">
        <Image
          src="/images/ady.jpg" // Pastikan file ada di public/images/
          alt="Adyatma Profile"
          width={160} // Tentukan ukuran tetap untuk optimasi
          height={160}
          priority // Ini akan memberi tahu Next.js untuk memuat gambar ini lebih dulu (LCP)
          className="w-full h-full object-cover transition-all duration-700 brightness-110 contrast-125"
          placeholder="blur" // Efek blur saat loading
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mN8/+F9PQAI8AKpT8Ar7wAAAABJRU5ErkJggg==" // Placeholder warna gelap
        />

        {/* Efek Scanline tetap sama */}
        <div className="absolute inset-0 z-20 border border-cyan-500/20 rounded-full overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: ["0%", "100%", "0%"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="w-full h-[2px] bg-cyan-400/50 shadow-[0_0_15px_cyan]"
          />
        </div>
      </div>

      {/* Detail Teknis Profil (UI/UX khas game) */}
<div className="w-full text-center space-y-3 relative z-10">
  <div className="flex items-center justify-center gap-2">
    <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
    <span className="font-mono text-[10px] text-cyan-400 uppercase tracking-[0.3em] font-bold">
      Status: Ready_to_Innovate
    </span>
  </div>
  
  <h4 className="text-2xl font-black text-white tracking-tighter italic uppercase">ADYATMA Y.F.<span className="text-cyan-400 not-italic">_</span></h4>
  
  <div className="flex items-center justify-center gap-4 text-slate-500 font-mono text-[9px] tracking-widest uppercase pb-3 border-b border-white/5">
    <span>CompSci @UNILA</span>
    <span className="w-1 h-1 bg-slate-700 rounded-full" />
    <span>Full-stack</span>
  </div>
  
  <p className="text-[9px] text-slate-600 font-mono uppercase tracking-tighter">
    Specialization: Next.js // Solidity // Leadership
  </p>
</div>

      {/* Dekorasi Sudut Kotak (HUD Elements) */}
      <div className="absolute top-5 left-5 w-3 h-3 border-t border-l border-white/10" />
      <div className="absolute top-5 right-5 w-3 h-3 border-t border-r border-white/10" />
      <div className="absolute bottom-5 left-5 w-3 h-3 border-b border-l border-white/10" />
      <div className="absolute bottom-5 right-5 w-3 h-3 border-b border-r border-white/10" />
    </div>
  );
}
