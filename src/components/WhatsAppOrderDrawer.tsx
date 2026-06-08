import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, ShoppingBag, Plus, Minus, Trash2, Send, 
  MapPin, Coffee, Utensils, CheckCircle, Gift, Sparkles 
} from 'lucide-react';
import { CartItem, MenuItem } from '../types';
import { BUSINESS_INFO } from '../data';

interface WhatsAppOrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onAdd: (item: MenuItem) => void;
  onRemove: (itemId: string) => void;
  onDelete: (itemId: string) => void;
  onClear: () => void;
  appliedPromo: string;
  onApplyPromo: (code: string) => void;
  onAddToast: (msg: string, type: 'success' | 'info') => void;
}

export default function WhatsAppOrderDrawer({
  isOpen,
  onClose,
  cart,
  onAdd,
  onRemove,
  onDelete,
  onClear,
  appliedPromo,
  onApplyPromo,
  onAddToast,
}: WhatsAppOrderDrawerProps) {
  // Order Detail Form
  const [userName, setUserName] = useState('');
  const [orderType, setOrderType] = useState<'Dine-in' | 'Takeaway' | 'Delivery'>('Dine-in');
  const [addressOrTable, setAddressOrTable] = useState('');
  const [userNotes, setUserNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [promoInput, setPromoInput] = useState('');

  // Auto-fill promotional code input if user has one already applied
  useMemo(() => {
    if (appliedPromo) {
      setPromoInput(appliedPromo);
    }
  }, [appliedPromo]);

  // Pricing Logic
  const subtotal = useMemo(() => {
    return cart.reduce((total, item) => total + (item.menuItem.price * item.quantity), 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    const code = appliedPromo.toUpperCase().trim();
    if (!code) return 0;
    
    // First order exit intent coupon
    if (code === 'FIRSTBREW20') {
      return Math.round(subtotal * 0.20);
    }
    // Student 15% discount
    if (code === 'STUDENT15') {
      return Math.round(subtotal * 0.15);
    }
    // Happy Hour combo handler (Simulate discount of 50 rupees or proportional calculation)
    if (code === 'HAPPYHOUR349') {
      if (subtotal >= 380) {
        return 80; // approximate combo flat discount
      }
      return Math.round(subtotal * 0.12);
    }
    if (code === 'SUNDAYFREEFEED') {
      return 90; // price of complementary steamed momos
    }
    return 0;
  }, [appliedPromo, subtotal]);

  const deliveryFee = useMemo(() => {
    if (orderType === 'Delivery' && subtotal > 0) {
      return subtotal > 400 ? 0 : 40; // Free delivery over ₹400 in Handwara region
    }
    return 0;
  }, [orderType, subtotal]);

  const grandTotal = useMemo(() => {
    const total = subtotal - discountAmount + deliveryFee;
    return total < 0 ? 0 : total;
  }, [subtotal, discountAmount, deliveryFee]);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanCode = promoInput.trim().toUpperCase();
    if (!cleanCode) return;

    if (['FIRSTBREW20', 'STUDENT15', 'HAPPYHOUR349', 'SUNDAYFREEFEED'].includes(cleanCode)) {
      onApplyPromo(cleanCode);
      onAddToast(`🎉 Promo code "${cleanCode}" applied successfully!`, 'success');
    } else {
      onAddToast('❌ Invalid promotion code. Please check and try again!', 'info');
    }
  };

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (cart.length === 0) {
      onAddToast('Your food basket is currently empty! Add items from the menu.', 'info');
      return;
    }

    if (!userName.trim()) {
      onAddToast('Please fill in your name to personalize your order.', 'info');
      return;
    }

    if ((orderType === 'Delivery' || orderType === 'Dine-in') && !addressOrTable.trim()) {
      const msg = orderType === 'Delivery' 
        ? 'Please specify a delivery location in Handwara.' 
        : 'Please enter your Table Number for instant serving.';
      onAddToast(msg, 'info');
      return;
    }

    setIsSubmitting(true);

    // Format WhatsApp message
    let messageText = `☕ *NEW ORDER - BREW HEAVEN CAFE HANDWARA* ☕\n`;
    messageText += `------------------------------------------------\n\n`;
    messageText += `👤 *Customer Details:*\n`;
    messageText += `• Name: ${userName.trim()}\n`;
    messageText += `• Option: *${orderType}*\n`;
    
    if (orderType === 'Delivery') {
      messageText += `• Destination Address: ${addressOrTable.trim()}\n`;
    } else if (orderType === 'Dine-in') {
      messageText += `• Table Number: ${addressOrTable.trim()}\n`;
    }
    
    messageText += `\n📦 *Order Summary:* \n`;
    cart.forEach((item, index) => {
      const notesLine = item.notes ? ` (Note: _${item.notes}_)` : '';
      messageText += `${index + 1}. *${item.menuItem.name}* x ${item.quantity} \n`;
      messageText += `   Sub: ₹${item.menuItem.price * item.quantity}${notesLine}\n`;
    });

    messageText += `\n------------------------------------------------\n`;
    messageText += `💵 *Billing:* \n`;
    messageText += `• Basket Subtotal: ₹${subtotal}\n`;
    if (discountAmount > 0) {
      messageText += `• Coupon Promo [${appliedPromo}]: -₹${discountAmount}\n`;
    }
    if (deliveryFee > 0) {
      messageText += `• Handwara Delivery Charge: ₹${deliveryFee}\n`;
    } else if (orderType === 'Delivery') {
      messageText += `• Handwara Delivery Charge: *FREE*\n`;
    }
    messageText += `• *TOTAL PAYABLE: ₹${grandTotal}* \n`;
    messageText += `------------------------------------------------\n`;
    
    if (userNotes.trim()) {
      messageText += `\n📝 *Additional Notes:* \n_"${userNotes.trim()}"_\n`;
    }
    
    messageText += `\n⚡ _Sent via Brew Heaven Cafe Mobile Portal_`;

    // Encode text for HTTP URL protocol
    const encodedMessage = encodeURIComponent(messageText);
    const waURL = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodedMessage}`;

    // Launch WhatsApp application tab
    setTimeout(() => {
      window.open(waURL, '_blank');
      setIsSubmitting(false);
      onAddToast('🚀 Opening WhatsApp to transmit your order securely...', 'success');
    }, 800);
  };

  const isCartEmpty = cart.length === 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
          />

          {/* Drawer Body */}
          <div className="absolute inset-y-0 right-0 max-w-full flex pl-10 md:pl-16">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 280 }}
              className="w-screen max-w-md bg-[#110a06] border-l border-coffee-800/40 shadow-2xl flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-6 border-b border-coffee-800/30 flex items-center justify-between bg-coffee-950/40">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-gold-500/10 text-gold-400">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="font-serif text-lg font-bold text-gold-100">Your Basket</h2>
                    <p className="text-xs text-coffee-400">
                      {cart.length === 0 ? 'Empty basket' : `${cart.reduce((s, i) => s + i.quantity, 0)} items selected`}
                    </p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-xl hover:bg-coffee-800/30 text-coffee-400 hover:text-gold-400 transition"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Middle Basket Content */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {isCartEmpty ? (
                  <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                    <div className="h-16 w-16 rounded-full bg-coffee-900/40 flex items-center justify-center text-coffee-500">
                      <Coffee className="h-8 w-8" />
                    </div>
                    <div>
                      <p className="font-serif font-medium text-gold-100">Bask in the Aroma!</p>
                      <p className="text-xs text-coffee-400 max-w-[240px] mx-auto mt-1 leading-relaxed">
                        Your basket is empty. Browse the menu categories and add Handwara's favorite food to get started.
                      </p>
                    </div>
                    <button
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-full bg-coffee-800/30 text-gold-400 border border-coffee-800/50 text-xs font-semibold hover:border-gold-500/20 hover:bg-coffee-800/55 transition cursor-pointer"
                    >
                      Browse Menu
                    </button>
                  </div>
                ) : (
                  <>
                    {/* Item List */}
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#a48259]">Selected Delights</span>
                        <button
                          onClick={onClear}
                          className="text-[10px] uppercase font-bold tracking-wider text-red-400 hover:text-red-300 transition flex items-center gap-1.5 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" /> Clear All
                        </button>
                      </div>

                      <div className="space-y-3">
                        {cart.map((item) => (
                          <div
                            key={item.menuItem.id}
                            className="flex gap-3 bg-coffee-950/20 p-3 rounded-2xl border border-coffee-900/30 hover:border-coffee-800/40 transition"
                          >
                            <img
                              src={item.menuItem.image}
                              alt={item.menuItem.name}
                              referrerPolicy="no-referrer"
                              className="h-16 w-16 object-cover rounded-xl shrink-0"
                            />
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <h4 className="font-serif text-sm font-bold text-gold-100 truncate">
                                  {item.menuItem.name}
                                </h4>
                                <p className="text-xs font-mono text-gold-400 mt-0.5">
                                  ₹{item.menuItem.price * item.quantity} <span className="text-[10px] text-coffee-400 font-sans">({item.quantity} x ₹{item.menuItem.price})</span>
                                </p>
                              </div>
                              
                              {/* Quantity Adjusters */}
                              <div className="flex items-center justify-between mt-2">
                                <div className="flex items-center gap-2 border border-coffee-800/50 rounded-lg p-1 bg-coffee-950/60 scale-90 origin-left">
                                  <button
                                    onClick={() => onRemove(item.menuItem.id)}
                                    className="p-1 rounded bg-[#1e130c] hover:bg-gold-500/10 text-coffee-300 hover:text-gold-400 transition"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="text-xs font-mono font-bold text-white px-2">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() => onAdd(item.menuItem.id === item.menuItem.id ? item.menuItem : item.menuItem)} // safeguard
                                    className="p-1 rounded bg-[#1e130c] hover:bg-gold-500/10 text-coffee-300 hover:text-gold-400 transition"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>
                                <button
                                  onClick={() => onDelete(item.menuItem.id)}
                                  className="text-coffee-500 hover:text-red-400 p-1 rounded-lg transition"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Promo Box Form */}
                    <div className="border-t border-[#2e1910] pt-5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-coffee-300 mb-2 flex items-center justify-between">
                        <span>Have a Promo Code?</span>
                        {appliedPromo && (
                          <span className="text-[10.5px] font-sans font-semibold text-emerald-400 flex items-center gap-1">
                            <CheckCircle className="h-3.5 w-3.5" /> Code Active
                          </span>
                        )}
                      </h4>
                      <form onSubmit={handleApplyPromo} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="e.g. STUDENT15"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          className="flex-1 bg-[#1a100a] text-sm text-gold-100 placeholder-coffee-500 border border-coffee-800 rounded-xl px-3 py-2.5 focus:outline-none focus:border-gold-500"
                        />
                        <button
                          type="submit"
                          className="px-4 bg-coffee-800 text-gold-200 border border-[#4a2e1d] hover:bg-coffee-700 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer"
                        >
                          Apply
                        </button>
                      </form>
                      {appliedPromo && (
                        <p className="text-[11px] text-[#a48259] mt-1.5 flex items-center gap-1 font-medium">
                          <Gift className="h-3.5 w-3.5 text-gold-400 shrink-0" />
                          Success! Coupon code applies on final subtotal.
                        </p>
                      )}
                    </div>

                    {/* Checkout Details Form */}
                    <div className="border-t border-[#2e1910] pt-5 space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#a48259] flex items-center gap-1">
                        <Utensils className="h-3.5 w-3.5" /> Delivery &amp; Details
                      </h4>

                      <div className="space-y-3">
                        {/* Option Select */}
                        <div>
                          <label className="text-[11px] font-semibold text-coffee-400 uppercase tracking-wider block mb-1.5">
                            How will you enjoy your food?
                          </label>
                          <div className="grid grid-cols-3 gap-2">
                            {(['Dine-in', 'Takeaway', 'Delivery'] as const).map((type) => (
                              <button
                                key={type}
                                type="button"
                                onClick={() => setOrderType(type)}
                                className={`py-2 px-3 rounded-xl text-xs font-bold border transition whitespace-nowrap cursor-pointer ${
                                  orderType === type
                                    ? 'bg-gold-500/10 text-gold-400 border-gold-500/40 shadow-sm'
                                    : 'bg-[#18110b]/40 border-coffee-800/40 text-[#a48259] hover:bg-coffee-950/40'
                                }`}
                              >
                                {type}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Customer Name */}
                        <div>
                          <label htmlFor="order-cust-name" className="text-[11px] font-semibold text-coffee-400 uppercase tracking-wide block mb-1">
                            Your Name (Required)
                          </label>
                          <input
                            id="order-cust-name"
                            type="text"
                            required
                            placeholder="e.g. Zahoor Ahmad"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            className="w-full bg-[#1e130c]/70 text-sm text-white placeholder-coffee-500 border border-coffee-800/70 rounded-xl px-4 py-2.5 focus:outline-none focus:border-gold-500"
                          />
                        </div>

                        {/* Option Specific fields (Address/Table) */}
                        {orderType !== 'Takeaway' && (
                          <div>
                            <label htmlFor="order-loc-table" className="text-[11px] font-semibold text-coffee-400 uppercase tracking-wide block mb-1 flex items-center justify-between">
                              <span>
                                {orderType === 'Delivery' ? 'Handwara Delivery Address' : 'Cafe Table Number'}
                              </span>
                              <span className="text-[10px] text-coffee-500 lowercase">Required</span>
                            </label>
                            <div className="relative">
                              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-400">
                                <MapPin className="h-4 w-4" />
                              </div>
                              <input
                                id="order-loc-table"
                                type="text"
                                required
                                placeholder={orderType === 'Delivery' ? 'e.g. Near Degree College, Handwara' : 'e.g. Table #3'}
                                value={addressOrTable}
                                onChange={(e) => setAddressOrTable(e.target.value)}
                                className="w-full bg-[#1e130c]/70 text-sm text-white placeholder-coffee-500 border border-coffee-800/70 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:border-gold-500"
                              />
                            </div>
                          </div>
                        )}

                        {/* Order Notes */}
                        <div>
                          <label htmlFor="order-user-notes" className="text-[11px] font-semibold text-coffee-400 uppercase tracking-wide block mb-1">
                            Any Customization Notes?
                          </label>
                          <textarea
                            id="order-user-notes"
                            rows={2}
                            placeholder="e.g. Saffron extra strong, make burgers extra spicy..."
                            value={userNotes}
                            onChange={(e) => setUserNotes(e.target.value)}
                            className="w-full bg-[#1e130c]/70 text-sm text-white placeholder-coffee-500 border border-coffee-800/70 rounded-xl px-4 py-2 focus:outline-none focus:border-gold-500 resize-none"
                          />
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Bottom Checkout Action */}
              {!isCartEmpty && (
                <div className="p-6 border-t border-coffee-800/30 bg-[#0d0704] space-y-4">
                  {/* Bill Items Breakdown */}
                  <div className="space-y-2 text-xs font-medium">
                    <div className="flex justify-between text-coffee-300">
                      <span>Items Subtotal</span>
                      <span className="font-mono text-white">₹{subtotal}</span>
                    </div>

                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-400 font-semibold">
                        <span className="flex items-center gap-1">
                          <Sparkles className="h-3 w-3" /> Promo Discount
                        </span>
                        <span className="font-mono">-₹{discountAmount}</span>
                      </div>
                    )}

                    {orderType === 'Delivery' && (
                      <div className="flex justify-between text-coffee-300">
                        <span>Handwara Regional Delivery</span>
                        <span className="font-mono text-white">
                          {deliveryFee === 0 ? <span className="text-emerald-400 font-bold uppercase text-[10px]">Free</span> : `₹${deliveryFee}`}
                        </span>
                      </div>
                    )}

                    <div className="flex justify-between text-sm font-bold border-t border-[#2e1910] pt-2 text-gold-100">
                      <span>Total Payable</span>
                      <span className="font-mono text-gold-400 text-lg">₹{grandTotal}</span>
                    </div>
                  </div>

                  <form onSubmit={handleWhatsAppCheckout}>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-[#0d0805] hover:from-emerald-500 hover:to-emerald-400 hover:scale-[1.01] active:scale-[0.98] py-4 px-5 text-sm font-extrabold tracking-wide transition shadow-lg shadow-emerald-950/20 disabled:opacity-40 cursor-pointer"
                    >
                      <Send className="h-4.5 w-4.5" />
                      {isSubmitting ? 'Transmitting Invoice...' : 'Send Order to WhatsApp Barista'}
                    </button>
                  </form>
                  <p className="text-[10px] text-center text-coffee-400 leading-normal">
                    Secure local transmission. Clicking opens WhatsApp Messenger to place order with direct support and tracking. Zero advance signups required!
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
