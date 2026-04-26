"use client";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { useState, useRef, useEffect } from "react";
import LoadingScreen from "@/components/hero/LoadingScreen";
import ExperienceCanvas from "@/components/canvas/ExperienceCanvas";
import About from "@/components/hero/About";
import AudioPlayer from "@/components/hero/AudioPlayer";
import Experience from "@/components/hero/Experience";
import emailjs from "@emailjs/browser";
import Skills from "@/components/hero/Skills";
import HolographicProfile from "@/components/hero/HolographicProfile";
import BackgroundAnimate from "@/components/hero/BackgroundAnimate";
import MagneticButton from "@/components/common/MagneticButton";
import TextScramble from "@/components/common/TextScramble";
// Tambahkan baris ini di antara import komponen lainnya
import Projects from "@/components/hero/Projects";

function ProjectCard({ proj, blurFadeVariant }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      {...blurFadeVariant}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative overflow-hidden rounded-[3rem] bg-slate-900/30 border border-white/5 p-8 md:p-12 hover:border-cyan-500/30 transition-all backdrop-blur-xl flex flex-col justify-between min-h-[450px]"
    >
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            >
              <source src={proj.video} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-slate-950/60" />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
          <span className="text-[9px] font-mono text-cyan-400 border border-cyan-400/30 px-3 py-1 rounded-full uppercase tracking-tighter">
            {proj.tag}
          </span>
          <div className="text-cyan-500 opacity-20 group-hover:opacity-100 transition-all transform group-hover:translate-x-1">
            <svg
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </div>
        </div>
        <h3 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tighter italic group-hover:text-cyan-400 transition-colors">
          {proj.title}
        </h3>
        <p className="text-slate-400 font-mono text-[11px] tracking-widest uppercase leading-relaxed max-w-sm">
          {proj.desc}
        </p>
      </div>

      <div className="relative z-10 mt-10">
        <span className="text-white font-mono text-[10px] tracking-[0.4em] uppercase border-b border-white/20 pb-1 group-hover:border-cyan-500 transition-all cursor-pointer">
          View Mission_Log
        </span>
      </div>
    </motion.div>
  );
}

export default function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const form = useRef();
  const [status, setStatus] = useState("");

  // Kontrol Scroll untuk Transisi Hero ke About
  const { scrollYProgress } = useScroll();
  const canvasDisplay = useTransform(
    scrollYProgress,
    [0.15, 0.16],
    ["block", "none"],
  );
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.85]);
  const heroBlur = useTransform(
    scrollYProgress,
    [0, 0.2],
    ["blur(0px)", "blur(20px)"],
  );

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("Sending...");
    emailjs
      .sendForm(
        "service_37c8hww",
        "template_kr3tzwm",
        form.current,
        "fB5-IR-lJPkouw8a2",
      )
      .then(
        () => {
          setStatus("Signal Sent Successfully!");
          form.current.reset();
        },
        () => {
          setStatus("Failed to send signal.");
        },
      );
  };

  const navLinks = [
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Projects", id: "projects" },
    { name: "Experience", id: "experience" },
    { name: "Contact", id: "contact" },
  ];

  const blurFadeVariant = {
    initial: { opacity: 0, filter: "blur(20px)", y: 30 },
    whileInView: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { duration: 1, ease: "easeOut" },
    },
    viewport: { once: false, margin: "-50px" },
  };

  return (
    <main className="relative bg-[#020617] min-h-screen overflow-x-hidden selection:bg-cyan-500 selection:text-white">
      <LoadingScreen />
      <BackgroundAnimate />
      <AudioPlayer />

      {/* --- NAVIGATION --- */}
      <header className="fixed top-0 left-0 w-full z-[100] px-6 py-6 backdrop-blur-xl border-b border-white/5 bg-slate-950/20">
        <nav className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-white font-black tracking-tighter text-2xl uppercase italic cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            Adyatma<span className="text-cyan-400 not-italic">_</span>
          </motion.div>

          <ul className="hidden md:flex gap-10">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className="text-slate-400 hover:text-cyan-400 font-mono text-[10px] tracking-[0.3em] transition-all uppercase"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <button
            className="text-white md:hidden p-2"
            onClick={() => setIsOpen(true)}
          >
            <div className="w-6 h-[1px] bg-white mb-1" />
            <div className="w-4 h-[1px] bg-white ml-2" />
          </button>
        </nav>
      </header>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed inset-0 z-[110] bg-[#020617]/98 backdrop-blur-3xl flex flex-col p-12 md:hidden"
          >
            <button
              className="self-end text-white text-4xl mb-12"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
            <ul className="flex flex-col gap-10">
              {navLinks.map((link) => (
                <li key={link.id} onClick={() => setIsOpen(false)}>
                  <a
                    href={`#${link.id}`}
                    className="text-white text-5xl font-black tracking-tighter uppercase italic hover:text-cyan-400 transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- HERO SECTION --- */}
      <section
        id="home"
        className="relative h-screen w-full flex items-center justify-center bg-transparent"
      >
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-transparent via-transparent to-[#020617]" />

        <motion.div
          style={{
            opacity: heroOpacity,
            scale: heroScale,
            filter: heroBlur,
            display: canvasDisplay,
          }}
          className="fixed inset-0 z-10 pointer-events-none"
        >
          <ExperienceCanvas />
        </motion.div>

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-30 text-center px-6"
        >
          <p className="text-cyan-500/80 uppercase tracking-[0.7em] text-[9px] md:text-[11px] mb-6 font-mono font-bold">
            Full-stack Developer // System Architect
          </p>

          {/* NAMA LENGKAP DENGAN TEXT SCRAMBLE */}
          <h1 className="text-4xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter leading-none mb-10 drop-shadow-[0_0_20px_rgba(34,211,238,0.2)] uppercase italic">
            <TextScramble text="ADYATMA YUSUF FARABI" />
          </h1>

          <div className="flex flex-col items-center gap-6 mt-8">
            <div className="w-[1px] h-20 bg-gradient-to-b from-cyan-500 to-transparent animate-pulse" />
            <span className="text-[8px] font-mono text-slate-500 tracking-[0.8em] uppercase">
              Expansion_In_Progress
            </span>
          </div>
        </motion.div>
      </section>

      {/* --- ABOUT SECTION (Bento Grid Optimized) --- */}
      <section
        id="about"
        className="relative z-40 bg-[#020617] pt-40 px-6 pb-30"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            {...blurFadeVariant}
            className="text-cyan-500 font-mono text-sm tracking-widest mb-20 uppercase flex items-center gap-4"
          >
            <span className="w-10 h-[1px] bg-cyan-500" /> 01. Archive_Data
          </motion.h2>

          <div className="grid grid-cols-1 lg:grid-cols-6 gap-8 items-stretch">
            <motion.div {...blurFadeVariant} className="lg:col-span-2">
              <HolographicProfile />
            </motion.div>
            <motion.div
              {...blurFadeVariant}
              className="lg:col-span-4 flex items-stretch"
            >
              <About />
            </motion.div>
          </div>
        </div>
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-transparent via-transparent to-[#020617]" />
      </section>

      {/* --- SKILLS SECTION (Infinite Sushi Belt) --- */}
      <div className="relative z-30 py-40 bg-transparent px-6">
        <Skills blurFadeVariant={blurFadeVariant} />
      </div>

      {/* --- PROJECTS SECTION (Hover Video) --- */}
      <Projects blurFadeVariant={blurFadeVariant} />

      {/* --- EXPERIENCE SECTION (Timeline) --- */}
      <motion.section
        id="experience"
        {...blurFadeVariant}
        className="relative z-30 py-20 bg-transparent"
      >
        <Experience />
      </motion.section>

      {/* --- CONTACT SECTION (HUD Form) --- */}
      <section id="contact" className="relative z-30 py-40 px-6">
        <motion.div
          {...blurFadeVariant}
          className="max-w-4xl mx-auto border border-white/5 bg-slate-900/10 p-10 md:p-20 rounded-[4rem] backdrop-blur-md"
        >
          <h2 className="text-5xl md:text-7xl font-black text-white mb-12 tracking-tighter leading-none text-center italic">
            READY TO <br /> <span className="text-cyan-400">COLLABORATE?</span>
          </h2>
          <form ref={form} onSubmit={sendEmail} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-3">
                <label className="font-mono text-[10px] text-cyan-500 uppercase tracking-widest ml-4">
                  Commander_Name
                </label>
                <input
                  type="text"
                  name="user_name"
                  required
                  className="w-full bg-slate-950/40 border border-white/5 rounded-3xl px-8 py-5 text-white font-mono text-sm focus:border-cyan-500 outline-none transition-all backdrop-blur-sm"
                  placeholder="Adyatma"
                />
              </div>
              <div className="space-y-3">
                <label className="font-mono text-[10px] text-cyan-500 uppercase tracking-widest ml-4">
                  Signal_Email
                </label>
                <input
                  type="email"
                  name="user_email"
                  required
                  className="w-full bg-slate-950/40 border border-white/5 rounded-3xl px-8 py-5 text-white font-mono text-sm focus:border-cyan-500 outline-none transition-all backdrop-blur-sm"
                  placeholder="signal@galaxy.com"
                />
              </div>
            </div>
            <div className="space-y-3">
              <label className="font-mono text-[10px] text-cyan-500 uppercase tracking-widest ml-4">
                Message_Data
              </label>
              <textarea
                name="message"
                required
                rows="4"
                className="w-full bg-slate-950/40 border border-white/5 rounded-3xl px-8 py-5 text-white font-mono text-sm focus:border-cyan-500 outline-none transition-all resize-none backdrop-blur-sm"
                placeholder="Transmitting mission details..."
              />
            </div>
            <div className="text-center pt-8">
              <MagneticButton status={status}>Send Transmission</MagneticButton>
            </div>
          </form>
        </motion.div>
      </section>

      {/* --- FOOTER (Mission Control) --- */}
      <footer className="relative z-30 py-24 border-t border-white/5 bg-slate-950/90 backdrop-blur-3xl px-6 text-center">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-20"
          >
            <h3 className="text-white font-black tracking-tighter text-4xl mb-4 italic uppercase italic">
              Adyatma<span className="text-cyan-400 not-italic">_</span>
            </h3>
            <p className="text-slate-600 font-mono text-[10px] tracking-[0.5em] uppercase">
              Lampung // Full-stack Developer // Web3 Architect
            </p>
          </motion.div>
          <div className="flex flex-wrap justify-center gap-12 mb-20 text-slate-500 font-mono text-[11px] tracking-[0.4em] uppercase">
            <a
              href="https://instagram.com/adyatma"
              className="hover:text-cyan-400 transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://github.com/adyatma"
              className="hover:text-cyan-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/adyatma"
              className="hover:text-cyan-400 transition-colors"
            >
              LinkedIn
            </a>
          </div>
          <div className="w-full pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[9px] font-mono uppercase tracking-[0.2em] text-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 bg-cyan-500 rounded-full animate-pulse" />
              <span>Status: Online // Expedition_Active</span>
            </div>
            <p>© 2026 ADYATMA // SYSTEM ENGINEERED IN ID</p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="hover:text-white transition-colors cursor-pointer"
            >
              [ Back_to_Top ]
            </button>
          </div>
        </div>
      </footer>
    </main>
  );
}
