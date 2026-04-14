"use client";

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useSpring, useScroll, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { Toaster, toast } from 'sonner';
import { Linkedin, Instagram, Facebook, Send } from 'lucide-react';
import { AIChatWidget } from "@/components/AIChatWidget";
// --- DATA CONFIGURATION ---
const skillCategories = [
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "React", level: 92, color: "#61DAFB", path: "M22.214 19.508c-2.63-1.321-5.138-2.584-7.44-3.743a41.09 41.09 0 0 0 3.737-7.43c1.321 2.628 2.584 5.138 3.743 7.44a41.09 41.09 0 0 1-7.43 3.737c-1.321-2.63-2.584-5.138-3.743-7.44a41.09 41.09 0 0 1 7.44-3.737c1.319 2.63 2.581 5.14 3.74 7.443z" },
      { name: "Next.js", level: 95, color: "#FFFFFF", path: "M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm6.545 18.067l-7.47-9.584v6.944h-1.636v-10.854h1.636l7.462 9.584v-6.944h1.636v10.854h-1.628z" },
      { name: "Tailwind", level: 90, color: "#38B2AC", path: "M12.001,4.8c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.629 C13.666,10.645,15.053,12,18.001,12c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.629 C16.335,6.155,14.949,4.8,12.001,4.8z M6.001,12c-3.2,0-5.2,1.6-6,4.8c1.2-1.6,2.6-2.2,4.2-1.8c0.913,0.228,1.565,0.89,2.288,1.629 c1.177,1.196,2.564,2.604,5.512,2.604c3.2,0,5.2-1.6,6-4.8c-1.2,1.6-2.6,2.2-4.2,1.8c-0.913-0.228-1.565-0.89-2.288-1.629 C10.335,13.355,8.949,12,6.001,12z" },
    ],
  },
  {
    title: "Backend & Tools",
    icon: "⚙️",
    skills: [
      { name: "Node.js", level: 88, color: "#339933", path: "M12 0L1.758 5.918v12.164L12 24l10.242-5.918V5.918L12 0zm-1.125 18.75h-1.875V11.25h1.875v7.5zm5.625 0h-1.875v-3.75c0-1.031-.844-1.875-1.875-1.875v-1.875c2.063 0 3.75 1.688 3.75 3.75v3.75z" },
      { name: "Prisma", level: 85, color: "#5a67d8", path: "M12 0c-6.627 0-12 5.373-12 12s5.373 12 12 12 12-5.373 12-12-5.373-12-12-12zm1.6 17.5h-3.2l-.4-1.5h4l-.4 1.5zm1.4-5h-6l-.5-2h7l-.5 2zm1-4h-8l-.5-2h9l-.5 2z" },
    ],
  }
];
// --- UPDATED DATA (Added status and category) ---
const projects = [
  { title: "E-Commerce Platform", category: "Full-Stack", status: "Production", description: "Full-stack store with Stripe.", tech: ["Next.js", "Prisma"], image: "https://images.unsplash.com/photo-1557821552-17105176677c?q=80&w=1632&auto=format&fit=crop" },
  { title: "AI Chat App", category: "AI", status: "Beta", description: "OpenAI integrated messenger.", tech: ["React", "Socket.io"], image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1632&auto=format&fit=crop" },
  { title: "Modern Portfolio", category: "Frontend", status: "V1.0", description: "Framer Motion animations.", tech: ["Tailwind", "Motion"], image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1626&auto=format&fit=crop" }
];
const categories = ["All", "Full-Stack", "AI", "Frontend"];


function TiltCard({ children }: { children: React.ReactNode }) {
  const x = useSpring(0, { stiffness: 400, damping: 30 });
  const y = useSpring(0, { stiffness: 400, damping: 30 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const rotateX = ((mouseY / height) - 0.5) * -15; // Max 15 degree
    const rotateY = ((mouseX / width) - 0.5) * 15;
    x.set(rotateX);
    y.set(rotateY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full h-full"
    >
      <motion.div style={{ rotateX: x, rotateY: y }} className="w-full h-full">
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function PortfolioPage() {
  const [isHovered, setIsHovered] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [filter, setFilter] = useState("All");
  const formRef = useRef<HTMLFormElement>(null);

  // --- CLOCK LOGIC ---
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateClock = () => {
      const ethiopiaTime = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Africa/Addis_Ababa',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(new Date());
      setTime(ethiopiaTime);
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const mouseX = useSpring(0, { stiffness: 500, damping: 28 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 28 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSending(true);

    emailjs.sendForm(
      'service_sepzgaa',
      'template_l8cwbhj',
      e.currentTarget,
      'Ir25B5mrLQfGmEqzD'
    )
      .then(() => {
        setStatus('success');
        toast.success('Sent successfully!', {
          description: 'Message delivered to your EmailJS account.',
        });
        formRef.current?.reset();
        setTimeout(() => setStatus('idle'), 6000);
      })
      .catch((err) => {
        console.error("EmailJS Error:", err);
        setStatus('error');
        toast.error('Failed to send', {
          description: err.text || 'Check your internet or EmailJS dashboard.',
        });
      })
      .finally(() => {
        setIsSending(false);
      });
  };

  return (
    <div className="bg-transparent text-zinc-200 min-h-screen selection:bg-indigo-500/30 font-sans scroll-smooth overflow-x-hidden cursor-none text-lg">

      <Toaster position="bottom-right" theme="dark" richColors />

      <AnimatePresence>
        {status === 'success' && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100000] flex items-center justify-center p-6 bg-black/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }}
              className="bg-[#111114] border border-white/10 p-12 rounded-[40px] shadow-2xl text-center max-w-md w-full"
            >
              <div className="text-7xl mb-6">📩</div>
              <h3 className="text-4xl font-bold text-white mb-4">Sent!</h3>
              <p className="text-zinc-400 mb-8 leading-relaxed text-xl">
                Thanks! Your message has been sent successfully.
              </p>
              <button onClick={() => setStatus('idle')} className="w-full py-5 bg-white text-black font-bold rounded-2xl text-xl hover:bg-zinc-200 transition-all">Close</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div className="fixed top-0 left-0 right-0 h-1.5 bg-indigo-500 z-[10000] origin-left" style={{ scaleX }} />

      {/* REFINED PROFESSIONAL CURSOR */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 border border-white/20 rounded-full pointer-events-none z-[9999] hidden md:flex items-center justify-center"
        style={{ x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: isHovered ? 2.5 : 1, backgroundColor: isHovered ? "rgba(255, 255, 255, 0.05)" : "transparent" }}
      >
        <div className="w-1 h-1 bg-white rounded-full" />
      </motion.div>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-32 lg:py-48 overflow-hidden">
        <div className="flex flex-col md:flex-row items-center gap-20 lg:gap-32">

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative group w-80 h-80 md:w-[450px] md:h-[450px]"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[50px] blur opacity-20 group-hover:opacity-60 transition duration-1000"
            />
            <div className="relative w-full h-full overflow-hidden rounded-[50px] bg-[#111114] border-4 border-white/10 shadow-2xl">
              <div className="absolute inset-0 w-full h-full">
                <Image
                  src="/photo_2026-03-18_10-39-08.jpg"
                  alt="Temesgen"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </motion.div>

          <div className="flex-1 text-center md:text-left">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center justify-center md:justify-start gap-3 mb-6"
            >
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              <span className="text-xs font-black uppercase tracking-[0.3em] text-emerald-500/80">
                Available for new projects
              </span>
              {/* CLOCK UI POSITION */}
              <span className="ml-4 text-xs font-mono text-zinc-500">{time}</span>
            </motion.div>

            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-indigo-400 font-bold tracking-[0.3em] uppercase text-sm"
            >
              Software Engineer & Full-Stack Architect
            </motion.span>

            <h1 className="mt-6 text-7xl font-black text-white sm:text-9xl tracking-tighter leading-none">
              I'm{" "}
              <motion.span className="inline-block">
                {"Temesgen".split("").map((letter, index) => (
                  <motion.span
                    key={index}
                    className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-600 inline-block"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 1, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.12,
                      times: [0, 0.1, 0.9, 1],
                      ease: "easeInOut"
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </motion.span>
            </h1>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL MARQUEE */}
      <div className="py-10 border-y border-white/5 overflow-hidden flex bg-white/[0.02]">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex whitespace-nowrap gap-20 items-center px-10"
        >
          {["REACT", "NEXT.JS", "TYPESCRIPT", "TAILWIND", "PRISMA", "NODE.JS", "DOCKER", "AWS", "REACT", "NEXT.JS", "TYPESCRIPT", "TAILWIND"].map((tech, i) => (
            <span key={i} className="text-4xl font-black text-white/10 hover:text-indigo-500/30 transition-colors cursor-default">
              {tech}
            </span>
          ))}
        </motion.div>
      </div>

      {/* ABOUT ME SECTION */}
      <section id="about" className="py-24 px-6 border-y border-white/5 scroll-mt-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">          <div>
          <h2 className="text-4xl font-bold text-white mb-6">Full-Stack Software Developer</h2>            <p className="text-zinc-400 text-xl leading-relaxed mb-6">
            I am a full-stack software developer focused on building reliable digital products from end to end, from clean user interfaces to robust backend systems and databases.
          </p>
          <p className="text-zinc-400 text-xl leading-relaxed">
            I specialize in secure, scalable, and high-performance web applications using Next.js, TypeScript, Node.js, and Prisma, with a strong emphasis on maintainable architecture, API quality, and excellent user experience.
          </p>
        </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
              <h4 className="text-3xl font-bold text-indigo-400 mb-2">95%</h4>
              <p className="text-zinc-500 uppercase text-xs font-bold tracking-widest">Performance Score</p>
            </div>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
              <h4 className="text-3xl font-bold text-purple-400 mb-2">Next.js</h4>
              <p className="text-zinc-500 uppercase text-xs font-bold tracking-widest">Core Framework</p>
            </div>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
              <h4 className="text-3xl font-bold text-emerald-400 mb-2">API</h4>
              <p className="text-zinc-500 uppercase text-xs font-bold tracking-widest">Backend Engineering</p>
            </div>
            <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
              <h4 className="text-3xl font-bold text-orange-400 mb-2">UX</h4>
              <p className="text-zinc-500 uppercase text-xs font-bold tracking-widest">Product Focus</p>
            </div>
          </div>
        </div>
      </section>

      {/* TECHNICAL & DOMAIN EXPERTISE SECTION */}
      <section id="expertise" className="py-32 px-6 bg-transparent scroll-mt-28">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
            <div className="text-left">
              <motion.span
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="text-indigo-500 font-bold tracking-[0.3em] uppercase text-sm block mb-4"
              >
                Expertise & Specialization
              </motion.span>
              <h2 className="text-6xl font-black text-white tracking-tighter">
                The <span className="text-zinc-500">Toolkit.</span>
              </h2>
            </div>
            <div className="flex flex-col items-start md:items-end gap-6">
              <p className="text-zinc-500 text-xl max-w-md text-left md:text-right leading-relaxed">
                Building end-to-end products with clean frontend architecture, reliable backend services, and scalable database design.
              </p>
              <motion.a
                href="/Temesgen_Godebo_CV.html"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all"
              >
                <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                <span className="text-xs font-black text-white uppercase tracking-widest">View CV</span>
              </motion.a>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="group relative p-10 rounded-[40px] bg-gradient-to-br from-indigo-900/20 to-[#111114] border border-indigo-500/20 hover:border-indigo-500/50 transition-all duration-500 lg:col-span-1"
            >
              <div className="relative z-10">
                <div className="bg-indigo-500/10 p-4 rounded-3xl mb-8 group-hover:bg-indigo-500/20 transition-all duration-500 flex items-center justify-around w-full h-24 border border-white/5">
                  {/* Ethiopia Map */}
                  <div className="flex flex-col items-center gap-1">
                    <svg viewBox="0 0 100 100" className="w-10 h-10 text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]">
                      <path fill="currentColor" d="M54.58 8.33l-4.52 1.26-3.03-1.42-11.15 3.88-3.13-4.04-1.63 2.16-2.23.33-7.86 4.84-2.82 8.17.93 6.14-1.56 7.37 2.16 1.49 2.08 5.49.83 5.4 6.01 3.42 5.92 11.2 5.07 5.67 4.42 12.03 4.31 0 11.23-4.15 5.77 2-1.63-10.38.09-10.46-3.13-9.36.59-10.44-4.89-11.23.78-10.43-3.15-9.37.53-10.47-4.83-11.25z" />
                    </svg>
                    <span className="text-[8px] font-black text-emerald-500/50 tracking-tighter uppercase">ETH</span>
                  </div>

                  {/* Trade Connection Icon */}
                  <div className="flex flex-col items-center opacity-30 group-hover:opacity-100 transition-opacity">
                    <div className="h-[1px] w-8 bg-gradient-to-r from-emerald-500 to-indigo-500" />
                    <Send size={12} className="text-white my-1 rotate-90" />
                    <div className="h-[1px] w-8 bg-gradient-to-r from-emerald-500 to-indigo-500" />
                  </div>

                  {/* Europe Map */}
                  <div className="flex flex-col items-center gap-1">
                    <svg viewBox="0 0 100 100" className="w-10 h-10 text-indigo-400 drop-shadow-[0_0_8px_rgba(129,140,248,0.3)]">
                      <path fill="currentColor" d="M25 20l2-2 5 2 3-3 8 2 2 5 5-2 3 5 10-2 2 8-5 10 2 10-10 5-5-5-10 2-5-5-10-2 2-10-5-10z" /> {/* Simplified Europe Silhouette */}
                      <circle cx="55" cy="45" r="20" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" className="animate-spin-slow" />
                    </svg>
                    <span className="text-[8px] font-black text-indigo-500/50 tracking-tighter uppercase">EU</span>
                  </div>
                </div>
                <h3 className="text-3xl font-black text-white mb-6 tracking-tighter">
                  Trade & <span className="text-indigo-400">FinTech</span>
                </h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                  Specialized systems for International Trade Liaisons and cross-border finance.
                </p>
                <ul className="space-y-4 mb-8">
                  {["Automated HS Classification", "Cross-border Banking APIs", "Trade Relationship (TRM)", "Economic Data Visualization"].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-[13px] font-bold text-zinc-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
              {skillCategories.map((cat, idx) => (
                <motion.div
                  key={cat.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="group relative p-10 rounded-[40px] bg-[#111114] border border-white/5 hover:border-indigo-500/30 transition-all duration-500"
                >
                  <h3 className="text-2xl font-bold text-white mb-8 tracking-tight">{cat.title}</h3>
                  <div className="space-y-8">
                    {cat.skills.map((s) => (
                      <div key={s.name} className="relative">
                        <div className="flex justify-between items-center mb-3">
                          <span className="text-sm font-bold text-zinc-300 uppercase tracking-widest">{s.name}</span>
                          <span className="text-xs font-mono text-zinc-500">{s.level}%</span>
                        </div>
                        <div className="h-[4px] w-full bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${s.level}%` }}
                            transition={{ duration: 1.5 }}
                            className="h-full bg-gradient-to-r from-indigo-600 to-purple-500 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-8">
            <h2 className="text-5xl font-bold text-white tracking-tight">Selected Works</h2>

            {/* Project Filtering */}
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${filter === cat
                      ? "bg-indigo-600 text-white"
                      : "bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <AnimatePresence>
              {projects.filter(p => filter === "All" || p.category === filter).map((p) => (
                <motion.div
                  key={p.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="bg-[#111114] rounded-[40px] overflow-hidden border border-white/5 group h-full"
                >
                  <TiltCard>
                    {/* UPDATED IMAGE BLOCK WITH BADGE */}
                    <div className="relative aspect-video rounded-t-[40px] overflow-hidden border-b border-white/5">
                      <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-bold text-indigo-400 uppercase tracking-widest">
                        {p.status || "Production"}
                      </div>
                    </div>

                    <div className="p-8 pt-6">
                      <h3 className="text-2xl font-bold text-white mb-3">{p.title}</h3>
                      <p className="text-zinc-500 text-lg mb-6 leading-relaxed">{p.description}</p>
                      <div className="flex flex-wrap gap-3">
                        {p.tech.map(t => <span key={t} className="text-xs font-bold uppercase tracking-wider bg-white/5 px-4 py-2 rounded-lg text-zinc-400">{t}</span>)}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* CONTACT & FOOTER */}
      <section id="contact" className="py-40 px-6 bg-transparent relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col lg:flex-row gap-24 items-start">
            <div className="flex-1">
              <motion.h2
                className="text-8xl font-black text-white tracking-tighter mb-8 leading-none"
              >
                STAY <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-b from-indigo-400 to-purple-600">LINKED.</span>
              </motion.h2>
              <div className="flex flex-wrap gap-4">
                {[
                  { name: 'LINKEDIN', link: 'https://www.linkedin.com/in/temesgen-godebo/', icon: <Linkedin size={22} /> },
                  { name: 'INSTAGRAM', link: 'https://www.instagram.com/bãbî_/', icon: <Instagram size={22} /> },
                  { name: 'FACEBOOK', link: 'https://facebook.com/temesgen.godebo', icon: <Facebook size={22} /> },
                  { name: 'TELEGRAM', link: 'https://t.me/babila', icon: <Send size={22} /> }
                ].map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    className="flex items-center gap-4 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-all group"
                  >
                    <span className="group-hover:text-indigo-400 transition-colors">{social.icon}</span>
                    <span className="text-white font-bold text-sm tracking-widest group-hover:text-indigo-400">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div
              className="w-full lg:w-[600px] bg-[#111114]/50 backdrop-blur-xl border border-white/10 p-12 rounded-[50px] shadow-2xl"
            >
              <div className="mb-10 text-center lg:text-left">
                <span className="text-xs font-bold uppercase tracking-[0.3em] text-indigo-400 block mb-2">Direct Contact</span>
                <a href="mailto:temesgengodebo19@gmail.com" className="text-2xl md:text-3xl font-black text-white hover:text-indigo-400 transition-colors">
                  temesgengodebo19@gmail.com
                </a>
              </div>
              <form ref={formRef} onSubmit={sendEmail} className="flex flex-col gap-6">
                <input name="name" type="text" placeholder="Your Name" required className="w-full p-6 rounded-2xl bg-[#0a0a0c]/50 border border-white/5 text-white outline-none focus:border-indigo-500/50 transition-all" />
                <input name="email" type="email" placeholder="email@example.com" required className="w-full p-6 rounded-2xl bg-[#0a0a0c]/50 border border-white/5 text-white outline-none focus:border-indigo-500/50 transition-all" />
                <textarea name="message" placeholder="Let's build something..." rows={5} required className="w-full p-6 rounded-2xl bg-[#0a0a0c]/50 border border-white/5 text-white outline-none focus:border-indigo-500/50 transition-all resize-none"></textarea>
                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-6 rounded-full bg-indigo-500 text-white font-black text-lg uppercase tracking-[0.2em] hover:bg-indigo-400 transition-all disabled:opacity-50"
                >
                  {isSending ? "Deploying..." : "Deploy Message ⚡"}
                </button>
              </form>
            </motion.div>
          </div>

          <footer className="mt-48 pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-zinc-500 text-lg">
              © {new Date().getFullYear()} <span className="text-white font-bold">Temesgen Godebo</span>
            </p>
            <div className="text-zinc-500 text-lg">
              Addis Ababa, Ethiopia • <a href="mailto:temesgengodebo19@gmail.com" className="hover:text-white transition-colors">temesgengodebo19@gmail.com</a>
            </div>
          </footer>
        </div>
      </section>
      <AIChatWidget />
    </div>

  );
}