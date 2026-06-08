import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, Phone, MessageSquare, Clock, Send, 
  Sparkles, ShieldCheck, Mail, User, CheckCircle2 
} from 'lucide-react';
import { BUSINESS_INFO } from '../data';

interface LocationSectionProps {
  onAddToast: (msg: string, type: 'success' | 'info') => void;
  onApplyPromoCode: (code: string) => void;
}

export default function LocationSection({ onAddToast, onApplyPromoCode }: LocationSectionProps) {
  // Lead Form state
  const [leadName, setLeadName] = useState('');
  const [leadPhone, setLeadPhone] = useState('');
  const [leadEmail, setLeadEmail] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedLead, setSavedLead] = useState(false);

  const handleLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadName.trim() || !leadPhone.trim()) {
      onAddToast('Please enter your Name and WhatsApp phone number.', 'info');
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API registration of leads
    setTimeout(() => {
      setIsSubmitting(false);
      setSavedLead(true);
      onApplyPromoCode('FIRSTBREW20');
      onAddToast('🎉 Welcome VVIP! Promo code is automatically unlocked for your next basket!', 'success');
    }, 1000);
  };

  return (
    <section id="location" className="py-24 bg-[#090503] relative overflow-hidden">
      {/* Decors */}
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-gold-950/10 blur-3xl" />
      <div className="absolute left-10 top-1/2 h-80 w-80 rounded-full bg-coffee-950/15 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* LEFT Column: Lead Capture & Conversion Callout (5 cols) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* WhatsApp Ordering Section */}
            <div className="rounded-3xl bg-gradient-to-br from-[#120a06] to-[#1e130c] border border-emerald-500/25 p-7.5 shadow-xl space-y-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                <MessageSquare className="h-5.5 w-5.5" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                  Order Your Favorite Food in Seconds
                </h3>
                <p className="text-xs sm:text-sm text-coffee-200 leading-relaxed">
                  No advance login or authentication needed! Build your dinner platter using our interactive menu and tap send to message our Handwara barista server directly.
                </p>
              </div>

              <a
                href="https://wa.me/919906822212"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-[#0d0906] font-extrabold tracking-wide text-xs sm:text-sm py-4 px-6 hover:brightness-110 hover:scale-[1.01] active:scale-[0.98] transition cursor-pointer"
              >
                <MessageSquare className="h-4.5 w-4.5 font-bold" />
                <span>Submit Order: +91 99068 22212</span>
              </a>
            </div>

            {/* Lead capture form */}
            <div className="rounded-3xl border border-coffee-900/60 bg-[#120a06]/40 p-7.5 glass-panel-light shadow-lg">
              {!savedLead ? (
                <form onSubmit={handleLeadSubmit} className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-gold-400 font-mono tracking-wider uppercase block">
                      Join Our VVIP Club
                    </span>
                    <h3 className="font-serif text-lg font-bold text-white leading-snug">
                      Claim Your Handwara Deals
                    </h3>
                    <p className="text-xs text-coffee-300">
                      Sign up for early-access coupons, event calendars, and a <span className="text-gold-400 font-bold font-mono">20% Welcome Voucher</span> directly to your phone.
                    </p>
                  </div>

                  <div className="space-y-3.5">
                    {/* Name */}
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-400">
                        <User className="h-4 w-4" />
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="Your First Name"
                        value={leadName}
                        onChange={(e) => setLeadName(e.target.value)}
                        className="w-full bg-[#18100a] text-xs sm:text-sm text-white placeholder-coffee-500 border border-coffee-800/80 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-gold-500"
                      />
                    </div>

                    {/* WhatsApp */}
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-400">
                        <MessageSquare className="h-4 w-4" />
                      </div>
                      <input
                        type="tel"
                        required
                        placeholder="WhatsApp Number (e.g. +91 99068)"
                        value={leadPhone}
                        onChange={(e) => setLeadPhone(e.target.value)}
                        className="w-full bg-[#18100a] text-xs sm:text-sm text-white placeholder-coffee-500 border border-coffee-800/80 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-gold-500"
                      />
                    </div>

                    {/* Email */}
                    <div className="relative">
                      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-coffee-400">
                        <Mail className="h-4 w-4" />
                      </div>
                      <input
                        type="email"
                        placeholder="Email Address (Optional)"
                        value={leadEmail}
                        onChange={(e) => setLeadEmail(e.target.value)}
                        className="w-full bg-[#18100a] text-xs sm:text-sm text-white placeholder-coffee-500 border border-coffee-800/80 rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:border-gold-500"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 cursor-pointer text-[10px] text-coffee-400">
                      <input
                        type="checkbox"
                        checked={termsAccepted}
                        onChange={(e) => setTermsAccepted(e.target.checked)}
                        className="mt-0.5 accent-gold-500"
                      />
                      <span>I agree to receive dining promo coupons. We value security. No spam at all!</span>
                    </label>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full flex items-center justify-center gap-2 rounded-xl bg-gold-500/10 hover:bg-gold-500 border border-gold-500/20 text-[#edd095] hover:text-[#0d0805] text-xs sm:text-sm py-3 px-4 font-bold transition duration-300 cursor-pointer disabled:opacity-40"
                    >
                      <Send className="h-4 w-4" />
                      {isSubmitting ? 'Registering Access...' : 'Submit & Check My Code'}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center space-y-4 py-4">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-white">Welcome onboard, {leadName}!</h3>
                    <p className="text-xs text-coffee-300 mt-1 leading-relaxed">
                      We have automatically applied your special promo code <span className="font-mono text-gold-400 font-bold">FIRSTBREW20</span> (giving 20% OFF) to any item in your order basket drawer!
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT Column: Directions & Map Embed (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Contact details row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Address detail card */}
              <div className="p-5.5 rounded-3xl bg-[#120a06]/40 border border-coffee-900/30 glass-panel-light flex gap-4 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-gold-500/10 text-gold-400 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="min-w-0 text-left">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider font-mono">Our Address</h4>
                  <p className="text-xs sm:text-sm text-coffee-200 mt-1 leading-snug break-words">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              {/* Timing details card */}
              <div className="p-5.5 rounded-3xl bg-[#120a06]/40 border border-coffee-900/30 glass-panel-light flex gap-4 min-w-0">
                <div className="h-10 w-10 rounded-xl bg-gold-500/10 text-gold-400 flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="min-w-0 text-left">
                  <h4 className="text-xs font-black text-white uppercase tracking-wider font-mono">Business Hours</h4>
                  <p className="text-xs sm:text-sm text-coffee-200 mt-1 leading-snug">
                    Weekdays: {BUSINESS_INFO.hours.weekdays} <br />
                    Sundays: {BUSINESS_INFO.hours.sunday}
                  </p>
                </div>
              </div>

            </div>

            {/* Google Map iframe component */}
            <div className="relative rounded-3xl overflow-hidden border border-coffee-900/50 bg-[#120a06] shadow-xl">
              {/* Overlay with subtle directions guide */}
              <div className="absolute top-4 left-4 z-10 rounded-xl bg-black/80 backdrop-blur-md border border-coffee-800/40 p-3 flex items-center gap-2.5">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping shrink-0" />
                <span className="text-[10px] sm:text-xs font-bold text-white tracking-wide">
                  Central Location - Handwara Town J&amp;K
                </span>
              </div>

              <iframe
                title="Brew Heaven Cafe Handwara Location Directions Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d13149.337775532551!2d74.27092144365287!3d34.398939634898124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e1bbf3936611b9%3A0xf5ff3c09ddbe8ad!2sHandwara%20193221!5e0!3m2!1sen!2sin!4v1717800000000!5m2!1sen!2sin"
                className="w-full h-96 border-0 block"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
