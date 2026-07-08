import { useState } from "react";
import { motion } from "motion/react";
import { X, Star, Ruler, ShoppingCart, ShieldCheck, Heart } from "lucide-react";
import { Product, ProductColor } from "../data";

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: ProductColor) => void;
  onSizeGuideToggle: () => void;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onSizeGuideToggle,
}: ProductDetailModalProps) {
  if (!product) return null;

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || "M");
  const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0] || { name: "Default", hex: "#FF3D81" });
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Blurred Overlay background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/40 backdrop-blur-md"
      />

      {/* Modal Card with Brutalist border and glassmorphism panel */}
      <motion.div
        initial={{ scale: 0.9, y: 50, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.9, y: 50, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 180 }}
        className="relative w-full max-w-4xl bg-white border-4 border-brand-black shadow-brutalist-lg overflow-hidden z-10 grid grid-cols-1 md:grid-cols-12 max-h-[90vh] md:max-h-[85vh]"
      >
        {/* Close Button - Desktop top-right */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-brand-soft border-2 border-brand-black hover:bg-brand-pink hover:text-white hover:translate-x-[2px] hover:translate-y-[2px] shadow-brutalist hover:shadow-none transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left: Product Image Panel - span 5 */}
        <div className="md:col-span-5 relative bg-brand-soft border-b-4 md:border-b-0 md:border-r-4 border-brand-black aspect-[4/3] md:aspect-auto overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute top-4 left-4 bg-brand-pink text-white font-mono text-[10px] font-bold px-2.5 py-1 uppercase border-2 border-brand-black">
            {product.category}
          </div>
        </div>

        {/* Right: Customization & Info Panel - span 7 */}
        <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[50vh] md:max-h-none">
          <div>
            {/* Reviews Summary */}
            <div className="flex items-center gap-2 mb-2">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 fill-current ${
                      i < Math.floor(product.rating) ? "text-amber-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <span className="font-mono text-[11px] font-semibold text-brand-black/70">
                {product.rating} / 5.0 ({product.reviewsCount} verified reviews)
              </span>
            </div>

            {/* Title & Price */}
            <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-brand-black uppercase mb-2">
              {product.name}
            </h3>
            
            <div className="font-display font-bold text-xl text-brand-pink mb-4">
              ${product.price}.00 USD
            </div>

            {/* Description */}
            <p className="font-sans text-xs md:text-sm text-brand-black/80 font-light leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Colors Selection */}
            <div className="mb-5">
              <span className="font-display text-[11px] font-bold tracking-widest text-brand-black uppercase block mb-2">
                Select Shade: <span className="font-sans text-xs font-normal text-brand-black/60 capitalize pl-1">{selectedColor.name}</span>
              </span>
              <div className="flex gap-2.5">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 transition-all cursor-pointer flex items-center justify-center ${
                      selectedColor.name === color.name
                        ? "border-brand-black ring-2 ring-brand-pink"
                        : "border-brand-black/20 hover:border-brand-black/50"
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  >
                    {selectedColor.name === color.name && (
                      <div className="w-2.5 h-2.5 rounded-full bg-white mix-blend-difference" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Sizes Selection */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="font-display text-[11px] font-bold tracking-widest text-brand-black uppercase block">
                  Select Size:
                </span>
                <button
                  onClick={() => {
                    onClose();
                    onSizeGuideToggle();
                  }}
                  className="flex items-center gap-1 font-display text-[10px] font-bold tracking-widest text-brand-pink uppercase hover:underline cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  What's my size?
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-11 px-3 py-2.5 font-display text-xs font-bold border-2 transition-all cursor-pointer ${
                      selectedSize === size
                        ? "bg-brand-black text-white border-brand-black shadow-brutalist-pink"
                        : "bg-white text-brand-black border-brand-black/20 hover:border-brand-black hover:bg-brand-soft"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Tech Specs bullets */}
            <div className="mb-6 p-4.5 bg-brand-soft border-2 border-brand-black/10">
              <h4 className="font-display text-[10px] font-bold tracking-widest text-brand-black uppercase mb-2">
                TECHNICAL COMPOSITION
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 font-sans text-xs text-brand-black/80">
                    <span className="text-brand-pink font-bold mt-0.5">•</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action Row */}
          <div className="flex gap-3.5 mt-4">
            <button
              onClick={() => onAddToCart(product, selectedSize, selectedColor)}
              className="flex-grow flex items-center justify-center gap-3 px-6 py-3.5 bg-brand-pink text-white font-display font-bold text-sm tracking-wider uppercase border-3 border-brand-black shadow-brutalist hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[4px] active:translate-y-[4px] transition-all cursor-pointer"
            >
              <ShoppingCart className="w-4 h-4" />
              Add To Cart
            </button>
            <button
              onClick={() => setIsFavorite(!isFavorite)}
              className={`p-3.5 border-3 border-brand-black hover:bg-brand-soft transition-colors cursor-pointer ${
                isFavorite ? "bg-brand-soft text-brand-pink" : "bg-white text-brand-black"
              }`}
            >
              <Heart className={`w-5 h-5 ${isFavorite ? "fill-current" : ""}`} />
            </button>
          </div>

          <div className="mt-4 flex items-center gap-1.5 justify-center font-sans text-[11px] text-brand-black/50">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-pink" />
            <span>Guaranteed Secure Checkout & Standard Free Return Shipping</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
