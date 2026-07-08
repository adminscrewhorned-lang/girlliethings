import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ShieldCheck, CheckCircle, CreditCard, Lock, ArrowLeft } from "lucide-react";
import { CartItem } from "./CartDrawer";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onSuccess: () => void;
}

export default function CheckoutModal({ isOpen, onClose, cart, onSuccess }: CheckoutModalProps) {
  if (!isOpen) return null;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
  });

  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 150;
  const shipping = subtotal >= freeShippingThreshold ? 0 : 15;
  const total = subtotal + shipping;

  // Detect card brand dynamically
  const getCardBrand = () => {
    if (formData.cardNumber.startsWith("4")) return "VISA";
    if (formData.cardNumber.startsWith("5")) return "MASTERCARD";
    if (formData.cardNumber.startsWith("3")) return "AMEX";
    return "UNKNOWN";
  };

  const handleInputChange = (field: string, value: string) => {
    // Format card number with spaces
    if (field === "cardNumber") {
      const sanitized = value.replace(/\D/g, "").slice(0, 16);
      const matches = sanitized.match(/\d{4,16}/g);
      const match = (matches && matches[0]) || "";
      const parts = [];

      for (let i = 0, len = match.length; i < len; i += 4) {
        parts.push(match.substring(i, i + 4));
      }

      setFormData({ ...formData, [field]: parts.length > 0 ? parts.join(" ") : sanitized });
      return;
    }

    // Format expiry (MM/YY)
    if (field === "cardExpiry") {
      const sanitized = value.replace(/\D/g, "").slice(0, 4);
      if (sanitized.length >= 3) {
        setFormData({ ...formData, [field]: `${sanitized.slice(0, 2)}/${sanitized.slice(2, 4)}` });
      } else {
        setFormData({ ...formData, [field]: sanitized });
      }
      return;
    }

    // Limit CVV
    if (field === "cardCvv") {
      const sanitized = value.replace(/\D/g, "").slice(0, 4);
      setFormData({ ...formData, [field]: sanitized });
      return;
    }

    setFormData({ ...formData, [field]: value });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Required";
    if (!formData.email.includes("@")) newErrors.email = "Invalid email";
    if (!formData.address.trim()) newErrors.address = "Required";
    if (!formData.city.trim()) newErrors.city = "Required";
    if (!formData.zip.trim()) newErrors.zip = "Required";
    if (formData.cardNumber.replace(/\s/g, "").length < 13) newErrors.cardNumber = "Invalid card";
    if (formData.cardExpiry.length < 5) newErrors.cardExpiry = "Invalid expiry";
    if (formData.cardCvv.length < 3) newErrors.cardCvv = "Invalid CVV";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Simulate successful API response
    const generatedId = `GT-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderId(generatedId);
    setIsSuccess(true);
  };

  const handleFinish = () => {
    onSuccess(); // empty the cart and close
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Blurred Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/40 backdrop-blur-md"
      />

      <motion.div
        initial={{ scale: 0.95, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 30, opacity: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-3xl bg-white border-4 border-brand-black shadow-brutalist-lg overflow-hidden z-10 grid grid-cols-1 md:grid-cols-12 max-h-[90vh]"
      >
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              key="checkout-form"
              className="md:col-span-12 grid grid-cols-1 md:grid-cols-12 h-full overflow-y-auto max-h-[90vh]"
            >
              {/* Left: Checkout Form - Span 7 */}
              <div className="md:col-span-7 p-6 md:p-8 border-b-4 md:border-b-0 md:border-r-4 border-brand-black">
                <div className="flex items-center gap-2 mb-6">
                  <Lock className="w-4 h-4 text-brand-pink" />
                  <span className="font-display font-bold text-xs tracking-widest text-brand-black uppercase">
                    SECURE BRUTALIST PAYMENT
                  </span>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Contact Info */}
                  <div>
                    <label className="font-display text-[10px] font-bold tracking-widest uppercase block text-brand-black mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      className={`w-full p-2.5 bg-brand-soft border-2 border-brand-black text-xs font-sans rounded-none focus:outline-none focus:bg-white focus:shadow-brutalist transition-all ${
                        errors.name ? "border-brand-pink" : ""
                      }`}
                    />
                  </div>

                  <div>
                    <label className="font-display text-[10px] font-bold tracking-widest uppercase block text-brand-black mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="jane@girlliethings.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      className={`w-full p-2.5 bg-brand-soft border-2 border-brand-black text-xs font-sans rounded-none focus:outline-none focus:bg-white focus:shadow-brutalist transition-all ${
                        errors.email ? "border-brand-pink" : ""
                      }`}
                    />
                  </div>

                  {/* Shipping Address */}
                  <div>
                    <label className="font-display text-[10px] font-bold tracking-widest uppercase block text-brand-black mb-1">
                      Shipping Address
                    </label>
                    <input
                      type="text"
                      placeholder="742 Evergreen Terrace"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                      className={`w-full p-2.5 bg-brand-soft border-2 border-brand-black text-xs font-sans rounded-none focus:outline-none focus:bg-white focus:shadow-brutalist transition-all ${
                        errors.address ? "border-brand-pink" : ""
                      }`}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-display text-[10px] font-bold tracking-widest uppercase block text-brand-black mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        placeholder="Springfield"
                        value={formData.city}
                        onChange={(e) => handleInputChange("city", e.target.value)}
                        className={`w-full p-2.5 bg-brand-soft border-2 border-brand-black text-xs font-sans rounded-none focus:outline-none focus:bg-white focus:shadow-brutalist transition-all ${
                          errors.city ? "border-brand-pink" : ""
                        }`}
                      />
                    </div>
                    <div>
                      <label className="font-display text-[10px] font-bold tracking-widest uppercase block text-brand-black mb-1">
                        ZIP / Postal Code
                      </label>
                      <input
                        type="text"
                        placeholder="90210"
                        value={formData.zip}
                        onChange={(e) => handleInputChange("zip", e.target.value)}
                        className={`w-full p-2.5 bg-brand-soft border-2 border-brand-black text-xs font-sans rounded-none focus:outline-none focus:bg-white focus:shadow-brutalist transition-all ${
                          errors.zip ? "border-brand-pink" : ""
                        }`}
                      />
                    </div>
                  </div>

                  {/* Payment Details */}
                  <div className="pt-4 border-t border-brand-black/10">
                    <div className="flex justify-between items-center mb-2">
                      <label className="font-display text-[10px] font-bold tracking-widest uppercase block text-brand-black">
                        Card Payment Detail
                      </label>
                      
                      {/* Live Card Brand Badge */}
                      <span className="font-mono text-[9px] font-bold bg-brand-black text-white px-1.5 py-0.5 rounded-none">
                        {getCardBrand() === "UNKNOWN" ? (
                          <span className="flex items-center gap-1"><CreditCard className="w-2.5 h-2.5" /> SECURE</span>
                        ) : (
                          `⚡ ${getCardBrand()}`
                        )}
                      </span>
                    </div>

                    <div className="relative">
                      <input
                        type="text"
                        placeholder="4000 1234 5678 9010"
                        value={formData.cardNumber}
                        onChange={(e) => handleInputChange("cardNumber", e.target.value)}
                        className={`w-full p-2.5 pl-9 bg-brand-soft border-2 border-brand-black text-xs font-mono rounded-none focus:outline-none focus:bg-white focus:shadow-brutalist transition-all ${
                          errors.cardNumber ? "border-brand-pink" : ""
                        }`}
                      />
                      <CreditCard className="w-4 h-4 text-brand-black/40 absolute left-3 top-3.5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="font-display text-[10px] font-bold tracking-widest uppercase block text-brand-black mb-1">
                        Expiry (MM/YY)
                      </label>
                      <input
                        type="text"
                        placeholder="12/28"
                        value={formData.cardExpiry}
                        onChange={(e) => handleInputChange("cardExpiry", e.target.value)}
                        className={`w-full p-2.5 bg-brand-soft border-2 border-brand-black text-xs font-mono rounded-none focus:outline-none focus:bg-white focus:shadow-brutalist transition-all ${
                          errors.cardExpiry ? "border-brand-pink" : ""
                        }`}
                      />
                    </div>
                    <div>
                      <label className="font-display text-[10px] font-bold tracking-widest uppercase block text-brand-black mb-1">
                        CVV / CVC
                      </label>
                      <input
                        type="password"
                        placeholder="•••"
                        value={formData.cardCvv}
                        onChange={(e) => handleInputChange("cardCvv", e.target.value)}
                        className={`w-full p-2.5 bg-brand-soft border-2 border-brand-black text-xs font-mono rounded-none focus:outline-none focus:bg-white focus:shadow-brutalist transition-all ${
                          errors.cardCvv ? "border-brand-pink" : ""
                        }`}
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-3.5 bg-brand-pink text-white font-display font-bold text-xs tracking-widest uppercase border-2 border-brand-black shadow-brutalist hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                  >
                    Confirm & Purchase ${total}.00
                  </button>
                </form>
              </div>

              {/* Right: Order Summary Sidebar - Span 5 */}
              <div className="md:col-span-5 p-6 md:p-8 bg-brand-soft flex flex-col justify-between overflow-y-auto">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="font-display font-bold text-xs tracking-widest text-brand-black uppercase">
                      ORDER SUMMARY
                    </h4>
                    <button
                      onClick={onClose}
                      className="text-brand-black/40 hover:text-brand-black cursor-pointer"
                    >
                      Close
                    </button>
                  </div>

                  {/* List items mini */}
                  <div className="space-y-3.5 mb-6 max-h-[25vh] overflow-y-auto pr-1">
                    {cart.map((item, idx) => (
                      <div key={idx} className="flex gap-3 border-b border-brand-black/5 pb-3">
                        <div className="w-10 h-12 bg-white border border-brand-black overflow-hidden shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-grow min-w-0 flex flex-col justify-between">
                          <div className="font-display font-bold text-[10px] uppercase text-brand-black truncate">
                            {item.product.name}
                          </div>
                          <div className="font-mono text-[9px] text-brand-black/50 uppercase">
                            Size: {item.selectedSize} | Qty: {item.quantity}
                          </div>
                          <div className="font-display font-bold text-[10px] text-brand-pink">
                            ${item.product.price * item.quantity}.00
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Pricing table */}
                  <div className="space-y-2 font-display text-[10px] uppercase tracking-wider border-t border-brand-black/10 pt-4 text-brand-black">
                    <div className="flex justify-between">
                      <span className="text-brand-black/50">Subtotal</span>
                      <span>${subtotal}.00</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-brand-black/50">Shipping</span>
                      <span>{shipping === 0 ? "FREE" : `$${shipping}.00`}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold pt-2 border-t border-brand-black/10 text-brand-black">
                      <span>Total Price</span>
                      <span className="text-brand-pink">${total}.00</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-brand-black/10 mt-6 flex flex-col items-center gap-2">
                  <div className="flex items-center gap-1.5 font-sans text-[10px] text-brand-black/40 font-semibold tracking-wider">
                    <ShieldCheck className="w-4 h-4 text-brand-pink" />
                    <span>GUARANTEED BANK TRANSFER</span>
                  </div>
                  <div className="text-[9px] font-mono text-brand-black/30 text-center">
                    SSL Encrypted connection. Underwear, loungewear, and intimate pieces are packaged with clean Plaster-White boxes.
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            /* SUCCESS CONFIRMATION PANEL */
            <motion.div
              key="checkout-success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="md:col-span-12 p-8 md:p-12 flex flex-col items-center text-center justify-center bg-brand-soft"
            >
              <div className="w-16 h-16 bg-brand-pink/10 border-2 border-brand-pink rounded-full flex items-center justify-center mb-6">
                <CheckCircle className="w-10 h-10 text-brand-pink" />
              </div>

              <span className="font-mono text-xs font-bold text-brand-pink uppercase tracking-[0.2em] mb-2">
                Order Completed Successfully
              </span>
              
              <h2 className="font-display font-bold text-3xl md:text-4xl text-brand-black uppercase tracking-tight mb-3">
                WELCOME TO THE CLUB
              </h2>

              <p className="font-sans text-xs md:text-sm text-brand-black/70 leading-relaxed font-light max-w-md mb-8">
                Your order is confirmed and heading to your destination. We sent a receipts invoice with delivery details to <strong className="font-semibold text-brand-black">{formData.email}</strong>.
              </p>

              {/* Order Box metadata */}
              <div className="p-6 bg-white border-3 border-brand-black shadow-brutalist w-full max-w-md mb-8 text-left space-y-3 font-display uppercase tracking-wider text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-brand-black/10">
                  <span className="text-brand-black/40 font-semibold text-[10px]">Order ID Reference</span>
                  <span className="font-mono font-bold text-sm text-brand-pink">{orderId}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-brand-black/40 font-semibold text-[10px]">Ship to</span>
                  <span className="font-bold text-brand-black truncate max-w-[200px]">{formData.name}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-brand-black/40 font-semibold text-[10px]">Estimated Delivery</span>
                  <span className="font-bold text-brand-black">3-5 Business Days</span>
                </div>
              </div>

              <button
                onClick={handleFinish}
                className="px-10 py-3.5 bg-brand-black text-white font-display font-bold text-xs tracking-widest uppercase border-2 border-brand-black shadow-brutalist hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
              >
                Back To Collections
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
