import { MapPin, Phone, MessageSquare, Heart, ArrowUp } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import logoUrl from '../assets/images/brew_heaven_logo_1780934917708.png';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b0604] border-t border-coffee-950/80 pt-16 pb-12 relative overflow-hidden">
      {/* Decorative Blur */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-0 h-48 w-full bg-gold-900/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Logo Brand Segment (5 Cols) */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <a href="#" className="flex items-center gap-3 group">
              <div className="overflow-hidden flex h-13 w-13 items-center justify-center rounded-xl border border-gold-500/25 bg-[#0d0805] shadow-lg group-hover:border-gold-400 group-hover:scale-105 transition-all duration-300">
                <img 
                  src={logoUrl} 
                  alt="Brew Heaven Cafe Handwara Logo" 
                  className="h-full w-full object-cover scale-110" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="font-serif text-lg font-black uppercase tracking-wider text-white select-none block group-hover:text-gold-400 transition-colors leading-none">
                  Brew Heaven
                </span>
                <span className="text-[9px] font-bold text-gold-400 tracking-widest uppercase block mt-1 leading-none">
                  Cafe Handwara
                </span>
              </div>
            </a>
            
            <p className="text-xs sm:text-sm text-coffee-300 leading-relaxed max-w-sm">
              Handwara's favorite food and premium coffee sanctuary. Experience our warm cozy interiors, high speed internet lounge, custom milkshakes, and crispy, savory dumplings.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3">
              <a
                href={BUSINESS_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-coffee-950 text-[#a48259] hover:bg-gold-500 hover:text-coffee-950 border border-coffee-900/40 transition duration-300"
                title="Follow on Instagram"
              >
                <span className="text-xs font-bold font-mono">IG</span>
              </a>
              <a
                href={BUSINESS_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-coffee-950 text-[#a48259] hover:bg-gold-500 hover:text-coffee-950 border border-coffee-900/40 transition duration-300"
                title="Follow on Facebook"
              >
                <span className="text-xs font-bold font-mono">FB</span>
              </a>
              <a
                href={BUSINESS_INFO.socials.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 w-10 flex items-center justify-center rounded-xl bg-coffee-950 text-[#a48259] hover:bg-gold-500 hover:text-coffee-950 border border-coffee-900/40 transition duration-300"
                title="Chat on WhatsApp"
              >
                <span className="text-xs font-bold font-mono">WA</span>
              </a>
            </div>
          </div>

          {/* Quick links lists (3 Cols) */}
          <div className="lg:col-span-3 text-left space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#a48259] font-mono">Quick Navigation</h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-coffee-300">
              <li><a href="#menu" className="hover:text-gold-300 transition">Our Full Menu</a></li>
              <li><a href="#about" className="hover:text-gold-300 transition">About Our Cafe</a></li>
              <li><a href="#why-choose-us" className="hover:text-gold-300 transition">Our Core Features</a></li>
              <li><a href="#offers" className="hover:text-gold-300 transition">Vouchers &amp; Offers</a></li>
              <li><a href="#location" className="hover:text-gold-300 transition">Find Us / Google Maps</a></li>
            </ul>
          </div>

          {/* Support Info lists (4 Cols) */}
          <div className="lg:col-span-4 text-left space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#a48259] font-mono">Get In Touch</h4>
            
            <ul className="space-y-3.5 text-xs sm:text-sm text-coffee-300">
              <li className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 text-gold-400 shrink-0 mt-0.5" />
                <span className="leading-snug">{BUSINESS_INFO.address}</span>
              </li>

              <li className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 text-gold-400 shrink-0" />
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-gold-300 font-mono font-medium transition">
                  {BUSINESS_INFO.phone}
                </a>
              </li>

              <li className="flex items-center gap-3">
                <MessageSquare className="h-4.5 w-4.5 text-emerald-400 shrink-0" />
                <a href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`} className="hover:text-gold-300 font-mono font-medium transition flex items-center gap-1.5">
                  <span>Chat on WhatsApp</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block animate-ping" />
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Divider bar */}
        <div className="pt-8 border-t border-coffee-950/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-coffee-400 text-center sm:text-left">
            &copy; {new Date().getFullYear()} Brew Heaven Cafe Handwara. All Rights Reserved. Designed for ultimate taste. 
          </p>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-coffee-950 border border-coffee-900/30 text-xs text-[#a48259] hover:text-gold-400 hover:border-gold-500/20 transition cursor-pointer"
            >
              <span>Back To Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
