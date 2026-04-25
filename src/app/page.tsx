"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import FloatingCard from "@/components/FloatingCard";
import SpecsTable from "@/components/SpecsTable";
import HeroScrollAnimation from "@/components/HeroScrollAnimation";

// Extremely stylized Framer Motion Variants
const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.3, delayChildren: 0.2 }
  }
};

const itemVariant = {
  hidden: { opacity: 0, y: 100, scale: 0.9, rotateX: -20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    scale: 1, 
    rotateX: 0,
    transition: { type: "spring", stiffness: 50, damping: 20, mass: 1 }
  }
};

const textReveal = {
  hidden: { opacity: 0, y: "150%" },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] } }
};

export default function Home() {
  const imageSectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: imageScroll } = useScroll({
    target: imageSectionRef,
    offset: ["start end", "end start"]
  });

  const imageScale = useTransform(imageScroll, [0, 1], [0.5, 1.5]);
  const imageRotate = useTransform(imageScroll, [0, 1], [15, -15]);

  return (
    <main className="w-full bg-[#050505] min-h-screen text-white selection:bg-(--rose-gold) selection:text-white overflow-hidden">
      
      {/* NAVBAR */}
      <motion.nav 
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 1, ease: "circOut" }}
        className="fixed top-0 w-full z-50 p-6 px-10 flex justify-between items-center bg-[#050505]/40 backdrop-blur-2xl border-b border-white/5"
      >
        <div className="text-sm tracking-[0.2em] font-bold uppercase text-white hover:text-(--rose-gold) transition-colors cursor-pointer">Jacob & Co.</div>
        <div className="text-[10px] tracking-[0.3em] uppercase text-white/50 hidden md:block">Epic X Chrono Rose Gold Baguette</div>
      </motion.nav>

      {/* NEW SCROLL SEQUENCE HERO SECTION */}
      <div className="relative z-20">
         <HeroScrollAnimation />
      </div>

      {/* OVER THE TOP ARCHITECTURE REVEAL */}
      <section className="py-32 md:py-64 px-4 w-full flex justify-center items-center bg-[#050505] relative z-30">
        <motion.div 
          className="max-w-6xl text-center flex flex-col items-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-200px" }}
          variants={containerVariant}
        >
          <div className="overflow-hidden p-4">
             <motion.h2 variants={textReveal} className="text-5xl md:text-[7rem] font-serif leading-[1.1] mb-12">
               The Architecture <br/> of <span className="text-(--rose-gold)">Brilliance.</span>
             </motion.h2>
          </div>
          <motion.div variants={itemVariant} className="h-px w-0 bg-gradient-to-r from-transparent via-white to-transparent mb-12" whileInView={{ width: "100%" }} transition={{ duration: 2 }} />
          <motion.p variants={itemVariant} className="text-2xl md:text-4xl text-white/70 font-light leading-relaxed max-w-4xl mx-auto mix-blend-lighten">
            Meticulously set with baguette-cut diamonds on an 18K Rose Gold chassis. 
            The Epic X Chrono completely dissolves standard form into pure light.
          </motion.p>
        </motion.div>
      </section>

      {/* MASSIVE IMAGE PARALLAX */}
      <section ref={imageSectionRef} className="py-20 w-full h-[60vh] md:h-[120vh] overflow-hidden flex items-center justify-center bg-black relative z-30">
        <motion.div style={{ scale: imageScale, rotate: imageRotate }} className="w-full h-full absolute inset-0 opacity-40">
           <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-(--rose-gold)/20 via-[#050505] to-[#050505]" />
           <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-[300px] h-[500px] md:w-[600px] md:h-[800px] border border-(--rose-gold)/30 rounded-full shadow-[0_0_150px_rgba(183,110,121,0.2)] flex items-center justify-center bg-black/50 backdrop-blur-3xl animate-[pulse_4s_ease-in-out_infinite]">
                <span className="text-white/20 uppercase tracking-widest text-sm font-bold text-center px-4">Watch Imagery Area</span>
             </div>
           </div>
        </motion.div>
        <motion.h3 
          initial={{ opacity: 0, scale: 0.5, filter: "blur(20px)" }}
          whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="relative z-10 text-6xl md:text-[10rem] font-serif text-white tracking-widest uppercase opacity-20 mix-blend-overlay drop-shadow-2xl"
        >
          Masterpiece
        </motion.h3>
      </section>

      {/* CORE SPECIFICATIONS GRID - SPRING ANIMATION */}
      <section className="py-32 md:py-40 px-4 max-w-[90rem] mx-auto relative z-30">
        <motion.div className="mb-32 text-center" initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={containerVariant}>
          <div className="overflow-hidden">
             <motion.h2 variants={textReveal} className="text-4xl md:text-[6rem] font-serif text-white mb-8">Precision Engineering.</motion.h2>
          </div>
          <motion.p variants={itemVariant} className="text-white/50 text-xl md:text-3xl font-light mx-auto max-w-3xl">
            Component perfection designed to dominate extreme elements.
          </motion.p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-200px" }}
          variants={containerVariant}
        >
          <motion.div variants={itemVariant} whileHover={{ scale: 1.05, y: -20 }}>
            <FloatingCard title="Case Size" value="47mm" className="h-64 border border-white/10 bg-[#0A0A0A]" />
          </motion.div>
          <motion.div variants={itemVariant} whileHover={{ scale: 1.05, y: -20 }}>
            <FloatingCard title="Material" value="18K Rose Gold" className="h-64 border border-(--rose-gold)/30 bg-[#0A0A0A]" />
          </motion.div>
          <motion.div variants={itemVariant} whileHover={{ scale: 1.05, y: -20 }}>
            <FloatingCard title="Water Res" value="200m" className="h-64 border border-white/10 bg-[#0A0A0A]" />
          </motion.div>
          <motion.div variants={itemVariant} whileHover={{ scale: 1.05, y: -20 }}>
            <FloatingCard title="Components" value="260 Parts" className="h-64 border border-white/10 bg-[#0A0A0A]" />
          </motion.div>
        </motion.div>
      </section>

      {/* MOVEMENT / CALIBER JCAA05 */}
      <section className="py-32 md:py-64 relative bg-[#020202] border-t border-b border-white/5 overflow-hidden z-30">
        <motion.div 
            initial={{ rotate: 0, opacity: 0 }}
            whileInView={{ rotate: 180, opacity: 1 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] md:w-[60vw] md:h-[60vw] border-[2px] border-dashed border-(--rose-gold)/20 rounded-full"
        />
        
        <motion.div 
          className="relative z-10 max-w-6xl mx-auto px-6 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-200px" }}
          variants={containerVariant}
        >
          <motion.div variants={itemVariant} className="inline-block px-6 py-2 border border-(--rose-gold)/50 rounded-full mb-12 backdrop-blur-md">
             <p className="text-(--rose-gold) uppercase tracking-[0.4em] font-bold text-xs">Caliber JCAA05</p>
          </motion.div>

          <div className="overflow-hidden">
             <motion.h2 variants={textReveal} className="text-6xl md:text-[8rem] font-serif text-white mb-20 leading-[0.9]">
               A mechanical floating heart.
             </motion.h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mt-32 text-left">
            <motion.div variants={itemVariant} className="border-l-[3px] border-(--rose-gold) pl-10">
              <h4 className="text-4xl md:text-5xl font-serif mb-6 text-white">48-Hour Power</h4>
              <p className="text-white/50 text-xl md:text-2xl font-light leading-relaxed">
                Empowered by a self-winding system, the anthracite rotor captures the raw energy of your lifestyle.
              </p>
            </motion.div>
            <motion.div variants={itemVariant} className="border-l-[3px] border-white pl-10">
              <h4 className="text-4xl md:text-5xl font-serif mb-6 text-white">Bi-Compax Logic</h4>
              <p className="text-white/50 text-xl md:text-2xl font-light leading-relaxed">
                Symmetrical dials mirroring the balanced architecture of light, resting seamlessly beneath smoked sapphire.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* FULL SPECS TABLE SECTION */}
      <section className="py-32 px-4 max-w-6xl mx-auto w-full relative z-30">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-200px" }}
          variants={containerVariant}
          className="flex flex-col items-center w-full"
        >
          <motion.h2 variants={itemVariant} className="text-5xl md:text-[7rem] font-serif text-white mb-24 text-center">
            Technical DNA
          </motion.h2>
          <motion.div variants={itemVariant} className="w-full">
            <SpecsTable className="bg-black/60 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.8)] w-full py-16 px-10 md:px-20 backdrop-blur-3xl" />
          </motion.div>
        </motion.div>
      </section>

      {/* FINAL PRICING & CTA REVEAL - HYPER SCALE IN */}
      <section className="py-40 md:py-[30rem] bg-black flex flex-col items-center justify-center text-center px-4 relative z-50 overflow-hidden">
        
        {/* HUGE GRADIENT GLOW */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] bg-(--rose-gold)/20 rounded-full blur-[150px] pointer-events-none" />

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "0px" }}
          variants={containerVariant}
          className="relative z-10"
        >
          <motion.p variants={itemVariant} className="text-white/80 uppercase tracking-[0.5em] font-bold text-sm mb-12 bg-white/5 px-8 py-3 rounded-full inline-block backdrop-blur-xl border border-white/10">Limited Edition • Rare Craft</motion.p>
          
          <div className="overflow-hidden">
             <motion.h2 variants={textReveal} className="text-7xl md:text-[12rem] font-serif text-white tracking-tight leading-[0.8] mb-20 drop-shadow-2xl">
               An Unequaled <br />
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-(--rose-gold) to-white">Legacy.</span>
             </motion.h2>
          </div>
          
          <motion.div variants={itemVariant} className="mt-16 relative flex flex-col items-center group">
            <p className="text-5xl md:text-[6rem] font-light text-white font-serif mb-16 drop-shadow-lg">$240,000</p>
            
            {/* Exploding Button Hover Effect */}
            <motion.button 
               whileHover={{ scale: 1.1 }}
               whileTap={{ scale: 0.95 }}
               className="px-16 py-8 rounded-full border border-(--rose-gold)/50 text-white bg-black/80 hover:bg-(--rose-gold) hover:text-black hover:border-transparent transition-colors duration-500 uppercase tracking-[0.3em] font-extrabold text-sm md:text-lg shadow-[0_0_30px_rgba(183,110,121,0.3)] hover:shadow-[0_0_80px_rgba(183,110,121,0.8)] cursor-pointer"
            >
              Inquire for Private Viewing
            </motion.button>
          </motion.div>
        </motion.div>
      </section>

    </main>
  );
}
