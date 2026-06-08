import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift, Send, Copy, Check, Sparkles } from 'lucide-react';

interface LeadCaptureModalProps {
  onAddToast: (msg: string, type: 'success' | 'info') => void;
  onApplyPromoCode?: (code: string) => void;
}

export default function LeadCaptureModal({ onAddToast, onApplyPromoCode }: LeadCaptureModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // Check if user has already subscribed or seen this in current session
    const hasSeen = sessionStorage.getItem('brew_heaven_exit_shown');
    
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY < 30 && !hasSeen) {
        setIsOpen(true);
        sessionStorage.setItem('brew_heaven_exit_shown', 'true');
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    
    // Fallback timer: trigger after 25 seconds of browsing as a general user-engagement strategy
    const fallbackTimer = setTimeout(() => {
      const shownStatus = sessionStorage.getItem('brew_heaven_exit_shown');
      if (!shownStatus) {
        setIsOpen(true);
        sessionStorage.setItem('brew_heaven_exit_shown', 'true');
      }
    }, 25000);

    return () => {
      document.removeEventListener('mouseleave', handleMouseLeave);
      clearTimeout(fallbackTimer);
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      onAddToast('Please fill out all required fields to unlock your gift!', 'info');
      return;
    }
    
    // Simulate API registration of leads
    setIsSubmitted(true);
    onAddToast('🎉 Welcome to Brew Heaven! Your exclusive voucher is unlocked!', 'success');
  };

  const copyCode = () => {
    navigator.clipboard.writeText('FIRSTBREW20');
    setCopied(true);
    onAddToast('Promo code FIRSTBREW20 copied to clipboard!', 'success');
    if (onApplyPromoCode) {
      onApplyPromoCode('FIRSTBREW20');
    }
    setTimeout(() => setCopied(false), 3000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
          className="relative w-full max-w-md overflow-hidden rounded-3xl border border-gold-500/30 bg-[#160f0b] p-8 shadow-2xl z-10"
        >
          {/* Top Decorative Amber Ring */}
          <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-coffee-800/20 blur-3xl" />
          <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-gold-900/10 blur-2xl" />

          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 rounded-full p-1.5 text-coffee-300 hover:bg-coffee-800/40 hover:text-gold-400 transition"
          >
            <X className="h-5 w-5" />
          </button>

          {!isSubmitted ? (
            <div className="text-center relative">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold-500/10 text-gold-400">
                <Gift className="h-7 w-7 animate-bounce" />
              </div>

              <h3 className="font-serif text-2xl font-bold tracking-tight text-gold-100">
                Wait! Before You Leave...
              </h3>
              
              <p className="mt-2 text-sm text-coffee-200">
                Unlock an instant <span className="text-gold-400 font-bold font-mono">20% OFF</span> coupon on your first order at Brew Heaven Caf&eacute; Handwara!
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4 text-left">
                <div>
                  <label htmlFor="lead-name" className="block text-xs font-semibold uppercase tracking-wider text-coffee-300">
                    Your Name
                  </label>
                  <input
                    id="lead-name"
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-coffee-800 bg-[#1e140f] px-4 py-3 text-sm text-white placeholder-coffee-400 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
                  />
                </div>

                <div>
                  <label htmlFor="lead-phone" className="block text-xs font-semibold uppercase tracking-wider text-coffee-300">
                    WhatsApp/Phone Number
                  </label>
                  <input
                    id="lead-phone"
                    type="tel"
                    required
                    placeholder="+91 99068 xxxxx"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-coffee-800 bg-[#1e140f] px-4 py-3 text-sm text-white placeholder-coffee-400 focus:border-gold-500 focus:outline-none focus:ring-1 focus:ring-gold-500"
                  />
                  <span className="text-[10px] text-coffee-400 mt-1 block">
                    We only send hot discounts or event announcements. No spam, ever!
                  </span>
                </div>

                <button
                  type="submit"
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-600 to-gold-500 py-3.5 px-4 text-sm font-bold text-[#0d0805] hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Unlock My 20% Voucher
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center relative">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                <Sparkles className="h-7 w-7" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-gold-100">
                You Are In! 🎉
              </h3>
              
              <p className="mt-2 text-sm text-coffee-200">
                Thank you, <span className="text-white font-medium">{name}</span>. Here is your personal coupon for flat 20% OFF to use on your next order:
              </p>

              {/* Promo Box */}
              <div className="mt-6 rounded-2xl border border-dashed border-gold-500/40 bg-coffee-950/80 p-5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#a48259]">
                  Exclusive Promo Code
                </span>
                <div className="mt-1 flex items-center justify-center gap-3">
                  <span className="font-mono text-2xl font-extrabold tracking-wider text-gold-400">
                    FIRSTBREW20
                  </span>
                  <button
                    onClick={copyCode}
                    className="rounded-lg bg-coffee-800/60 p-2 text-gold-100 hover:text-gold-400 transition"
                    title="Copy Code"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
                <p className="mt-2 text-xs text-coffee-400">
                  Save this code and apply it on your WhatsApp orders or show it to our barista on walk-in billing.
                </p>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="mt-6 text-xs text-[#a48259] hover:text-gold-300 underline font-semibold transition cursor-pointer"
              >
                Return to Website
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
