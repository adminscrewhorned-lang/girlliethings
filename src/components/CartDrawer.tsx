import { motion } from "motion/react";
import { X, Trash2, ArrowRight, Minus, Plus, ShoppingBag, ShieldCheck } from "lucide-react";
import { Product, ProductColor } from "../data";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: ProductColor;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (index: number, delta: number) => void;
  onRemoveItem: (index: number) => void;
  onCheckout: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  if (!isOpen) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const freeShippingThreshold = 150;
  const shipping = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 15;
  const total = subtotal + shipping;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-brand-black/30 backdrop-blur-sm"
      />

      {/* Slide-out Drawer Panel */}
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", damping: 30, stiffness: 220 }}
          className="w-screen max-w-md bg-white border-l-4 border-brand-black flex flex-col justify-between shadow-brutalist-lg"
        >
          {/* Header */}
          <div className="p-6 bg-brand-soft border-b-3 border-brand-black flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-brand-pink" />
              <h2 className="font-display font-bold text-base tracking-widest text-brand-black uppercase">
                YOUR SHOPPING BAG
              </h2>
              <span className="font-mono text-xs font-bold bg-brand-black text-white px-2 py-0.5">
                {cart.reduce((s, i) => s + i.quantity, 0)}
              </span>
            </div>
            
            <button
              onClick={onClose}
              className="p-1.5 bg-white border-2 border-brand-black text-brand-black hover:bg-brand-pink hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Cart items list */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8">
                <div className="w-16 h-16 bg-brand-soft border-2 border-brand-black/10 rounded-full flex items-center justify-center mb-4">
                  <ShoppingBag className="w-6 h-6 text-brand-black/30" />
                </div>
                <h3 className="font-display font-bold text-sm tracking-widest uppercase text-brand-black mb-2">
                  YOUR BAG IS EMPTY
                </h3>
                <p className="font-sans text-xs text-brand-black/60 leading-relaxed max-w-xs font-light mb-6">
                  Fill it with our premium handcrafted French lace and mulberry silk pieces to start your journey.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 bg-brand-black text-white font-display font-bold text-xs tracking-widest uppercase border-2 border-brand-black shadow-brutalist hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cart.map((item, idx) => (
                <div
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor.name}-${idx}`}
                  className="p-3.5 bg-brand-soft border-2 border-brand-black flex gap-4 relative group hover:shadow-brutalist transition-shadow duration-200"
                >
                  {/* Thumbnail */}
                  <div className="w-20 h-24 bg-white border border-brand-black overflow-hidden shrink-0">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Item info */}
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-bold text-xs uppercase tracking-tight text-brand-black line-clamp-1 pr-6">
                        {item.product.name}
                      </h4>
                      
                      {/* Configuration Details */}
                      <div className="flex flex-wrap gap-x-2.5 gap-y-1 mt-1 font-mono text-[9px] text-brand-black/60 uppercase">
                        <div>Size: <span className="font-bold text-brand-black">{item.selectedSize}</span></div>
                        <div className="flex items-center gap-1">
                          Shade: 
                          <span
                            className="w-2.5 h-2.5 rounded-full inline-block border border-brand-black"
                            style={{ backgroundColor: item.selectedColor.hex }}
                          />
                          <span className="font-bold text-brand-black lowercase">{item.selectedColor.name}</span>
                        </div>
                      </div>
                    </div>

                    {/* Quantity controls and price */}
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center border border-brand-black bg-white">
                        <button
                          onClick={() => onUpdateQuantity(idx, -1)}
                          className="p-1 hover:bg-brand-soft text-brand-black cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-mono font-bold text-brand-black">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(idx, 1)}
                          className="p-1 hover:bg-brand-soft text-brand-black cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="font-display font-bold text-xs">
                        ${item.product.price * item.quantity}.00
                      </div>
                    </div>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(idx)}
                    className="absolute top-2.5 right-2.5 text-brand-black/40 hover:text-brand-pink transition-colors cursor-pointer"
                    title="Delete item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Checkout pricing box */}
          {cart.length > 0 && (
            <div className="p-6 bg-brand-soft border-t-3 border-brand-black">
              {/* Shipping progress indicator */}
              <div className="mb-4">
                <div className="flex justify-between items-center text-[10px] font-mono font-semibold text-brand-black uppercase mb-1.5">
                  <span>
                    {subtotal >= freeShippingThreshold
                      ? "⚡ You qualify for FREE SHIPPING!"
                      : `Spend $${freeShippingThreshold - subtotal} more for FREE shipping`}
                  </span>
                  <span>
                    ${subtotal} / ${freeShippingThreshold}
                  </span>
                </div>
                <div className="w-full h-1.5 bg-white border border-brand-black">
                  <div
                    className="h-full bg-brand-pink transition-all duration-300"
                    style={{ width: `${Math.min((subtotal / freeShippingThreshold) * 100, 100)}%` }}
                  />
                </div>
              </div>

              {/* Summary table */}
              <div className="space-y-2 border-b border-brand-black/10 pb-4 mb-4 font-display text-xs uppercase tracking-wider text-brand-black">
                <div className="flex justify-between">
                  <span className="text-brand-black/60 font-light">Subtotal</span>
                  <span className="font-bold">${subtotal}.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brand-black/60 font-light">Shipping</span>
                  <span className="font-bold">
                    {shipping === 0 ? "FREE" : `$${shipping}.00`}
                  </span>
                </div>
                <div className="flex justify-between text-sm font-bold pt-2 border-t border-dashed border-brand-black/10">
                  <span>Estimated Total</span>
                  <span className="text-brand-pink text-base">${total}.00</span>
                </div>
              </div>

              {/* Checkout actions */}
              <div className="space-y-3">
                <button
                  onClick={onCheckout}
                  className="w-full flex items-center justify-center gap-2.5 py-4 bg-brand-pink text-white font-display font-bold text-xs tracking-widest uppercase border-2 border-brand-black shadow-brutalist hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-pointer"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
                
                <div className="flex items-center gap-1.5 justify-center font-sans text-[10px] text-brand-black/40 uppercase tracking-widest font-semibold">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-pink" />
                  <span>SECURE SSL 256-BIT ENCRYPTION</span>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
