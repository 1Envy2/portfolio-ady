"use client";
import { motion } from "framer-motion";
import BentoBox from "@/components/common/BentoBox"; // Import yang benar

export default function About() {
  const techStack = [
    "Next.js", "Laravel", "Tailwind", "Node.js", "TypeScript", 
    "Solidity (Learning)", "Ethers.js (Basics)", "Web3_Integration"
  ];

  return (
    <section className="w-full"> {/* Hapus max-w-7xl di sini karena sudah ada di page.jsx */}
      <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-6 gap-4 auto-rows-[minmax(180px,_auto)]">

        {/* Box 1: Deskripsi Utama */}
        <BentoBox colSpan="md:col-span-4 lg:row-span-2" className="p-8">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-[1px] bg-cyan-500" />
              <span className="text-[10px] font-mono text-cyan-500 uppercase tracking-[0.4em]">Current_Mission</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-black text-white tracking-tighter italic uppercase leading-tight">
              WEB2 DEVELOPER <br /> 
              <span className="text-cyan-400 font-normal not-italic">EXPANDING TO</span> <span className="text-cyan-400">WEB3.</span>
            </h3>
          </div>
          <div className="space-y-4 mt-8">
            <p className="text-slate-400 text-xs md:text-sm font-mono leading-relaxed uppercase tracking-wide">
              Saya <span className="text-white">Adyatma Yusuf Farabi</span>, Mahasiswa Ilmu Komputer Universitas Lampung. 
              Membangun fondasi kuat di <span className="text-white">Fullstack Web2</span> dan kini sedang mendalami fundamental 
              <span className="text-cyan-400 font-bold"> Blockchain Development.</span>
            </p>
          </div>
        </BentoBox>

        {/* Box 2: Tech Arsenal */}
        <BentoBox colSpan="md:col-span-2 lg:row-span-2" className="p-6">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest mb-6">Arsenal_Progression</span>
          <div className="flex flex-wrap gap-2">
            {techStack.map((skill) => (
              <span key={skill} className={`px-3 py-1 border font-mono text-[9px] uppercase tracking-tighter rounded-full transition-all ${skill.includes("Learning") ? "border-slate-700 text-slate-500" : "border-cyan-500/20 bg-cyan-500/5 text-cyan-400"}`}>
                {skill}
              </span>
            ))}
          </div>
          <div className="mt-auto pt-6 border-t border-white/5 space-y-3">
             <div className="flex justify-between items-center text-[9px] font-mono uppercase">
                <span className="text-slate-500">Web3_Expansion_Status</span>
                <span className="text-cyan-400 animate-pulse">In_Progress</span>
             </div>
             <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <motion.div initial={{ width: "0%" }} whileInView={{ width: "35%" }} transition={{ duration: 2 }} className="h-full bg-cyan-500 shadow-[0_0_10px_#22d3ee]" />
             </div>
          </div>
        </BentoBox>

        {/* Box 3: Leadership */}
        <BentoBox colSpan="md:col-span-2" className="p-6 justify-center gap-2">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Leadership_Core</span>
          <h4 className="text-white font-bold text-lg uppercase tracking-tight">Head of Department</h4>
          <p className="text-[9px] font-mono text-slate-500 uppercase">Mengarahkan tim untuk terus inovatif.</p>
        </BentoBox>

        {/* Box 4: Hobby */}
        <BentoBox colSpan="md:col-span-2" className="p-6 bg-cyan-500/5 justify-center">
          <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Digital_Leisure</span>
          <h4 className="text-white font-bold text-lg mt-1 tracking-tight">Expedition 33 & RE</h4>
          <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-tighter mt-2 block italic">Analyzing Storyworlds</span>
        </BentoBox>

      </div>
    </section>
  );
}