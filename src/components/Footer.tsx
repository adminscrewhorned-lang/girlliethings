import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Instagram, Twitter, Mail, CheckCircle, Globe } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubsubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    
    setSubsubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-brand-black text-white border-t-4 border-brand-black pt-12 pb-8 relative overflow-hidden">
      {/* Visual background details */}
      <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-brand-pink/10 rounded-full blur-3xl pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        {/* Main Grid: Newsletter + Brand + Links */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-12 border-b border-white/10">
          
          {/* Column span 5: Brand Identity */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div>
              <div className="font-display font-black tracking-tighter italic text-3xl md:text-4xl text-white select-none uppercase mb-4">
                GIRLLIE THINGS
              </div>
              <p className="font-sans text-xs text-white/60 leading-relaxed font-light max-w-sm mb-6">
                Fusing the unyielding structural boundaries of Neo-Brutalism with the delicate, hyper-tactile, light-catching textures of French lace, sheer mesh, and heavy silk.
              </p>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="w-9 h-9 border border-white/20 hover:border-brand-pink hover:text-brand-pink flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 border border-white/20 hover:border-brand-pink hover:text-brand-pink flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="#"
                  className="w-9 h-9 border border-white/20 hover:border-brand-pink hover:text-brand-pink flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Email support"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Plaster White note */}
            <div className="text-[10px] font-mono tracking-widest uppercase text-white/40 border-l border-brand-pink/40 pl-3">
              ⚡ DELIVERED IN DISCREET PLASTER-WHITE SOLID BOXES
            </div>
          </div>

          {/* Column span 4: Newsletter */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-xs tracking-widest text-white uppercase mb-2">
              JOIN THE CIRCLE
            </h4>
            <p className="font-sans text-xs text-white/50 leading-relaxed font-light">
              Subscribe to unlock early drops, limited edition lace colors, and size restock announcements.
            </p>

            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.form
                  key="sub-form"
                  onSubmit={handleSubscribe}
                  className="flex flex-col sm:flex-row gap-2.5 pt-2"
                >
                  <input
                    type="email"
                    required
                    placeholder="ENTER YOUR EMAIL"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-grow p-3 bg-brand-black border-2 border-brand-pink text-xs text-white font-mono placeholder-white/30 focus:outline-none focus:border-white transition-all rounded-none"
                  />
                  <button
                    type="submit"
                    className="px-5 py-3 glass-panel hover:bg-brand-pink text-brand-black hover:text-white font-display font-bold text-xs tracking-widest uppercase border border-white/20 hover:border-brand-black transition-all cursor-pointer flex items-center justify-center gap-1.5 shrink-0"
                  >
                    Subscribe <Send className="w-3.5 h-3.5" />
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="sub-success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-brand-pink/10 border border-brand-pink text-brand-pink text-xs flex items-center gap-2"
                >
                  <CheckCircle className="w-4 h-4 text-brand-pink shrink-0" />
                  <span className="font-mono font-bold uppercase tracking-wider">
                    SUCCESS! WELCOME TO GIRLLIE CLUB
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Column span 3: Minimal links */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-8">
            <div className="space-y-3.5 font-display text-[11px] font-bold tracking-widest uppercase text-white">
              <div className="text-brand-pink font-semibold text-[10px] mb-2 font-mono">— NAVIGATION</div>
              <a href="#story" className="block hover:text-brand-pink transition-colors">Our Story</a>
              <a href="#coming-soon" className="block hover:text-brand-pink transition-colors">Early Access</a>
            </div>
            
            <div className="space-y-3.5 font-display text-[11px] font-bold tracking-widest uppercase text-white">
              <div className="text-brand-pink font-semibold text-[10px] mb-2 font-mono">— CUSTOMER CARE</div>
              <a href="#coming-soon" className="block hover:text-brand-pink transition-colors">Private Registry</a>
              <a href="mailto:support@girlliethings.com" className="block hover:text-brand-pink transition-colors">Support</a>
            </div>
          </div>

        </div>

        {/* Footer Subtext (Bottom details) */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-[10px] font-mono tracking-widest uppercase text-white/30 gap-4">
          <div className="flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-brand-pink" />
            <span>© 2026 GIRLLIE THINGS CO. ALL RIGHTS RESERVED</span>
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">PRIVACY POLICY</a>
            <a href="#" className="hover:text-white transition-colors">TERMS OF SERVICE</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
