import { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Sparkles, Gift, Tag, Clock } from 'lucide-react';
import { SPECIAL_OFFERS } from '../data';

interface SpecialOffersProps {
  onApplyPromoCode: (code: string) => void;
  onAddToast: (msg: string, type: 'success' | 'info') => void;
}

export default function SpecialOffers({ onApplyPromoCode, onAddToast }: SpecialOffersProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    onApplyPromoCode(code);
    onAddToast(`🎉 Coupon "${code}" copied and automatically applied to your order!`, 'success');
    
    setTimeout(() => {
      setCopiedId(null);
    }, 2500);
  };

  return (
    <section id="offers" className="py-24 bg-[#090503] relative overflow-hidden">
      {/* Decors background */}
      <div className="absolute right-10 bottom-0 h-80 w-80 rounded-full bg-gold-950/10 blur-3xl" />
      <div className="absolute left-0 top-10 h-96 w-96 rounded-full bg-coffee-950/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a48259] font-mono">
            <Gift className="h-4 w-4 text-gold-400" />
            <span>Specials &amp; Exclusive Promos</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Our Active Dining Offers
          </h2>
          <div className="h-1 w-16 bg-gold-500 rounded-full mx-auto" />
          <p className="text-xs sm:text-sm text-coffee-300">
            Enjoy elite premium quality at unbeatable prices. Copy any active voucher to receive custom discounts directly applied on WhatsApp orders!
          </p>
        </div>

        {/* Offers Cards Rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SPECIAL_OFFERS.map((offer) => (
            <div
              key={offer.id}
              className="group relative rounded-3xl bg-[#120a06]/40 border border-coffee-900/30 overflow-hidden flex flex-col justify-between glass-panel-light hover:bg-[#1a110a]/50 hover:border-gold-500/20 shadow-md transform transition duration-300 hover:-translate-y-1"
            >
              
              {/* Media banner */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                
                {/* Float Badge */}
                <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-[#faedd8] px-3 py-1 text-[10px] font-black uppercase tracking-wider text-[#3c1e10] shadow-md">
                  <Tag className="h-3 w-3 text-gold-600 animate-pulse" /> {offer.badge}
                </span>

                <div className="absolute inset-0 bg-gradient-to-t from-[#120a06] via-[#120a06]/20 to-transparent" />
              </div>

              {/* Offer Text Details */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-[#a48259] font-mono uppercase tracking-wider flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {offer.expiry}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-white leading-snug group-hover:text-gold-200 transition duration-300">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-coffee-300 leading-relaxed font-sans font-light">
                    {offer.description}
                  </p>
                </div>

                {/* Micro Promo Coupon Action Bar */}
                <div className="pt-4 border-t border-coffee-800/10 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] font-medium uppercase text-coffee-400">Coupon Benefit</p>
                    <p className="font-mono text-sm font-extrabold text-[#e5c158]">{offer.discountValue}</p>
                  </div>

                  {/* Copy Coupon Trigger */}
                  <button
                    onClick={() => handleCopyCode(offer.id, offer.code)}
                    className="flex items-center gap-2 rounded-xl bg-gold-500/10 border border-gold-500/20 text-[#edd095] hover:bg-gold-500 hover:text-coffee-950 px-4 py-2 text-xs font-bold transition duration-300 cursor-pointer"
                  >
                    {copiedId === offer.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400 font-bold" />
                        <span>Applied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span className="font-mono">{offer.code}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
