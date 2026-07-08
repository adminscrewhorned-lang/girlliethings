import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { Sparkles, Calendar, Bell, ArrowRight, Star } from "lucide-react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProductDetailModal from "./components/ProductDetailModal";
import SizeGuideModal from "./components/SizeGuideModal";
import CartDrawer, { CartItem } from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import Footer from "./components/Footer";

import { PRODUCTS, Product, ProductColor } from "./data";

export default function App() {
  // Coming soon states
  const [timeLeft, setTimeLeft] = useState({ days: 47, hours: 12, minutes: 30, seconds: 45 });
  const [comingSoonEmail, setComingSoonEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    const target = new Date("2026-08-24T00:00:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const diff = target - now;
      if (diff <= 0) {
        clearInterval(interval);
        return;
      }
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleComingSoonSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (comingSoonEmail.trim() === "") return;
    setIsSubscribed(true);
    setComingSoonEmail("");
    
    // show feedback toast
    const notice = document.createElement("div");
    notice.className = "fixed bottom-6 left-6 z-50 p-4 bg-[#FF3D81] text-white font-display font-bold text-xs border-[3px] border-[#0A0A0A] shadow-[4px_4px_0px_#0A0A0A] animate-bounce";
    notice.innerHTML = `⚡ REGISTERED! YOU ARE NOW ON THE PRIVATE ACCESS LIST.`;
    document.body.appendChild(notice);
    setTimeout(() => notice.remove(), 4000);
  };

  // State managers
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("gt_cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [cartOpen, setCartOpen] = useState(false);
  
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // Shop grid states
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<"All" | "Bras" | "Panties" | "Sleepwear" | "Bodysuits">("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredProducts, setFilteredProducts] = useState<Product[]>(PRODUCTS);

  // Save cart to localstorage whenever it changes
  useEffect(() => {
    localStorage.setItem("gt_cart", JSON.stringify(cart));
  }, [cart]);

  // Story Section 3D Scrolling Parallax Setup
  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: storyScrollY } = useScroll({
    target: storyRef,
    offset: ["start end", "end start"]
  });

  const storyLeftRotateX = useTransform(storyScrollY, [0, 1], [4, -4]);
  const storyLeftRotateY = useTransform(storyScrollY, [0, 1], [-6, 6]);
  const storyLeftY = useTransform(storyScrollY, [0, 1], [25, -25]);



  // Handle product filtering & searching
  useEffect(() => {
    let result = PRODUCTS;
    
    // Category filter
    if (activeCategoryFilter !== "All") {
      result = result.filter((p) => p.category === activeCategoryFilter);
    }

    // Search query
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    setFilteredProducts(result);
  }, [activeCategoryFilter, searchQuery]);

  // Sizing finder mapping
  const handleSelectSizeFilter = (size: string) => {
    // We can filter items that have that size or simply alert the customer they can purchase that size!
    // For this e-commerce experience, we show a success toast or note.
    const notice = document.createElement("div");
    notice.className = "fixed bottom-6 left-6 z-50 p-4 bg-brand-pink text-white font-display font-bold text-xs border-3 border-brand-black shadow-brutalist animate-bounce";
    notice.innerHTML = `⚡ APPLIED APP-WIDE STANDARD SIZE RECOMMENDATION: SIZE ${size}`;
    document.body.appendChild(notice);
    setTimeout(() => notice.remove(), 4000);
  };

  // Cart Handlers
  const handleAddToCart = (product: Product, size: string, color: ProductColor) => {
    setCart((prev) => {
      // Check if item with same configuration already exists in cart
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedSize === size &&
          item.selectedColor.name === color.name
      );

      if (existingIdx > -1) {
        const next = [...prev];
        next[existingIdx].quantity += 1;
        return next;
      } else {
        return [...prev, { product, quantity: 1, selectedSize: size, selectedColor: color }];
      }
    });

    // Close details modal and open cart drawer for immediate positive visual reinforcement
    setSelectedProduct(null);
    setCartOpen(true);
  };

  const handleUpdateQuantity = (index: number, delta: number) => {
    setCart((prev) => {
      const next = [...prev];
      const nextQty = next[index].quantity + delta;
      
      if (nextQty <= 0) {
        next.splice(index, 1);
      } else {
        next[index].quantity = nextQty;
      }
      return next;
    });
  };

  const handleRemoveItem = (index: number) => {
    setCart((prev) => {
      const next = [...prev];
      next.splice(index, 1);
      return next;
    });
  };

  const handleQuickAdd = (product: Product, size: string) => {
    // Quick Add defaults to the first available shade
    const defaultColor = product.colors[0];
    handleAddToCart(product, size, defaultColor);
  };

  const handleCheckoutSuccess = () => {
    setCart([]); // Empty the cart on successful completion
  };

  return (
    <div className="relative min-h-screen bg-[#FFFFFF] overflow-x-hidden selection:bg-brand-pink selection:text-white">
      
      {/* 1. Header Navbar */}
      <Navbar
        cartCount={cart.reduce((s, item) => s + item.quantity, 0)}
        onCartToggle={() => setCartOpen(!cartOpen)}
        onSizeGuideToggle={() => setSizeGuideOpen(true)}
      />

      {/* 2. Interactive 3D Parallax Hero Section */}
      <Hero
        onShopClick={() => {
          const storySection = document.getElementById("story");
          if (storySection) {
            storySection.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }}
        onSizeGuideToggle={() => setSizeGuideOpen(true)}
      />

      {/* 3. Brand Story / "Just For You" full-width banner layout with 3D scroll animations */}
      <section 
        ref={storyRef}
        id="story" 
        className="border-t-4 border-brand-black bg-[#FFFFFF] overflow-hidden"
        style={{ perspective: "1500px" }}
      >
        
        {/* Full-width Neon Solid Pink Brutalist block */}
        <motion.div 
          style={{
            rotateX: storyLeftRotateX,
            rotateY: storyLeftRotateY,
            y: storyLeftY,
            transformStyle: "preserve-3d"
          }}
          className="w-full bg-brand-pink p-8 py-16 md:py-24 md:p-20 flex flex-col justify-center items-center text-white border-b-4 border-brand-black relative min-h-[500px] md:min-h-[600px] text-center"
        >
          
          {/* Subtle decoration detail */}
          <div className="absolute top-8 right-8 font-mono text-[11px] font-bold text-white/50 tracking-widest uppercase">
            EST. 2026 // PARIS — NYC
          </div>

          <div className="max-w-4xl mx-auto space-y-8 flex flex-col items-center justify-center" style={{ transform: "translateZ(30px)" }}>
            <span className="font-mono text-xs tracking-[0.2em] text-white/80 font-bold uppercase block">
              — JUST FOR YOU —
            </span>
            
            <h2 className="font-display font-black text-5xl sm:text-6xl md:text-[6.5rem] leading-[0.85] tracking-tighter uppercase text-white">
              CRAFTED BY <br />
              HAND. FOR <br />
              <span className="text-stroke-white">YOUR SKIN.</span>
            </h2>

            <p className="font-sans text-sm sm:text-base text-white/95 leading-relaxed font-light max-w-2xl mx-auto">
              We design with the belief that base layers should never be boring compromises. By combining brutalist structural confidence with luxury fabrics, GIRLLIE THINGS creates wearable sculpture. Zero irritating labels. Soft plush underwires. Fully adjustable curves. Made just for you, exactly as you are.
            </p>

            {/* Custom interactive quote feature block */}
            <div className="p-6 bg-white/10 backdrop-blur-md border border-white/20 mt-4 max-w-lg text-center mx-auto" style={{ transform: "translateZ(50px)" }}>
              <div className="flex gap-1.5 items-center justify-center text-amber-300 mb-2.5">
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
                <Star className="w-3.5 h-3.5 fill-current" />
              </div>
              <p className="font-sans text-xs italic text-white/90 mb-2 font-light">
                "The underwire support in the Luminescence Corset matches couture pieces, but it fits with comfort like an activewear top."
              </p>
              <div className="font-display font-bold text-[9px] tracking-widest uppercase text-white/70">
                — MARCIE S., CHIEF DESIGN OFFICER
              </div>
            </div>
          </div>
        </motion.div>

      </section>

      {/* 6. High-Fidelity "Coming Soon" Section with 3D Parallax Scroll Animations */}
      <section id="coming-soon" className="py-24 bg-[#FF3D81]/5 border-t-[3px] border-[#0A0A0A] overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-pink/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          
          {/* Section Header */}
          <div className="max-w-3xl mb-16">
            <span className="font-mono text-xs tracking-[0.2em] text-brand-pink font-bold uppercase mb-3 block">
              ⚡ THE PRIVATE ACCESS INITIATIVE
            </span>
            <h2 className="font-display font-black text-4xl md:text-6xl tracking-tighter text-[#0A0A0A] uppercase mb-4 leading-none">
              SOMETHING RAW<br/>IS COMING
            </h2>
            <p className="font-sans text-sm text-[#0A0A0A]/70 leading-relaxed font-medium max-w-xl">
              We are carefully weaving the digital salon. Join our private registry list below to receive immediate access to our inaugural drop before the public launch.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left side: Live Countdown & Newsletter Registries */}
            <div className="lg:col-span-6 space-y-10">
              
              {/* Luxury Countdown Timer */}
              <div className="bg-white/40 backdrop-blur-md border-[3px] border-[#0A0A0A] p-8 shadow-[8px_8px_0px_#0A0A0A] relative rotate-1">
                <div className="absolute -top-3.5 -right-3 bg-white text-brand-pink border-2 border-black font-display font-bold text-[9px] tracking-widest px-2.5 py-0.5 rotate-3 shadow-[2px_2px_0px_#0A0A0A]">
                  T-MINUS
                </div>
                
                <h3 className="font-mono text-xs font-bold tracking-widest text-[#0A0A0A]/40 uppercase mb-4">
                  OFFICIAL PUBLIC DROP 01 COUNTDOWN
                </h3>
                
                <div className="grid grid-cols-4 gap-3 text-center">
                  {[
                    { label: "Days", val: timeLeft.days },
                    { label: "Hours", val: timeLeft.hours },
                    { label: "Mins", val: timeLeft.minutes },
                    { label: "Secs", val: timeLeft.seconds }
                  ].map((unit, uIdx) => (
                    <div key={uIdx} className="bg-white border-2 border-black p-3 shadow-[3px_3px_0px_#FF3D81] flex flex-col justify-center">
                      <span className="font-display font-black text-2xl sm:text-3xl text-brand-black leading-none tracking-tight">
                        {String(unit.val).padStart(2, '0')}
                      </span>
                      <span className="font-mono text-[9px] font-bold text-[#0A0A0A]/50 uppercase mt-1">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Newsletter registry form */}
              <div className="bg-[#0A0A0A] text-white p-8 border-[3px] border-[#0A0A0A] shadow-[8px_8px_0px_#FF3D81] relative -rotate-1">
                <div className="flex items-center gap-2 mb-3">
                  <Calendar className="w-4 h-4 text-brand-pink animate-pulse" />
                  <span className="font-mono text-[10px] font-bold tracking-widest text-brand-pink uppercase">
                    JOIN THE PRIVATE REGISTRY
                  </span>
                </div>
                <h4 className="font-display font-bold text-lg md:text-xl uppercase tracking-tight mb-2">
                  First Order Benefit Access
                </h4>
                <p className="text-xs text-white/60 leading-relaxed font-light mb-6">
                  Registrants receive 15% off their first order (Code: <span className="text-brand-pink font-bold">GTGIRL15</span>) and private entry to standard size launches.
                </p>

                {isSubscribed ? (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-4 bg-brand-pink/20 border-2 border-brand-pink text-brand-pink font-display font-bold text-xs uppercase tracking-wider text-center"
                  >
                    🎉 ACCREDITED. Welcome to the Private Registry.
                  </motion.div>
                ) : (
                  <form onSubmit={handleComingSoonSignup} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="email"
                      required
                      placeholder="ENTER YOUR EMAIL FOR EARLY ACCESS..."
                      value={comingSoonEmail}
                      onChange={(e) => setComingSoonEmail(e.target.value)}
                      className="flex-1 p-3.5 bg-white/10 text-xs font-mono text-white placeholder-white/30 border-2 border-white/20 focus:outline-none focus:border-brand-pink focus:bg-white/15 transition-all rounded-none"
                    />
                    <button
                      type="submit"
                      className="px-6 py-3.5 bg-brand-pink text-white font-display font-bold text-xs uppercase tracking-widest border-2 border-brand-pink hover:bg-white hover:text-[#0A0A0A] hover:border-white active:translate-y-[2px] transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0"
                    >
                      REGISTER
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>

            </div>

            {/* Right side: Elegant 3D Parallax Swoosh Cards */}
            <div className="lg:col-span-6 space-y-6 relative flex flex-col justify-center min-h-[500px]">
              
              {/* Swatch Swatch Card 1 */}
              <motion.div
                initial={{ transform: "perspective(1200px) rotateX(25deg) rotateY(-20deg) translateZ(-80px)", opacity: 0 }}
                whileInView={{ transform: "perspective(1200px) rotateX(10deg) rotateY(-8deg) translateZ(0)", opacity: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/60 backdrop-blur-md border-[3px] border-[#0A0A0A] p-5 shadow-[6px_6px_0px_#0A0A0A] flex items-center gap-4 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#0A0A0A] transition-all duration-300"
              >
                <div className="w-16 h-16 bg-[#FF3D81]/10 rounded-xl border-2 border-black flex items-center justify-center shrink-0 font-display font-black text-[#FF3D81]">
                  SILK
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-display font-bold text-xs uppercase tracking-widest">DRAFT 01 — MULTIPLY SILK SLIPS</span>
                    <span className="font-mono text-[9px] bg-brand-pink text-white px-1.5 py-0.5 rounded-none font-bold">STITCHED</span>
                  </div>
                  <p className="text-xs text-[#0A0A0A]/60 font-medium">
                    100% natural organic mulberry silk woven in Lyon. High-cut slit back lines.
                  </p>
                </div>
              </motion.div>

              {/* Swatch Swatch Card 2 */}
              <motion.div
                initial={{ transform: "perspective(1200px) rotateX(25deg) rotateY(-20deg) translateZ(-80px)", opacity: 0 }}
                whileInView={{ transform: "perspective(1200px) rotateX(8deg) rotateY(-10deg) translateZ(0)", opacity: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/60 backdrop-blur-md border-[3px] border-[#0A0A0A] p-5 shadow-[6px_6px_0px_#0A0A0A] flex items-center gap-4 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#0A0A0A] transition-all duration-300 ml-4 lg:ml-8"
              >
                <div className="w-16 h-16 bg-brand-pink text-white rounded-xl border-2 border-black flex items-center justify-center shrink-0 font-display font-black">
                  LACE
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-display font-bold text-xs uppercase tracking-widest">DRAFT 02 — FRENCH FLORAL CUTS</span>
                    <span className="font-mono text-[9px] bg-[#0A0A0A] text-white px-1.5 py-0.5 rounded-none font-bold">READY</span>
                  </div>
                  <p className="text-xs text-[#0A0A0A]/60 font-medium">
                    Symmetrically arranged luxury lace with comfort lining elements.
                  </p>
                </div>
              </motion.div>

              {/* Swatch Swatch Card 3 */}
              <motion.div
                initial={{ transform: "perspective(1200px) rotateX(25deg) rotateY(-20deg) translateZ(-80px)", opacity: 0 }}
                whileInView={{ transform: "perspective(1200px) rotateX(12deg) rotateY(-5deg) translateZ(0)", opacity: 1 }}
                viewport={{ once: false, amount: 0.15 }}
                transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white/60 backdrop-blur-md border-[3px] border-[#0A0A0A] p-5 shadow-[6px_6px_0px_#0A0A0A] flex items-center gap-4 hover:translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0px_#0A0A0A] transition-all duration-300 ml-8 lg:ml-16"
              >
                <div className="w-16 h-16 bg-[#0A0A0A] text-white rounded-xl border-2 border-black flex items-center justify-center shrink-0 font-display font-black">
                  MESH
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-display font-bold text-xs uppercase tracking-widest">DRAFT 03 — AURA BODYSUITS</span>
                    <span className="font-mono text-[9px] bg-yellow-400 text-black px-1.5 py-0.5 rounded-none font-bold">FINALIZING</span>
                  </div>
                  <p className="text-xs text-[#0A0A0A]/60 font-medium">
                    Sculpting mesh structures built for maximum comfort and skin safety.
                  </p>
                </div>
              </motion.div>

            </div>

          </div>

        </div>
      </section>

      {/* 7. Footer Newsletter & Credits */}
      <Footer />

      {/* MODALS & DRAWERS (AnimatePresence Layer) */}
      <AnimatePresence>
        
        {/* Sizing Finder Guide Quiz Modal */}
        {sizeGuideOpen && (
          <SizeGuideModal
            onClose={() => setSizeGuideOpen(false)}
            onSelectSizeFilter={handleSelectSizeFilter}
          />
        )}

        {/* Product Quick-View details Modal */}
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onAddToCart={handleAddToCart}
            onSizeGuideToggle={() => setSizeGuideOpen(true)}
          />
        )}

        {/* Shopping Cart Slider Drawer */}
        {cartOpen && (
          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onCheckout={() => {
              setCartOpen(false);
              setCheckoutOpen(true);
            }}
          />
        )}

        {/* Secure checkout payment & confirmation Modal */}
        {checkoutOpen && (
          <CheckoutModal
            isOpen={checkoutOpen}
            onClose={() => setCheckoutOpen(false)}
            cart={cart}
            onSuccess={handleCheckoutSuccess}
          />
        )}

      </AnimatePresence>

    </div>
  );
}
