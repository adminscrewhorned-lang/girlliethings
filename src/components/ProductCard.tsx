import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Star, Plus, Eye } from "lucide-react";
import { Product } from "../data";

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onViewDetails: (product: Product) => void;
  onQuickAdd: (product: Product, size: string) => void;
}

export default function ProductCard({ product, onViewDetails, onQuickAdd }: ProductCardProps) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [showQuickSizes, setShowQuickSizes] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 to 0.5
    setTilt({ x: x * 10, y: y * -10 }); // maximum 10-degree tilt
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
    setShowQuickSizes(false);
  };

  return (
    <div
      className="relative w-full aspect-[1/1.5] sm:aspect-[1/1.4] md:aspect-[3/4.2] flex flex-col group select-none"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Rigid brutalist drop shadow backing (Grows and shifts on hover) */}
      <div
        className={`absolute inset-0 bg-brand-pink border-[3px] border-[#0A0A0A] transition-all duration-300 ${
          isHovered ? "translate-x-3.5 translate-y-3.5 shadow-brutalist-pink" : "translate-x-2 translate-y-2"
        }`}
      />

      {/* Floating Glass Container with tilt */}
      <div
        onClick={() => onViewDetails(product)}
        onMouseEnter={() => setIsHovered(true)}
        className={`absolute inset-0 border-[3px] border-[#0A0A0A] cursor-pointer overflow-hidden p-3 flex flex-col justify-between transition-all duration-150 glass-panel-pink ${
          isHovered ? "glass-panel -translate-x-1.5 -translate-y-1.5" : ""
        }`}
        style={{
          transform: `perspective(800px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
          transition: isHovered
            ? "transform 0.05s ease-out, background 0.3s, border-color 0.3s"
            : "transform 0.4s ease-out, background 0.3s, border-color 0.3s",
        }}
      >
        {/* Image wrapper */}
        <div className="relative w-full h-[65%] sm:h-[70%] bg-brand-soft overflow-hidden border-2 border-[#0A0A0A]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out"
            style={{
              transform: isHovered ? "scale(1.08)" : "scale(1)",
            }}
            referrerPolicy="no-referrer"
          />

          {/* Quick View and Add Overlay on Desktop */}
          <div className="absolute inset-0 bg-brand-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(product);
              }}
              className="p-3 bg-white border-2 border-brand-black text-brand-black hover:bg-brand-soft rounded-none shadow-brutalist active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
              title="Quick View"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setShowQuickSizes(true);
              }}
              className="p-3 bg-brand-pink border-2 border-brand-black text-white hover:bg-brand-pink/90 rounded-none shadow-brutalist active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all cursor-pointer"
              title="Quick Add to Cart"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Sizing drawer inside card */}
          <AnimatePresence>
            {showQuickSizes && (
              <motion.div
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-0 bottom-0 bg-white/95 backdrop-blur-md border-t-2 border-brand-black p-3 z-10"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="text-[10px] font-display font-bold tracking-widest text-brand-black uppercase mb-1.5 text-center">
                  Select Size
                </div>
                <div className="flex flex-wrap justify-center gap-1.5">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => {
                        onQuickAdd(product, size);
                        setShowQuickSizes(false);
                      }}
                      className="px-2.5 py-1 text-xs font-display font-semibold border border-brand-black hover:bg-brand-pink hover:text-white transition-colors cursor-pointer"
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setShowQuickSizes(false)}
                  className="w-full text-center text-[9px] font-mono tracking-wider text-brand-black/50 hover:text-brand-black mt-2 underline"
                >
                  Cancel
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Category Tag */}
          <div className="absolute top-2 left-2 bg-brand-black border border-white text-[9px] font-mono tracking-widest font-bold text-white px-2 py-0.5 uppercase">
            {product.category}
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-3 flex-grow flex flex-col justify-between">
          <div>
            <h4 className="font-display font-bold text-sm sm:text-base tracking-tight text-brand-black group-hover:text-brand-pink transition-colors uppercase line-clamp-1">
              {product.name}
            </h4>
            
            {/* Reviews */}
            <div className="flex items-center gap-1 mt-1">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3 h-3 fill-current ${
                      i < Math.floor(product.rating) ? "text-amber-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] text-brand-black/50 mt-0.5">
                ({product.reviewsCount})
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-2 pt-2 border-t border-brand-black/10">
            <span className="font-display font-bold text-base text-brand-black">
              ${product.price}.00
            </span>
            <span className="font-display text-[10px] font-bold tracking-widest uppercase text-brand-pink underline">
              View Info
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
