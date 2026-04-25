"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

const FRAME_COUNT = 240;

export default function HeroScrollAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const textsRef = useRef<HTMLDivElement[]>([]);
  
  useEffect(() => {
    // Only register on client side
    gsap.registerPlugin(ScrollTrigger);
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Load images seamlessly
    const images: HTMLImageElement[] = [];
    const imageSeq = { frame: 0 };
    
    // We preload all images
    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      const frameNum = i.toString().padStart(3, "0");
      img.src = `/images/herosection/ezgif-frame-${frameNum}.png`;
      images.push(img);
    }
    
    // Once first image loads, we explicitly set the canvas scale to match natively
    images[0].onload = () => {
      // Set width and height ONCE to prevent DOM reflows and stuttering
      canvas.width = images[0].naturalWidth || 1920;
      canvas.height = images[0].naturalHeight || 1080;
      ctx.drawImage(images[0], 0, 0);
    };

    // Create the master scroll trigger for the image sequence
    // Using scrub: 1 gives it a silky-smooth trailing effect
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 1, // 1 second smoothing
      onUpdate: (self) => {
        // Calculate the smooth frame
        const nextFrame = Math.floor(self.progress * (FRAME_COUNT - 1));
        const img = images[nextFrame];
        
        // Draw to canvas only if the image is ready
        if (img && img.complete && img.naturalWidth > 0) {
          // Clear before draw is better for performance when using mix-blend
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0);
        }
      }
    });

    // Parallax the Canvas itself so the watch "pops up" towards the screen
    gsap.to(canvas, {
      scale: 1.6,
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      }
    });

    // Synchronize Text Animations to specific scroll points
    textsRef.current.forEach((text, i) => {
      if (!text) return;
      // Start offsets for each block: 0%, 30%, 60%
      const startProg = i * 0.3;
      const endProg = startProg + 0.3;
      
      // Fade In
      gsap.fromTo(text, 
        { opacity: 0, y: 150, scale: 0.8 }, 
        { 
          opacity: 1, 
          y: 0, 
          scale: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: `${startProg * 100}% top`,
            end: `${(startProg + 0.1) * 100}% top`,
            scrub: 1,
          }
        }
      );
      
      // Fade Out
      gsap.to(text, {
        opacity: 0,
        y: -150,
        scale: 1.2,
        ease: "power3.in",
        scrollTrigger: {
          trigger: containerRef.current,
          start: `${(endProg - 0.1) * 100}% top`,
          end: `${endProg * 100}% top`,
          scrub: 1,
        }
      });
    });

    return () => {
      // Clean up all triggers on unmount
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[600vh] bg-black">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex justify-center items-center">
        
        {/* MIX BLEND SCREEN forces the images black background to disappear into the websites black background seamlessly */}
        <canvas 
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-contain mix-blend-screen brightness-[1.2] contrast-[1.3] drop-shadow-[0_0_60px_rgba(183,110,121,0.2)]"
        />
        
        {/* Gradient overlays to darken edges */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/40 via-transparent to-[#050505] pointer-events-none" />

        {/* Text 1 */}
        <div ref={el => { if(el) textsRef.current[0] = el; }} className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none text-center px-4 mix-blend-difference opacity-0">
          <h1 className="text-5xl md:text-[8rem] font-serif tracking-tighter text-white drop-shadow-[0_0_20px_rgba(0,0,0,1)]">
            Master Craftsmanship.
          </h1>
          <p className="text-(--rose-gold) text-lg font-bold uppercase tracking-[0.4em] mt-8 bg-black/50 px-8 py-3 rounded-full backdrop-blur-2xl border border-white/10">Scroll Down</p>
        </div>

        {/* Text 2 */}
        <div ref={el => { if(el) textsRef.current[1] = el; }} className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none text-center px-4 mix-blend-difference opacity-0">
          <h2 className="text-5xl md:text-[8rem] font-serif tracking-tighter text-white drop-shadow-[0_0_20px_rgba(0,0,0,1)]">
            Exploded Mechanics.
          </h2>
          <p className="text-white text-xl font-light uppercase tracking-widest mt-8 bg-white/5 px-8 py-3 rounded-full backdrop-blur-2xl border border-white/20">Deconstructed 18K Rose Gold.</p>
        </div>

        {/* Text 3 */}
        <div ref={el => { if(el) textsRef.current[2] = el; }} className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none text-center px-4 mix-blend-difference opacity-0">
          <h2 className="text-5xl md:text-[8rem] font-serif tracking-tighter text-white drop-shadow-[0_0_20px_rgba(0,0,0,1)]">
            Pure Elegance.
          </h2>
          <p className="text-white text-xl font-light uppercase tracking-widest mt-8 bg-white/5 px-8 py-3 rounded-full backdrop-blur-2xl border border-white/20">Caliber JCAA05 Assembly.</p>
        </div>
      </div>
    </div>
  );
}
