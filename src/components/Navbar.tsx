import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ShoppingBag, Sparkles, HelpCircle } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onCartToggle: () => void;
  onSizeGuideToggle: () => void;
}

export default function Navbar({ cartCount, onCartToggle, onSizeGuideToggle }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-white/70 backdrop-blur-xl border-b-[3px] border-[#0A0A0A] shadow-[0_4px_0_0_rgba(10,10,10,1)]"
          : "py-5 bg-white/40 backdrop-blur-md border-b-[3px] border-[#0A0A0A]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Brand Logo - Left */}
        <a href="#" className="group relative">
          <div className="font-display font-black tracking-tighter italic text-2xl md:text-3xl text-brand-black select-none uppercase">
            GIRLLIE THINGS
          </div>
          <div className="absolute -bottom-1 left-0 w-0 h-1 bg-brand-pink transition-all duration-300 group-hover:w-full" />
        </a>

        {/* Navigation Links - Center (Hidden on small mobile, elegant flex on md) */}
        <nav className="hidden md:flex items-center gap-10 text-xs font-bold uppercase tracking-widest text-brand-black">
          <a
            href="#story"
            className="hover:text-brand-pink transition-colors relative py-1 group"
          >
            Our Story
            <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-pink scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
          </a>
          <button
            onClick={onSizeGuideToggle}
            className="flex items-center gap-1.5 hover:text-brand-pink transition-colors cursor-pointer py-1 group uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-brand-pink animate-pulse" />
            Size Finder
          </button>
        </nav>

        {/* Utilities - Right */}
        <div className="flex items-center gap-4">
          {/* Sizing button for mobile */}
          <button
            onClick={onSizeGuideToggle}
            className="md:hidden flex items-center justify-center p-2 rounded-full hover:bg-brand-soft transition-colors cursor-pointer"
            aria-label="Sizing Finder"
          >
            <HelpCircle className="w-5 h-5 text-brand-black hover:text-brand-pink" />
          </button>

          {/* Cart Bag Trigger */}
          <button
            onClick={onCartToggle}
            className="relative flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-brand-soft border-[3px] border-[#0A0A0A] font-display font-bold text-xs uppercase tracking-widest shadow-[4px_4px_0px_#0A0A0A] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
            aria-label="Toggle Cart"
          >
            <span className="text-xs font-bold uppercase">Bag ({cartCount})</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
