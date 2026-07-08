import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Ruler, Sparkles, AlertCircle, ArrowRight, ArrowLeft, RefreshCw, Check } from "lucide-react";

interface SizeGuideModalProps {
  onClose: () => void;
  onSelectSizeFilter: (size: string) => void;
}

export default function SizeGuideModal({ onClose, onSelectSizeFilter }: SizeGuideModalProps) {
  const [step, setStep] = useState(1);
  const [underbust, setUnderbust] = useState(32); // in inches
  const [bust, setBust] = useState(35); // in inches

  // Calculations
  const calculateResult = () => {
    // Band Size: Underbust even? add 4. Odd? add 5.
    const band = underbust % 2 === 0 ? underbust + 4 : underbust + 5;
    
    // Cup Size: Bust - Band
    const diff = bust - band;
    let cup = "AA";
    if (diff === 1) cup = "A";
    else if (diff === 2) cup = "B";
    else if (diff === 3) cup = "C";
    else if (diff === 4) cup = "D";
    else if (diff === 5) cup = "DD (E)";
    else if (diff === 6) cup = "DDD (F)";
    else if (diff > 6) cup = "G+";

    // Map to Standard Size (XS, S, M, L, XL)
    let standardSize = "M";
    if (band <= 32) {
      standardSize = diff <= 2 ? "XS" : "S";
    } else if (band === 34) {
      standardSize = diff <= 2 ? "S" : "M";
    } else if (band === 36) {
      standardSize = diff <= 2 ? "M" : "L";
    } else if (band === 38) {
      standardSize = diff <= 2 ? "L" : "XL";
    } else {
      standardSize = "XL";
    }

    return { braSize: `${band}${cup}`, standardSize };
  };

  const { braSize, standardSize } = calculateResult();

  // Handle bust adjustments to prevent physically impossible entries
  const handleUnderbustChange = (val: number) => {
    setUnderbust(val);
    if (bust <= val) {
      setBust(val + 1);
    }
  };

  const resetQuiz = () => {
    setStep(1);
    setUnderbust(32);
    setBust(35);
  };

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

      {/* Modal with brutalist border and pink layout */}
      <motion.div
        initial={{ scale: 0.95, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 30, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-lg bg-white border-4 border-brand-black shadow-brutalist-lg z-10 overflow-hidden"
      >
        {/* Header decoration */}
        <div className="bg-brand-black p-4 flex items-center justify-between text-white border-b-4 border-brand-black">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-brand-pink" />
            <span className="font-display font-bold text-sm tracking-widest uppercase">
              FIT FINDER LAB
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1 bg-white border border-brand-black text-brand-black hover:bg-brand-pink hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step indicator bar */}
        <div className="w-full h-2 bg-brand-soft flex">
          <div
            className="bg-brand-pink h-full transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>

        {/* Main Content Pane */}
        <div className="p-6 md:p-8">
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Underbust */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col"
              >
                <div className="flex justify-between items-center mb-4">
                  <span className="font-mono text-xs font-bold text-brand-pink uppercase tracking-wider">
                    Step 01 / 03
                  </span>
                  <span className="font-display font-bold text-xs bg-brand-soft text-brand-black px-2.5 py-1 border border-brand-black">
                    UNDERBUST MEASUREMENT
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl md:text-2xl text-brand-black uppercase tracking-tight mb-3">
                  Measure your ribcage
                </h3>
                
                <p className="font-sans text-xs text-brand-black/70 leading-relaxed font-light mb-6">
                  Wrap a soft measuring tape snugly around your ribcage, directly beneath your bust where the band would sit. Keep it completely flat and level.
                </p>

                {/* Slider Control */}
                <div className="p-6 bg-brand-soft border-2 border-brand-black mb-6">
                  <div className="flex justify-between items-baseline mb-3">
                    <span className="font-display text-[11px] font-bold text-brand-black uppercase">
                      Ribcage Size:
                    </span>
                    <span className="font-display font-bold text-3xl text-brand-pink">
                      {underbust} <span className="text-sm font-sans text-brand-black font-normal">in</span>
                    </span>
                  </div>
                  
                  <input
                    type="range"
                    min="28"
                    max="44"
                    step="1"
                    value={underbust}
                    onChange={(e) => handleUnderbustChange(parseInt(e.target.value))}
                    className="w-full accent-brand-pink h-2 bg-white border border-brand-black cursor-pointer"
                  />
                  
                  <div className="flex justify-between text-[10px] font-mono font-bold text-brand-black/40 mt-1.5">
                    <span>28" (XS)</span>
                    <span>36" (M)</span>
                    <span>44" (XL)</span>
                  </div>
                </div>

                {/* Arrow Action */}
                <button
                  onClick={() => setStep(2)}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-brand-black text-white font-display font-bold text-xs tracking-widest uppercase border-2 border-brand-black shadow-brutalist hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                >
                  Continue to Bust
                  <ArrowRight className="w-4 h-4 text-brand-pink" />
                </button>
              </motion.div>
            )}

            {/* STEP 2: Bust */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col"
              >
                <div className="flex justify-between items-center mb-4">
                  <button
                    onClick={() => setStep(1)}
                    className="flex items-center gap-1 font-display text-[10px] font-bold text-brand-black hover:text-brand-pink uppercase"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                  <span className="font-display font-bold text-xs bg-brand-soft text-brand-black px-2.5 py-1 border border-brand-black">
                    BUST MEASUREMENT
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl md:text-2xl text-brand-black uppercase tracking-tight mb-3">
                  Measure the fullest part
                </h3>
                
                <p className="font-sans text-xs text-brand-black/70 leading-relaxed font-light mb-6">
                  Measure around the fullest part of your bust (usually centered over the nipples). Keep the tape flat against your back, but loose enough to not compress your chest.
                </p>

                {/* Slider Control */}
                <div className="p-6 bg-brand-soft border-2 border-brand-black mb-6">
                  <div className="flex justify-between items-baseline mb-3">
                    <span className="font-display text-[11px] font-bold text-brand-black uppercase">
                      Bust Size:
                    </span>
                    <span className="font-display font-bold text-3xl text-brand-pink">
                      {bust} <span className="text-sm font-sans text-brand-black font-normal">in</span>
                    </span>
                  </div>
                  
                  <input
                    type="range"
                    min={underbust + 1}
                    max={underbust + 10}
                    step="1"
                    value={bust}
                    onChange={(e) => setBust(parseInt(e.target.value))}
                    className="w-full accent-brand-pink h-2 bg-white border border-brand-black cursor-pointer"
                  />
                  
                  <div className="flex justify-between text-[10px] font-mono font-bold text-brand-black/40 mt-1.5">
                    <span>{underbust + 1}"</span>
                    <span>{underbust + 5}"</span>
                    <span>{underbust + 10}"</span>
                  </div>
                </div>

                {/* Arrow Action */}
                <button
                  onClick={() => setStep(3)}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-brand-pink text-white font-display font-bold text-xs tracking-widest uppercase border-2 border-brand-black shadow-brutalist hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                >
                  Generate Sizing Fit
                  <Sparkles className="w-4 h-4 text-white" />
                </button>
              </motion.div>
            )}

            {/* STEP 3: Result */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col text-center items-center"
              >
                <div className="w-12 h-12 bg-brand-pink/10 border-2 border-brand-pink rounded-full flex items-center justify-center mb-4">
                  <Check className="w-6 h-6 text-brand-pink" />
                </div>

                <span className="font-mono text-xs font-bold text-brand-pink uppercase tracking-widest mb-1">
                  YOUR CUSTOM FIT RESULTS
                </span>
                
                <h3 className="font-display font-bold text-2xl text-brand-black uppercase tracking-tight mb-5">
                  THE PERFECT COMBINATION
                </h3>

                {/* Results display boxes */}
                <div className="grid grid-cols-2 gap-4 w-full mb-6">
                  {/* Bra size box */}
                  <div className="p-4 bg-brand-soft border-3 border-brand-black flex flex-col justify-center items-center">
                    <span className="font-mono text-[9px] font-bold text-brand-black/50 uppercase tracking-wider mb-1">
                      Calculated Bra Size
                    </span>
                    <span className="font-display font-bold text-3xl text-brand-black">
                      {braSize}
                    </span>
                  </div>

                  {/* Standard size box */}
                  <div className="p-4 bg-brand-pink text-white border-3 border-brand-black flex flex-col justify-center items-center shadow-brutalist">
                    <span className="font-mono text-[9px] font-bold text-white/70 uppercase tracking-wider mb-1">
                      Apparel Size
                    </span>
                    <span className="font-display font-bold text-3xl">
                      {standardSize}
                    </span>
                  </div>
                </div>

                {/* Helpful prompt */}
                <div className="p-4 bg-brand-soft border-2 border-brand-black text-left flex gap-3 mb-6">
                  <AlertCircle className="w-5 h-5 text-brand-pink shrink-0 mt-0.5" />
                  <p className="font-sans text-xs text-brand-black/80 font-light leading-relaxed">
                    Based on your ribcage of <strong className="font-bold">{underbust}"</strong> and bust of <strong className="font-bold">{bust}"</strong>, you fit a <strong className="font-bold">{braSize}</strong>. We recommend shopping our <strong className="font-bold">Size {standardSize}</strong> for all bralettes, slips, and bodysuits.
                  </p>
                </div>

                {/* Action buttons */}
                <div className="flex flex-col gap-2 w-full">
                  <button
                    onClick={() => {
                      onSelectSizeFilter(standardSize);
                      onClose();
                    }}
                    className="w-full py-3 bg-brand-pink text-white font-display font-bold text-xs tracking-widest uppercase border-2 border-brand-black shadow-brutalist hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                  >
                    View size {standardSize} items
                  </button>

                  <button
                    onClick={resetQuiz}
                    className="w-full py-3.5 bg-white text-brand-black hover:bg-brand-soft font-display font-bold text-xs tracking-widest uppercase border-2 border-brand-black flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Re-calculate Fit
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
