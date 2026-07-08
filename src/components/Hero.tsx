import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Sparkles } from "lucide-react";

import heroLingerieImg from "../assets/images/hero_lingerie_1783533868835.jpg";

interface HeroProps {
  onShopClick: () => void;
  onSizeGuideToggle: () => void;
}

export default function Hero({ onShopClick, onSizeGuideToggle }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // useScroll for beautiful 3D scroll animations
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Parallax mapping for Left Text Card
  const cardRotateX = useTransform(scrollYProgress, [0, 1], [-1, 8]);
  const cardRotateY = useTransform(scrollYProgress, [0, 1], [-1, -8]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const cardScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  // Parallax mapping for Right Image container
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const imageRotateX = useTransform(scrollYProgress, [0, 1], [0, -8]);
  const imageRotateY = useTransform(scrollYProgress, [0, 1], [0, 12]);

  // Layered 3D parallax offsets for the glass badges
  const overlay1Y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const overlay2Y = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const backingY = useTransform(scrollYProgress, [0, 1], [0, 20]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setTilt({ x: x * 12, y: y * -12 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen pt-28 pb-16 px-4 md:px-8 flex items-center bg-[#FFFFFF] overflow-hidden"
      style={{ perspective: "1500px" }}
    >
      {/* Background brutalist elements */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#FF3D81]/10 border-[3px] border-[#0A0A0A] -z-10 translate-x-12 translate-y-12 hidden lg:block" />
      <div className="absolute bottom-12 left-12 w-64 h-64 bg-brand-pink/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left: Text & Brand Statement (Neo-Brutalist Card) - Column span 7 */}
        <div className="lg:col-span-7 flex flex-col justify-center order-2 lg:order-1">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            style={{ 
              rotateX: cardRotateX, 
              rotateY: cardRotateY, 
              y: cardY, 
              scale: cardScale,
              transformStyle: "preserve-3d"
            }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="p-8 md:p-12 bg-brand-pink border-[3px] border-[#0A0A0A] shadow-[12px_12px_0px_#0A0A0A] -rotate-1 relative text-white"
          >
            {/* Absolute accent element */}
            <div className="absolute -top-6 -right-6 bg-white text-[#0A0A0A] font-display font-bold text-xs tracking-widest px-4 py-2 border-[3px] border-[#0A0A0A] flex items-center gap-1.5 shadow-[4px_4px_0px_#FF3D81] rotate-3">
              <Sparkles className="w-3.5 h-3.5 text-brand-pink animate-spin" />
              AW/24 DROP
            </div>

            <span className="font-display text-xs tracking-[0.25em] text-white/80 font-bold uppercase mb-4 block">
              GIRLLIE THINGS COLLECTION
            </span>
            
            <h1 className="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.85] uppercase tracking-tighter text-white mb-6">
              SOFTNESS<br/>IS YOUR<br/>POWER
            </h1>

            <p className="font-sans text-sm font-medium leading-relaxed mb-8 text-white/90 max-w-md">
              The AW/24 Collection. Engineered for confidence, designed for the female form. High-cut silhouettes meet delicate French floral lace and luxury mulberry silk.
            </p>

            {/* Brutalist Call to Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onShopClick}
                className="flex items-center justify-center gap-3 px-8 py-4 bg-white text-[#0A0A0A] font-display font-bold text-sm tracking-wider uppercase border-[3px] border-[#0A0A0A] shadow-[6px_6px_0px_#0A0A0A] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] active:translate-x-[6px] active:translate-y-[6px] transition-all duration-150 cursor-pointer"
              >
                Shop the Drop
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={onSizeGuideToggle}
                className="flex items-center justify-center gap-2.5 px-8 py-4 bg-[#0A0A0A] text-white font-display font-bold text-sm tracking-wider uppercase border-[3px] border-[#0A0A0A] shadow-[6px_6px_0px_#FF3D81] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] active:translate-x-[6px] active:translate-y-[6px] transition-all duration-150 cursor-pointer"
              >
                Find Your Fit
              </button>
            </div>
          </motion.div>

          {/* Subtext info under the card */}
          <div className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[11px] font-mono tracking-widest uppercase text-brand-black/60 pl-2">
            <div>⚡ PREMIUM PARISIAN SILK</div>
            <div>⚡ COMPLEMENTARY SHIPPING OVER $150</div>
            <div>⚡ DISCREET PLASTER-WHITE PACKAGING</div>
          </div>
        </div>

        {/* Right: Immersive Editorial Image (Glass layered over brutalist background) - Column span 5 */}
        <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center relative">
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="relative w-full max-w-[380px] lg:max-w-[420px] aspect-[3/4] cursor-none"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transformStyle: "preserve-3d" }}
          >
            {/* Rigid Brutalist backing card */}
            <motion.div 
              style={{ y: backingY }}
              className="absolute inset-0 bg-[#FF3D81]/10 border-[3px] border-[#0A0A0A] translate-x-4 translate-y-4" 
            />
            
            {/* Frosted glass frame containing the product photography */}
            <motion.div
              className="absolute inset-0 overflow-hidden border-[3px] border-[#0A0A0A] glass-panel flex items-center justify-center transition-all duration-100 ease-out"
              style={{
                transform: `perspective(1200px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
                boxShadow: scrolledBackingShadow(tilt.x, tilt.y),
                y: imageY,
                rotateX: imageRotateX,
                rotateY: imageRotateY
              }}
            >
              <img
                src={heroLingerieImg}
                alt="Girllie Things Luxury Silk Slip Editorial"
                className="w-full h-full object-cover select-none pointer-events-none transition-transform duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
              
              {/* Subtle light reflections on Glass */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 pointer-events-none" />
              
              {/* Overlay Glass Tag */}
              <div className="absolute bottom-6 left-6 right-6 p-4 glass-panel border border-white/40 text-brand-black">
                <div className="font-display font-bold text-sm uppercase tracking-wider">
                  The Liquid Silk Slip
                </div>
                <div className="flex justify-between items-center mt-1">
                  <span className="font-sans text-xs text-brand-black/70">
                    Collection 01 — Rosewater Blush
                  </span>
                </div>
              </div>
            </motion.div>

            {/* FLOATING GLASS OVERLAYS from Editorial Theme - Dynamic Parallax Scroll */}
            <motion.div 
              style={{ y: overlay1Y, z: 50 }}
              className="absolute -top-10 -right-10 w-48 bg-white/20 backdrop-blur-lg border border-white/40 shadow-2xl rounded-2xl p-4 flex flex-col justify-between text-brand-black hover:scale-105 transition-transform duration-300 hidden md:flex"
            >
              <div className="space-y-1">
                <span className="block text-[9px] font-black uppercase tracking-widest opacity-60">Featured</span>
                <h3 className="text-xs font-black uppercase leading-none">Aura Mesh Bodysuit</h3>
              </div>
              <div className="flex justify-between items-end mt-4">
                <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">Collection 01</span>
              </div>
            </motion.div>

            <motion.div 
              style={{ y: overlay2Y, z: 80 }}
              className="absolute bottom-10 -left-12 w-64 h-32 bg-white/30 backdrop-blur-xl border border-white/50 shadow-xl rounded-3xl p-4 flex items-center gap-3 rotate-3 text-brand-black hover:scale-105 transition-transform duration-300 hidden md:flex"
            >
               <div className="w-16 h-full bg-[#0A0A0A] rounded-xl flex items-center justify-center">
                  <span className="text-[#FF3D81] font-black text-xl">15%</span>
               </div>
               <div>
                  <p className="text-[10px] font-black uppercase tracking-tight">First Order Reward</p>
                  <p className="text-[9px] uppercase opacity-70">Code: GTGIRL15</p>
               </div>
            </motion.div>

          </motion.div>
        </div>

      </div>
    </section>
  );
}

// Generate dynamic 3D soft shadows based on mouse tilt
function scrolledBackingShadow(tx: number, ty: number): string {
  const shadowX = -tx * 1.5;
  const shadowY = ty * 1.5;
  return `${shadowX}px ${shadowY}px 24px rgba(255, 61, 129, 0.15), 0px 8px 32px rgba(10, 10, 10, 0.08)`;
}
