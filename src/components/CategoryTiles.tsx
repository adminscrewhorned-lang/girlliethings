import { motion } from "motion/react";
import { CATEGORIES, Category } from "../data";
import { ArrowUpRight } from "lucide-react";

interface CategoryTilesProps {
  onCategorySelect: (categoryName: "All" | "Bras" | "Panties" | "Sleepwear" | "Bodysuits") => void;
  activeFilter: string;
}

export default function CategoryTiles({ onCategorySelect, activeFilter }: CategoryTilesProps) {
  
  // Map category IDs/names to the corresponding product categories in the shop
  const handleTileClick = (catName: string) => {
    let mappedFilter: "All" | "Bras" | "Panties" | "Sleepwear" | "Bodysuits" = "All";
    if (catName === "Bespoke Lace") mappedFilter = "Bras";
    else if (catName === "Liquid Silk") mappedFilter = "Sleepwear";
    else if (catName === "Sheer Mesh") mappedFilter = "Bodysuits";
    else if (catName === "Sculpted Satin") mappedFilter = "Panties";
    
    onCategorySelect(mappedFilter);
    
    // Smooth scroll down to the product section
    const shopSection = document.getElementById("shop");
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="categories" className="py-20 bg-brand-soft border-y-4 border-brand-black relative overflow-hidden">
      
      {/* Decorative Diagonal Brutalist Strip */}
      <div className="absolute top-0 left-0 right-0 h-4 bg-brand-pink border-b-2 border-brand-black" />
      
      {/* Marquee Banner */}
      <div className="w-full bg-brand-black py-4 border-b-4 border-brand-black overflow-hidden flex select-none mb-16">
        <div className="flex whitespace-nowrap animate-marquee font-display font-bold text-lg text-brand-soft tracking-[0.2em] uppercase">
          <span className="mx-4">⚡ HAND-CUT FRENCH LACE ⚡</span>
          <span className="mx-4">MULTIPLES SIZES XS-XL ⚡</span>
          <span className="mx-4">100% PURE MULBERRY SILK ⚡</span>
          <span className="mx-4">ITALIAN MESH TECHNOLOGY ⚡</span>
          <span className="mx-4">24K GOLD HARDWARE ⚡</span>
          {/* Duplicate for infinite feel */}
          <span className="mx-4">⚡ HAND-CUT FRENCH LACE ⚡</span>
          <span className="mx-4">MULTIPLES SIZES XS-XL ⚡</span>
          <span className="mx-4">100% PURE MULBERRY SILK ⚡</span>
          <span className="mx-4">ITALIAN MESH TECHNOLOGY ⚡</span>
          <span className="mx-4">24K GOLD HARDWARE ⚡</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="mb-12 text-center lg:text-left">
          <span className="font-mono text-xs tracking-widest text-brand-pink font-bold uppercase mb-2 block">
            — THE COLLECTIONS
          </span>
          <h2 className="font-display font-bold text-3xl md:text-5xl tracking-tighter text-brand-black uppercase">
            CHOOSE YOUR FEELING
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {CATEGORIES.map((cat: Category, index: number) => {
            // Give different idle floating timings to create natural wave effect
            const floatDelay = index * 0.4;
            
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                className="relative group"
              >
                {/* Continuous Bobbing Frame */}
                <div 
                  className="animate-float"
                  style={{ animationDelay: `${floatDelay}s` }}
                >
                  {/* Brutalist heavy black backdrop block */}
                  <div className="absolute inset-0 bg-brand-black border-[3px] border-[#0A0A0A] rounded-3xl translate-x-3 translate-y-3 transition-transform duration-300 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
                  
                  {/* Floating Frosted Glass Card */}
                  <button
                    onClick={() => handleTileClick(cat.name)}
                    className="relative w-full aspect-[4/5] glass-panel-pink hover:glass-panel border-[3px] border-[#0A0A0A] rounded-3xl p-4 flex flex-col justify-between text-left cursor-pointer transition-all duration-300"
                  >
                    {/* Category Image - Wrapped in rounded crop */}
                    <div className="w-full h-[60%] overflow-hidden rounded-2xl border-[3px] border-[#0A0A0A] relative">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      {/* Subtle gradient overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>

                    {/* Meta Text */}
                    <div className="mt-4 flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <h3 className="font-display font-bold text-lg md:text-xl tracking-tight text-brand-black uppercase group-hover:text-brand-pink transition-colors">
                            {cat.name}
                          </h3>
                          <span className="font-mono text-[10px] bg-brand-pink text-white font-bold px-2 py-0.5 rounded-none border border-brand-black">
                            {cat.count} ITEMS
                          </span>
                        </div>
                        <p className="font-sans text-xs text-brand-black/70 leading-relaxed font-light line-clamp-2">
                          {cat.tagline}
                        </p>
                      </div>

                      {/* CTA Trigger */}
                      <div className="mt-2 flex items-center gap-1.5 font-display text-[11px] font-bold tracking-widest text-brand-black uppercase group-hover:translate-x-1 transition-transform duration-200">
                        View Collection
                        <ArrowUpRight className="w-3.5 h-3.5 text-brand-pink" />
                      </div>
                    </div>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
