/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from "react";
import { motion, useScroll, AnimatePresence } from "motion/react";
import { Circle, Github, Linkedin, Mail, ArrowUpRight, Twitter, Phone, MapPin, Send, User, MessageSquare } from "lucide-react";

function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [purpose, setPurpose] = useState('feedback');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/mlgakrnw", {
        method: "POST",
        body: data,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 5000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  return (
    <div className="w-full max-w-3xl flex flex-col gap-6 bg-[#1a1a1a]/30 border border-white/5 p-6 md:p-8 rounded-2xl backdrop-blur-md relative z-30 text-left mx-auto">
        <div className="flex flex-col gap-2">
            <label className="text-[10px] uppercase tracking-widest text-white/50 font-mono">Transmission Purpose</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <label className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${purpose === 'feedback' ? 'border-amber-500 bg-amber-500/5' : 'border-white/10 hover:border-amber-500/30'}`}>
                  <input type="radio" name="purpose" value="feedback" checked={purpose === 'feedback'} onChange={(e) => setPurpose(e.target.value)} className="accent-amber-500 w-4 h-4 cursor-pointer" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-white/80">Site Feedback</span>
               </label>
               <label className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer transition-colors ${purpose === 'hackathon' ? 'border-amber-500 bg-amber-500/5' : 'border-white/10 hover:border-amber-500/30'}`}>
                  <input type="radio" name="purpose" value="hackathon" checked={purpose === 'hackathon'} onChange={(e) => setPurpose(e.target.value)} className="accent-amber-500 w-4 h-4 cursor-pointer" />
                  <span className="text-[11px] font-mono uppercase tracking-wider text-white/80">JOIN HACKATHON TEAM (SAINTZ)</span>
               </label>
            </div>
        </div>

        {purpose === 'feedback' ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 font-mono">Terminal Name</label>
                  <div className="relative">
                     <User size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                     <input required type="text" name="name" placeholder="John Doe" className="w-full bg-[#111] border border-white/10 rounded-lg py-3 pl-10 pr-4 text-sm font-mono text-white/90 focus:outline-none focus:border-amber-500/50 transition-colors" />
                  </div>
               </div>
               <div className="flex flex-col gap-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/50 font-mono">Comm Link (Email)</label>
                  <div className="relative">
                     <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
                     <input required type="email" name="email" placeholder="john@example.com" className="w-full bg-[#111] border border-white/10 rounded-lg py-3 pl-10 pr-4 text-sm font-mono text-white/90 focus:outline-none focus:border-amber-500/50 transition-colors" />
                  </div>
               </div>
            </div>

            <div className="flex flex-col gap-2">
               <label className="text-[10px] uppercase tracking-widest text-white/50 font-mono">Encrypted Payload</label>
               <div className="relative">
                  <MessageSquare size={14} className="absolute left-4 top-4 text-white/30" />
                  <textarea required rows={4} name="message" placeholder="Enter your data here..." className="w-full bg-[#111] border border-white/10 rounded-lg py-3 pl-10 pr-4 text-sm font-mono text-white/90 focus:outline-none focus:border-amber-500/50 transition-colors resize-none"></textarea>
               </div>
            </div>

            <button 
               disabled={status !== 'idle'} 
               type="submit" 
               className="mt-2 bg-amber-500 hover:bg-amber-400 text-[#111] font-mono font-bold uppercase tracking-widest py-4 px-8 rounded-lg flex items-center justify-center gap-3 transition-colors disabled:opacity-50 disabled:cursor-not-allowed group"
            >
               {status === 'idle' && <>Init Transfer <Send size={16} className="group-hover:translate-x-1 transition-transform" /></>}
               {status === 'submitting' && <span className="animate-pulse">Establishing Connection...</span>}
               {status === 'success' && <span>Transmission Successful ✓</span>}
               {status === 'error' && <span>Transmission Failed ✗</span>}
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center justify-center p-8 border border-white/10 border-dashed rounded-lg bg-[#111]/50 text-center gap-4">
             <MessageSquare size={32} className="text-amber-500/50 mb-2" />
             <p className="font-mono text-sm text-white/70">To coordinate a hackathon alliance, please complete the external application form.</p>
             <a 
               href="https://forms.gle/2ohyiDiuffRpa6Vd9" 
               target="_blank" 
               rel="noopener noreferrer"
               className="mt-2 bg-transparent border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-[#111] font-mono font-bold uppercase tracking-widest py-4 px-8 rounded-lg flex items-center justify-center gap-3 transition-colors group w-full sm:w-auto"
             >
               Open Application Form <ArrowUpRight size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
             </a>
          </div>
        )}
    </div>
  )
}


// Sub-components for new sections
function ProjectCard({ title, category, delay = 0, className = "" }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95, y: 30 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay }}
      className={`group cursor-pointer flex flex-col gap-6 ${className}`}
    >
      <div className="aspect-[4/3] w-full bg-[#171717] border border-white/5 relative overflow-hidden flex items-center justify-center rounded-2xl">
         <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/10 transition-colors duration-500 z-10" />
         {/* Abstract project visuals */}
         <div className="w-1/3 h-1/3 border border-white/10 rounded-full group-hover:scale-[1.5] group-hover:border-amber-500/30 transition-all duration-700 ease-out flex items-center justify-center">
             <div className="w-2 h-2 rounded-full bg-amber-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 shadow-[0_0_15px_rgba(245,158,11,0.5)]" />
         </div>
      </div>
      <div className="flex justify-between items-start px-2">
         <div>
             <h3 className="text-xl tracking-wider uppercase font-bold mb-1 font-sans group-hover:text-amber-500 transition-colors">{title}</h3>
             <p className="text-[10px] font-mono uppercase tracking-[0.2em] opacity-50">{category}</p>
         </div>
         <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-amber-500 group-hover:border-amber-500 group-hover:text-[#111] transition-all duration-300">
            <ArrowUpRight size={16} />
         </div>
      </div>
    </motion.div>
  )
}

function ProcessStep({ num, title, desc, delay = 0 }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay }}
      className="flex flex-col gap-6 relative"
    >
      <div className="text-5xl font-tech text-amber-500 font-bold opacity-80">{num}</div>
      <div className="h-[1px] w-full bg-white/10 relative overflow-hidden">
         <motion.div 
           initial={{ scaleX: 0 }}
           whileInView={{ scaleX: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1.2, delay: delay + 0.2, ease: "easeOut" }}
           className="absolute inset-0 bg-amber-500 origin-left"
         />
      </div>
      <h3 className="text-2xl tracking-widest uppercase font-bold font-sans">{title}</h3>
      <p className="text-[11px] leading-[2] font-mono opacity-50 uppercase tracking-[0.2em]">{desc}</p>
    </motion.div>
  )
}

function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 800); // Hold at 100% briefly
          return 100;
        }
        // Increment by 1, 2, or 3 every 200ms
        // Average increment of 2 means ~50 ticks to reach 100.
        // 50 ticks * 200ms = 10,000ms (10 seconds)
        return p + Math.floor(Math.random() * 3) + 1;
      });
    }, 200);
    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-10vh", filter: "blur(10px)" }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[1000] bg-[#111111] flex flex-col items-center justify-center pointer-events-none"
    >
        {/* Geometric System Mark */}
        <div className="relative w-24 h-24 mb-16 flex items-center justify-center">
            {/* Spinning Outer Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border border-white/5 border-t-amber-500/50 border-r-amber-500/50 rounded-full"
            />
            {/* Inner Diamond */}
            <div className="w-6 h-6 border border-amber-500 rotate-45 flex items-center justify-center">
               <motion.div 
                 animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                 transition={{ duration: 1.5, repeat: Infinity }}
                 className="w-1.5 h-1.5 bg-white rounded-none" 
               />
            </div>
        </div>
        
        {/* Progress Bar & Readouts */}
        <div className="flex flex-col gap-4 w-64 max-w-[80vw]">
           <div className="flex justify-between w-full text-[10px] font-mono tracking-[0.3em] text-amber-500 uppercase">
              <span>SYSTEM.BOOT</span>
              <span>{Math.min(progress, 100)}%</span>
           </div>
           
           <div className="w-full h-[1px] bg-white/10 relative overflow-hidden">
             <motion.div 
               className="absolute top-0 left-0 bottom-0 bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]"
               initial={{ width: "0%" }}
               animate={{ width: `${Math.min(progress, 100)}%` }}
               transition={{ duration: 0.1, ease: "linear" }}
             />
           </div>
           
           <div className="h-4 w-full flex justify-between mt-2 overflow-hidden">
              <span className="text-[8px] uppercase tracking-[0.3em] font-mono opacity-30 text-white">
                 ID: THUNDER-V1
              </span>
              <motion.span 
                 key={progress < 100 ? "loading" : "done"}
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="text-[8px] uppercase tracking-[0.3em] font-mono opacity-50 text-white"
              >
                  {progress < 25 ? "INIT KERNEL..." :
                   progress < 60 ? "MEM BANKS..." :
                   progress < 95 ? "VERIFYING..." :
                   "ONLINE."}
              </motion.span>
           </div>
        </div>
    </motion.div>
  );
}

export default function App() {
  const { scrollYProgress } = useScroll();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isLoading) {
      document.body.style.overflow = "hidden";
      window.scrollTo(0, 0); // Force top on reload
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isLoading]);

  return (
    <>
      <AnimatePresence>
        {isLoading && <Preloader onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <main className="relative w-full overflow-x-hidden bg-[#111111] text-[#f4f4f4] font-sans selection:bg-amber-500 selection:text-[#111111]">
      
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 w-full h-[3px] bg-amber-500 z-[100] origin-left"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Fixed Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-grid opacity-100" />
        {/* Visual Accents / Glows */}
        <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
        <div className="absolute bottom-1/4 -left-20 w-[300px] h-[300px] bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />

        {/* Huge Background Name - Watermark style */}
        <div className="absolute inset-0 flex justify-center items-center opacity-[0.04] select-none overflow-hidden">
          <motion.h1 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="text-[25vw] leading-none font-bold uppercase tracking-tighter whitespace-nowrap"
          >
            Thunder
          </motion.h1>
        </div>
        
        {/* Grain Overlay */}
        <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="h-full w-full">
            <filter id="noiseFilter">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
            </filter>
            <rect width="100%" height="100%" filter="url(#noiseFilter)" />
          </svg>
        </div>
      </div>

      {/* Absolute Navigation (Scrolls with page) */}
      <nav className="absolute top-4 md:top-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] md:w-[calc(100%-4rem)] max-w-7xl px-6 md:px-10 py-5 flex justify-between items-center z-50 bg-transparent">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="group flex flex-row items-center gap-4 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
           {/* Geometric Animated Logo Mark */}
           <div className="relative w-10 h-10 border border-white/20 rounded-sm flex items-center justify-center overflow-hidden bg-black/50 group-hover:border-amber-500/50 backdrop-blur-md transition-colors duration-500">
             <div className="absolute inset-0 bg-amber-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
             <div className="w-4 h-4 border border-amber-500 rotate-45 group-hover:rotate-90 group-hover:scale-110 transition-all duration-700 ease-[0.16,1,0.3,1] flex items-center justify-center">
               <div className="w-1 h-1 bg-white rounded-none group-hover:rotate-45 transition-transform duration-500"></div>
             </div>
           </div>
           
           {/* Typographic Lockup */}
           <div className="flex flex-col">
             <span className="text-[9px] uppercase tracking-[0.4em] font-bold text-amber-500 mb-1 flex items-center gap-2">
                System <div className="w-[4px] h-[4px] bg-amber-500 animate-pulse rounded-full" /> Online
             </span>
             <span className="text-sm font-ocr tracking-widest opacity-90 group-hover:opacity-100 transition-opacity flex items-center">
               THUNDER<span className="text-white/40 ml-2 text-[10px]">v.1.0</span>
             </span>
           </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="hidden md:flex gap-10 text-[10px] uppercase tracking-[0.25em] items-center"
        >
          <a href="#works" className="hover:text-amber-500 transition-colors opacity-60 hover:opacity-100 font-sans font-medium">Selected Works</a>
          <a href="#process" className="hover:text-amber-500 transition-colors opacity-60 hover:opacity-100 font-sans font-medium">Process</a>
          <a href="#contact" className="backdrop-blur-md bg-white/5 border border-white/20 px-8 py-3 rounded-full hover:bg-amber-500 hover:text-black hover:border-amber-500 hover:shadow-[0_0_20px_rgba(245,158,11,0.6)] hover:-translate-y-0.5 hover:scale-105 transition-all duration-300 font-mono font-bold tracking-widest uppercase">Contact</a>
        </motion.div>
      </nav>

      {/* Fixed Edge Text */}
      <div className="fixed inset-0 pointer-events-none z-30 hidden lg:flex items-center justify-between px-8 select-none">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 2, delay: 1 }}
          className="text-[9px] uppercase tracking-[0.5em] font-mono [writing-mode:vertical-rl] rotate-180"
        >
          Developer
        </motion.span>
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 2, delay: 1 }}
          className="text-[9px] uppercase tracking-[0.5em] font-mono [writing-mode:vertical-rl]"
        >
          Creator
        </motion.span>
      </div>

      {/* Main Hero Section */}
      <section className="relative z-20 w-full max-w-7xl mx-auto min-h-screen px-8 md:px-16 pt-32 pb-20 flex items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end w-full">
          
          {/* Left: Descriptor Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="md:col-span-4 pb-12 hidden md:block"
          >
            <div className="h-[1px] w-12 bg-amber-500 mb-6"></div>
            <p className="text-lg leading-relaxed font-tech tracking-widest uppercase">
              Crafting <span className="text-amber-500">digital experiences</span> that strike with precision and resonance.
            </p>
            <div className="mt-8 flex gap-4">
              <a href="mailto:gbineet10@gmail.com" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[10px] hover:border-amber-500 hover:text-amber-500 transition-colors cursor-pointer group">
                <Mail size={14} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://github.com/bgthunder" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[10px] hover:border-amber-500 hover:text-amber-500 transition-colors cursor-pointer group">
                <Github size={14} className="group-hover:scale-110 transition-transform" />
              </a>
              <a href="https://www.linkedin.com/in/bineetghosh" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[10px] hover:border-amber-500 hover:text-amber-500 transition-colors cursor-pointer group">
                <Linkedin size={14} className="group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Center: Main Title Column */}
          <div className="md:col-span-4 flex flex-col items-center justify-center text-center md:text-left md:items-start select-none">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="flex items-center gap-4 mb-4 md:hidden"
            >
               <div className="h-[1px] w-8 bg-amber-500"></div>
               <span className="text-[10px] uppercase tracking-[0.4em] text-amber-500 font-bold">Developer & Designer</span>
            </motion.div>

            <div className="flex flex-col relative">
              <motion.h2 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-[65px] md:text-[50px] lg:text-[65px] xl:text-[80px] font-bold leading-[0.8] tracking-tight uppercase font-sans whitespace-nowrap"
              >
                Thunder<span className="text-amber-500">.</span>
              </motion.h2>
            </div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.5, delay: 1 }}
              className="mt-8 flex flex-col items-center md:items-start gap-4"
            >
              <span className="text-[10px] md:text-[11px] text-amber-500 uppercase tracking-[0.3em] font-mono font-bold text-center md:text-left">
                System Architect, Engineer, Creator
              </span>
              <div className="flex items-center gap-4 opacity-50">
                <span className="text-[10px] uppercase tracking-[0.6em] font-mono">WEST BENGAL</span>
                <Circle size={4} className="fill-current opacity-50" />
                <span className="text-[10px] uppercase tracking-[0.6em] font-mono">INDIA</span>
              </div>
            </motion.div>
          </div>

          {/* Right: Secondary Info Column */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
            className="md:col-span-4 flex flex-col gap-8 pb-12"
          >
            <div className="p-8 bg-[#1a1a1a]/40 border border-white/5 backdrop-blur-md rounded-2xl group hover:border-white/10 transition-colors">
              <span className="text-[10px] uppercase tracking-widest block mb-4 text-amber-500 font-mono font-bold opacity-90">Latest Focus</span>
              <h3 className="text-xl font-ocr mb-3 uppercase tracking-[0.2em] group-hover:text-amber-500 transition-colors">Digital Architecture</h3>
              <p className="text-[11px] opacity-60 leading-relaxed font-mono uppercase tracking-[0.1em]">
                VISUAL STORYTELLER — TECHNICAL ARCHITECT — DESIGN VISIONARY crafting high-impact digital products.
              </p>
              <a href="#works" className="mt-8 flex items-baseline gap-2 text-[10px] text-amber-500 uppercase tracking-[0.2em] font-mono font-bold cursor-pointer hover:gap-4 transition-all w-fit">
                Full Portfolio <span>→</span>
              </a>
            </div>
            
            <div className="flex items-center gap-4 px-2 opacity-40">
               <span className="text-[9px] uppercase tracking-[0.4em] font-mono font-bold">01 — 04</span>
               <div className="flex gap-2 pt-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-amber-500"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-white/20"></div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll affordance */}
        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 0.5 }}
           transition={{ duration: 2, delay: 2.5 }}
           className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-amber-500 to-transparent animate-pulse" />
        </motion.div>
      </section>

      {/* Selected Works Section */}
      <section className="relative z-20 w-full max-w-7xl mx-auto py-32 px-8 md:px-16" id="works">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-6 mb-24"
        >
          <div className="flex items-center gap-4">
             <div className="h-[1px] w-12 bg-amber-500"></div>
             <span className="text-[11px] uppercase tracking-[0.5em] text-amber-500 font-bold">02 \ Work</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold uppercase tracking-tighter">Featured<br/>Projects<span className="text-amber-500">.</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-16">
            <ProjectCard 
              title="Strategy Backtester"
              category="Quant Finance / Algorithmic Trading"
              delay={0.1}
            />
            
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true, margin: "-100px" }}
               transition={{ duration: 0.8, delay: 0.3 }}
               className="flex flex-col justify-center h-full p-8 lg:p-12 bg-[#1a1a1a]/30 border border-white/5 rounded-2xl md:mt-24 backdrop-blur-md relative overflow-hidden group"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-50 pointer-events-none" />
                <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 blur-[50px] -translate-y-1/2 translate-x-1/2" />
                
                <div className="relative z-10 flex flex-col items-start gap-6">
                  <div className="flex items-center gap-3">
                     <div className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shadow-[0_0_10px_rgba(245,158,11,0.5)]"></div>
                     <span className="text-[10px] text-amber-500 uppercase tracking-[0.3em] font-mono font-bold">Current Primary Focus</span>
                  </div>
                  
                  <h3 className="text-2xl font-ocr tracking-widest uppercase text-white/90 leading-tight">
                    Dedicated<br/>Development
                  </h3>

                  <p className="text-[11px] leading-[2] opacity-70 font-mono tracking-[0.1em] uppercase">
                    I am currently dedicating my full attention to architecting <span className="text-amber-500 font-bold">Strategy Backtester</span>, a high-performance quantitative finance engine.
                  </p>
                  
                  <div className="h-[1px] w-full bg-white/10 my-2" />
                  
                  <p className="text-[10px] opacity-40 font-mono tracking-widest uppercase leading-relaxed text-balance">
                    All other major developmental pursuits are temporarily paused to ensure uncompromising depth, analytical precision, and technical rigor in this flagship system.
                  </p>
                </div>
            </motion.div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative z-20 w-full max-w-7xl mx-auto py-32 px-8 md:px-16" id="process">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-6 mb-24"
        >
          <div className="flex items-center gap-4">
             <div className="h-[1px] w-12 bg-amber-500"></div>
             <span className="text-[11px] uppercase tracking-[0.5em] text-amber-500 font-bold">03 \ Method</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold uppercase tracking-tighter">The<br/>Process<span className="text-amber-500">.</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-16 mt-16">
           <ProcessStep 
             num="01" 
             title="Discovery" 
             desc="Deep diving into the problem space to unearth meaningful constraints and strategic opportunities." 
             delay={0.1} 
           />
           <ProcessStep 
             num="02" 
             title="Architecture" 
             desc="Structuring robust technical foundations coupled with intuitive visual paradigms and grids." 
             delay={0.2} 
           />
           <ProcessStep 
             num="03" 
             title="Deployment" 
             desc="Executing precisely, with continuous integration flows and rigorous performance tuning." 
             delay={0.3} 
           />
        </div>
      </section>

      {/* Programming Languages / Core Stack Section */}
      <section className="relative z-20 w-full max-w-7xl mx-auto py-24 px-8 md:px-16" id="stack">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-4 mb-16"
        >
          <div className="flex items-center gap-4">
             <div className="h-[1px] w-12 bg-amber-500"></div>
             <span className="text-[11px] uppercase tracking-[0.5em] text-amber-500 font-bold">04 \ Stack</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold uppercase tracking-tighter">Technical<br/>Arsenal<span className="text-amber-500">.</span></h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          {[
            { name: "HTML", experience: "5+ Years", description: "The foundation of the web. Semantic and accessible markup architecture." },
            { name: "CSS", experience: "5+ Years", description: "Crafting responsive layouts, animations, and beautiful user interfaces." },
            { name: "JAVASCRIPT", experience: "5+ Years", description: "Building interactive logic across frontend and backend systems." },
            { name: "PHP", experience: "4+ Years", description: "Server-side scripting for robust and dynamic web applications." },
            { name: "PYTHON", experience: "3+ Years", description: "Data manipulation, automation tools, and powerful backend solutions." },
            { name: "JAVA", experience: "3+ Years", description: "Object-oriented, strongly-typed architecture for enterprise systems." },
            { name: "C", experience: "2+ Years", description: "Low-level system programming and memory management fundamentals." },
            { name: "C++", experience: "2+ Years", description: "High-performance applications and resource-constrained environments." },
            { name: "RUST", experience: "1+ Year", description: "Safe concurrency and blazing fast modern systems programming." },
            { name: "SQL", experience: "4+ Years", description: "Designing relational databases and optimizing complex queries." }
          ].map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative flex flex-col bg-[#1a1a1a]/30 border border-white/5 backdrop-blur-md rounded-2xl hover:border-amber-500/40 hover:bg-[#1a1a1a]/90 hover:-translate-y-1 transition-all duration-500 overflow-hidden h-[160px]"
            >
              <div className="absolute -inset-1 bg-gradient-to-br from-amber-500/20 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 rounded-xl pointer-events-none" />
              
              {/* Default View (Slides up & fades out on hover) */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between transition-all duration-500 translate-y-0 opacity-100 group-hover:-translate-y-8 group-hover:opacity-0 z-10 pointer-events-none">
                <span className="text-[9px] font-mono tracking-widest text-white/30 inline-block">
                   {String(index + 1).padStart(2, '0')}
                </span>
                <h4 className="text-sm md:text-base font-ocr tracking-widest text-white/80">
                  {tech.name}
                </h4>
              </div>

              {/* Reveal View (Slides into place & fades in on hover) */}
              <div className="absolute inset-0 p-6 flex flex-col justify-between transition-all duration-500 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 z-20">
                <div>
                   <h4 className="text-[12px] font-ocr tracking-widest text-amber-500 mb-1">
                     {tech.name}
                   </h4>
                   <span className="text-[9px] text-white/50 uppercase tracking-widest font-mono">
                     {tech.experience}
                   </span>
                </div>
                <p className="text-[10px] leading-relaxed text-white/70 font-mono tracking-wider mt-2">
                  {tech.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Spoken Languages Section */}
      <section className="relative z-20 w-full max-w-7xl mx-auto py-24 px-8 md:px-16" id="languages">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-4 mb-16"
        >
          <div className="flex items-center gap-4">
             <div className="h-[1px] w-12 bg-amber-500"></div>
             <span className="text-[11px] uppercase tracking-[0.5em] text-amber-500 font-bold">05 \ Languages</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold uppercase tracking-tighter">Linguistic<br/>Protocols<span className="text-amber-500">.</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { tag: "EN", name: "English", level: "Fluent / Professional", description: "Full professional capability for international engineering environments and technical documentation." },
            { tag: "HI", name: "Hindi", level: "Native / Bilingual", description: "Native-level proficiency for immediate regional communication and cross-functional teams." },
            { tag: "BN", name: "Bengali", level: "Native / Mother Tongue", description: "Complete linguistic command, fluid in complex nuances and colloquial integrations." },
            { tag: "PT-BR", name: "Brazilian Portuguese", level: "Conversational", description: "Working knowledge for casual interactions and foundational global networking contexts." }
          ].map((lang, index) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col bg-[#1a1a1a]/30 border border-white/5 backdrop-blur-md rounded-2xl p-6 hover:border-amber-500/40 hover:bg-[#1a1a1a]/90 hover:-translate-y-1 transition-all duration-500"
            >
               {/* Ambient Glow */}
               <div className="absolute -inset-1 bg-gradient-to-br from-amber-500/10 to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500 rounded-xl pointer-events-none" />
               
               <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-6">
                       <span className="text-2xl font-ocr tracking-widest text-white/90 group-hover:text-amber-500 transition-colors">
                         {lang.name}
                       </span>
                       <span className="text-[10px] font-mono border border-white/10 px-2 py-1 rounded-sm text-white/30 group-hover:border-amber-500/30 group-hover:text-amber-500 transition-colors">
                          {lang.tag}
                       </span>
                    </div>
                    <div className="h-[1px] w-full bg-white/5 mb-6 relative overflow-hidden">
                       <div className="absolute top-0 left-0 bottom-0 w-0 bg-amber-500 group-hover:w-full transition-all duration-700 ease-out" />
                    </div>
                  </div>
                  
                  <div>
                    <span className="text-[10px] uppercase tracking-widest font-mono text-amber-500 block mb-2">
                       {lang.level}
                    </span>
                    <p className="text-[10px] leading-relaxed text-white/60 font-mono tracking-wider">
                       {lang.description}
                    </p>
                  </div>
               </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education / Academic Timeline Section */}
      <section className="relative z-20 w-full max-w-7xl mx-auto py-24 px-8 md:px-16" id="education">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-4 mb-16"
        >
          <div className="flex items-center gap-4">
             <div className="h-[1px] w-12 bg-amber-500"></div>
             <span className="text-[11px] uppercase tracking-[0.5em] text-amber-500 font-bold">06 \ Training</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold uppercase tracking-tighter">Academic<br/>Records<span className="text-amber-500">.</span></h2>
        </motion.div>

        <div className="relative pl-6 md:pl-8 border-l border-white/10 flex flex-col gap-12 ml-4">
          {[
            { institution: "St. Teresa School", level: "Nursery — Class 3", location: "Bolpur" },
            { institution: "Kendriya Vidyalaya Bolpur", level: "Class 4 — Class 10", location: "Bolpur" },
            { institution: "Gitanjali Public School", level: "Class 11 — Class 12", location: "Sainthia" },
            { institution: "JIS College of Engineering", level: "Undergraduate — Present", location: "Kalyani" }
          ].map((edu, index) => (
             <motion.div
               key={edu.institution}
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.5, delay: index * 0.15 }}
               className="relative group"
             >
                {/* Timeline Point */}
                <div className="absolute -left-[29px] md:-left-[37px] top-6 w-2.5 h-2.5 bg-[#1a1a1a] border border-white/20 rounded-full group-hover:border-amber-500 group-hover:bg-amber-500 group-hover:shadow-[0_0_10px_rgba(245,158,11,0.5)] transition-all duration-300" />
                
                <div className="flex flex-col gap-4 p-6 bg-[#1a1a1a]/30 border border-white/5 backdrop-blur-md rounded-2xl hover:bg-[#1a1a1a]/80 hover:border-white/10 transition-colors w-full lg:w-3/4">
                   <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-4 flex-wrap">
                      <h3 className="text-lg md:text-xl font-ocr tracking-widest text-white/90 group-hover:text-amber-500 transition-colors leading-tight">
                        {edu.institution}
                      </h3>
                      <span className="text-[10px] uppercase font-mono tracking-widest text-white/40 border border-white/10 px-2 py-1 rounded-sm flex items-center gap-2 w-fit">
                        <MapPin size={10} className="text-amber-500" />
                        {edu.location}
                      </span>
                   </div>
                   
                   <p className="text-[11px] md:text-xs font-mono text-white/60 tracking-wider">
                     {edu.level}
                   </p>
                </div>
             </motion.div>
          ))}
        </div>
      </section>

      {/* Communities & Teams Section */}
      <section className="relative z-20 w-full max-w-7xl mx-auto py-24 px-8 md:px-16" id="communities">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-4 mb-16"
        >
          <div className="flex items-center gap-4">
             <div className="h-[1px] w-12 bg-amber-500"></div>
             <span className="text-[11px] uppercase tracking-[0.5em] text-amber-500 font-bold">07 \ Alliances</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold uppercase tracking-tighter">Network<br/>Factions<span className="text-amber-500">.</span></h2>
        </motion.div>

        <div className="flex flex-col border-y border-white/10">
          {[
            { name: "SAINTZ", type: "Hackathon Team", role: "Leader" },
            { name: "HackNHelp", type: "Tech Community", role: "Co-Founder" },
            { name: "GDG Kolkata", type: "Google Developer Groups Kolkata", role: "Member" },
            { name: "Digital Dominators", type: "Tech Community", role: "Extended Member" },
            { name: "DevDotCom", type: "Tech Community", role: "Extended Member" },
            { name: "Tech Defenders", type: "Tech Community", role: "Extended Member" }
          ].map((community, index) => (
             <motion.div
               key={community.name}
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.4, delay: index * 0.1 }}
               className="group relative flex flex-col md:flex-row items-start md:items-center justify-between py-6 md:py-8 border-b border-white/5 last:border-b-0 hover:border-transparent transition-colors cursor-crosshair overflow-hidden px-4 md:px-6 -mx-4 md:-mx-6"
             >
                {/* Background Hover Element */}
                <div className="absolute inset-0 bg-[#1a1a1a]/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500 origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-300 ease-out pointer-events-none" />
                
                <div className="flex items-center gap-4 md:gap-8 md:w-1/2 mb-4 md:mb-0 relative z-10 w-full">
                   <span className="text-[10px] font-mono opacity-30 group-hover:text-amber-500 group-hover:opacity-100 transition-colors w-6">
                     [{String(index + 1).padStart(2, '0')}]
                   </span>
                   <h3 className="text-lg md:text-2xl font-ocr tracking-widest text-white/90 group-hover:text-amber-500 transition-colors">
                     {community.name}
                   </h3>
                </div>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 md:gap-12 w-full md:w-1/2 justify-between md:justify-end relative z-10 pl-10 md:pl-0 pr-2 md:pr-0">
                   <div className="text-[10px] uppercase font-mono tracking-widest text-white/40 group-hover:text-white/80 transition-colors text-left sm:text-right leading-tight">
                     {community.type}
                   </div>
                   <div className="border border-white/10 px-2 py-1 md:px-4 md:py-2 rounded-sm text-[8px] md:text-[10px] uppercase font-mono tracking-widest text-amber-500 group-hover:bg-amber-500/10 transition-colors group-hover:border-amber-500/50 whitespace-nowrap text-left sm:text-center shrink-0">
                     {community.role}
                   </div>
                </div>
             </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="relative z-20 w-full max-w-7xl mx-auto py-24 px-8 md:px-16" id="contact">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="flex flex-col gap-4 mb-16 shadow-none"
        >
          <div className="flex items-center gap-4">
             <div className="h-[1px] w-12 bg-amber-500"></div>
             <span className="text-[11px] uppercase tracking-[0.5em] text-amber-500 font-bold">08 \ Contact</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold uppercase tracking-tighter">Transmission<br/>Channel<span className="text-amber-500">.</span></h2>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.2 }}
           className="w-full flex justify-center"
         >
            <ContactForm />
         </motion.div>
      </section>

      {/* Final Footer Block */}
      <footer className="relative z-20 w-full bg-[#0a0a0a] border-t border-white/5 pt-32 pb-12 flex flex-col items-center">
         <motion.h2 
           initial={{ opacity: 0, scale: 0.95, y: 30 }}
           whileInView={{ opacity: 1, scale: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1.2, ease: "easeOut" }}
           className="text-[12vw] md:text-[8vw] font-bold leading-none tracking-tighter uppercase font-tech text-center mb-16 hover:text-amber-500 transition-colors cursor-pointer"
         >
           Let's Build<span className="text-amber-500">.</span>
         </motion.h2>

         <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 1, delay: 0.3 }}
           className="flex gap-6 mb-32"
         >
            <a href="mailto:gbineet10@gmail.com" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-[#111] hover:border-amber-500 transition-all group">
              <Mail size={18} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="https://github.com/bgthunder" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-[#111] hover:border-amber-500 transition-all group">
              <Github size={18} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="https://www.linkedin.com/in/bineetghosh" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-[#111] hover:border-amber-500 transition-all group">
              <Linkedin size={18} className="group-hover:scale-110 transition-transform" />
            </a>
         </motion.div>
         
         <div className="w-full px-8 md:px-16 flex flex-col md:flex-row justify-between items-center gap-8 pt-8 border-t border-white/10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-[1px] bg-white/20"></div>
              <span className="text-[9px] uppercase tracking-[0.5em] opacity-40 font-mono italic">Based in India</span>
            </div>
            
            <div className="text-[9px] uppercase tracking-[1em] opacity-20 font-mono text-center md:text-right">
              THUNDERWORKS / MMXXVI
            </div>
         </div>
      </footer>
    </main>
    </>
  );
}

