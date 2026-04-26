"use client";
import { motion } from "framer-motion";

const experiences = [
  {
    year: "2026",
    role: "Full-stack Developer",
    company: "Catalog Wear Project",
    type: "Technical",
    desc: "Membangun platform e-catalog interaktif dengan fokus pada estetika UI/UX modern dan performa sistem yang responsif. Mengintegrasikan teknologi full-stack untuk pengalaman belanja digital yang seamless.",
    tags: ["Next.js", "Tailwind CSS", "Full-stack Dev"],
    demoLink: "https://catalog-drop-wear.vercel.app/",
    githubLink: "https://github.com/1Envy2/Catalog-Drop-Wear",
  },
  {
    year: "2026",
    role: "Web Programming Teaching Assistant",
    company: "Universitas Lampung",
    type: "Academic",
    desc: "Membimbing mahasiswa dalam mendalami fundamental hingga advance web development. Bertanggung jawab atas asistensi teknis dalam pengerjaan proyek web dan evaluasi standar koding mahasiswa.",
    tags: ["Full-stack Web", "Mentorship", "Code Review"],
    cert: "#",
  },
  {
    year: "2025",
    role: "Backend Programmer",
    company: "HEOC Project (Aceh Relief System)",
    type: "Technical",
    desc: "Berkontribusi dalam tim pengembang untuk membangun sistem manajemen bencana Aceh. Fokus pada arsitektur database dan pengolahan data mitigasi bencana yang kritikal.",
    tags: ["System Architecture", "Laravel", "Disaster Mitigation"],
    demoLink: "https://heoc-aceh.id/", 
    githubLink: "https://github.com/Putraa70/HEOC-ATAM",
  },
  {
    year: "2025",
    role: "Head of Science & Technology Department",
    company: "HIMAKOM UNILA",
    type: "Leadership",
    desc: "Memimpin departemen keilmuan dalam merancang kurikulum workshop teknis dan program pengembangan kompetensi digital bagi seluruh anggota organisasi.",
    tags: ["Strategic Leadership", "Talent Management"],
    cert: "/docs/certificates/Sertifikat_Keilmuan_Pimpinan.jpeg",
  },
  {
    year: "2024",
    role: "Mathematics Teaching Assistant",
    company: "Universitas Lampung",
    type: "Academic",
    desc: "Memberikan asistensi instruksional pada mata kuliah Matematika. Menyederhanakan konsep logika kompleks dan mengelola sesi evaluasi akademik mahasiswa.",
    tags: ["Logic Analysis", "Discrete Mathematics"],
    cert: "/docs/certificates/Sertifikat_Asisten_Dosen_MTK.jpeg",
  },
  {
    year: "2024",
    role: "Active Member",
    company: "HIMAKOM UNILA",
    type: "Leadership",
    desc: "Berkontribusi dalam perencanaan dan eksekusi berbagai proyek organisasi serta manajemen alur kerja internal departemen.",
    tags: ["Collaboration", "Event Management"],
    cert: "/docs/certificates/Sertifikat_Keilmuan_Anggota.png",
  },
];

export default function Experience() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex items-center gap-4 mb-20">
        <div className="h-[1px] w-12 bg-cyan-500/50" />
        <h2 className="text-cyan-500 font-mono text-xs tracking-[0.5em] uppercase font-bold">
          04 // EXPERIENCE_CHRONICLE
        </h2>
      </div>

      <div className="relative border-l border-white/5 ml-4 md:ml-10 space-y-20">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="relative pl-12 group"
          >
            {/* Titik Timeline */}
            <div className="absolute left-[-5px] top-2 w-2 h-2 bg-slate-800 border border-cyan-500 rounded-full group-hover:bg-cyan-400 group-hover:shadow-[0_0_15px_#22d3ee] transition-all duration-500" />

            {/* Konten */}
            <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-20">
              <div className="min-w-[120px]">
                <span className="text-[10px] font-mono text-slate-500 tracking-widest">
                  {exp.year}
                </span>
                <div className="mt-1">
                  <span className="text-[9px] px-2 py-1 bg-cyan-500/10 text-cyan-500 rounded-md font-mono border border-cyan-500/20">
                    {exp.type}
                  </span>
                </div>
              </div>

              <div className="flex-1">
                <h3 className="text-2xl font-black text-white tracking-tighter uppercase italic group-hover:text-cyan-400 transition-colors">
                  {exp.role}
                </h3>
                <p className="text-cyan-500/60 font-mono text-[11px] mt-1 tracking-widest">
                  @ {exp.company}
                </p>
                <p className="text-slate-500 text-sm mt-4 max-w-2xl leading-relaxed uppercase font-mono text-[11px]">
                  {exp.desc}
                </p>

                <div className="flex flex-wrap gap-3 mt-6">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[8px] font-mono text-slate-600 border border-white/5 px-2 py-1 rounded"
                    >
                      # {tag}
                    </span>
                  ))}
                </div>

                {exp.cert && (
                  <motion.a
                    href={exp.cert}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-2 mt-8 text-[9px] font-mono text-cyan-400/50 hover:text-cyan-400 transition-all uppercase tracking-widest"
                  >
                    <span>[ View_Credential ]</span>
                  </motion.a>
                )}

                {exp.demoLink && (
                  <motion.a
                    href={exp.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-2 mt-8 text-[9px] font-mono text-cyan-400/50 hover:text-cyan-400 transition-all uppercase tracking-widest"
                  >
                    <span>[ View_demoLink ]</span>
                  </motion.a>
                )}

                {exp.githubLink && (
                  <motion.a
                    href={exp.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="inline-flex items-center gap-2 mt-8 text-[9px] font-mono text-cyan-400/50 hover:text-cyan-400 transition-all uppercase tracking-widest"
                  >
                    <span>[ View_GithubLink ]</span>
                  </motion.a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
