import { motion } from 'motion/react';
import { ArrowDown, Send, MessageSquare, Clock, MapPin, Coffee } from 'lucide-react';
import { BUSINESS_INFO } from '../data';
import logoUrl from '../assets/images/brew_heaven_logo_1780934917708.png';

interface HeroProps {
  onOpenCart: () => void;
}

export default function Hero({ onOpenCart }: HeroProps) {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
      {/* Background Media with rich overlay tints */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80"
          alt="Brew Heaven Handwara Ambience"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center scale-105 filter blur-[1.5px] brightness-[0.25]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0805]/50 via-[#0d0805]/80 to-[#0d0805]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        
        {/* Animated Brand Logo Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex justify-center"
        >
          <div className="relative p-1 bg-gradient-to-b from-gold-500/30 to-coffee-950/40 border border-gold-500/25 rounded-full h-32 w-32 md:h-36 md:w-36 shadow-2xl flex items-center justify-center overflow-hidden group">
            <img 
              src={logoUrl} 
              alt="Brew Heaven Logo" 
              className="h-full w-full object-cover rounded-full scale-105 group-hover:scale-115 transition duration-500" 
              referrerPolicy="no-referrer"
            />
            {/* Soft inner glow */}
            <div className="absolute inset-0 rounded-full ring-2 ring-gold-400/20" />
          </div>
        </motion.div>

        {/* Top Gold Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-400/10 border border-gold-500/20 text-gold-300 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest font-mono">
            Now Brewing in Banday Mohalla, Handwara
          </span>
        </motion.div>

        {/* Large Main Heading */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight"
          >
            Handwara's Favorite <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-300 via-gold-400 to-coffee-400">
              Coffee &amp; Food
            </span> Destination
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-coffee-200 leading-relaxed font-sans"
          >
            Fresh Coffee, Delicious Food, and a Cozy Atmosphere for Every Moment. Located at the heart of Handwara, we serve youth, families, and lovers of artisanal taste.
          </motion.p>
        </div>

        {/* Call to Actions */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 py-2"
        >
          {/* Order WhatsApp */}
          <a
            href="https://wa.me/919906822212"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 text-[#0d0906] font-extrabold tracking-wide text-sm py-4 px-8 hover:brightness-110 hover:scale-[1.01] active:scale-[0.98] transition cursor-pointer shadow-lg shadow-emerald-950/20"
          >
            <MessageSquare className="h-4.5 w-4.5 font-bold" />
            <span>Order on WhatsApp</span>
          </a>

          {/* View Menu */}
          <a
            href="#menu"
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 rounded-2xl bg-coffee-900 border border-[#523321]/50 text-gold-300 font-extrabold tracking-wide text-sm py-4 px-8 hover:bg-coffee-800 hover:text-white active:scale-[0.98] transition cursor-pointer"
          >
            <Coffee className="h-4.5 w-4.5" />
            <span>View Menu</span>
          </a>
        </motion.div>

        {/* Micro-Features Row with Premium Badges */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-3 max-w-3xl mx-auto pt-8 border-t border-coffee-800/20"
        >
          <div className="flex items-center gap-3 justify-center text-left bg-coffee-950/30 border border-coffee-900/30 rounded-2xl p-4.5 backdrop-blur-sm">
            <Clock className="h-5 w-5 text-gold-400 shrink-0" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#a48259]">Timings</p>
              <p className="text-[11.5px] font-semibold text-coffee-100 font-mono">10 AM - 10 PM Daily</p>
            </div>
          </div>

          <div className="flex items-center gap-3 justify-center text-left bg-coffee-950/30 border border-coffee-900/30 rounded-2xl p-4.5 backdrop-blur-sm">
            <MapPin className="h-5 w-5 text-gold-400 shrink-0" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#a48259]">Location</p>
              <p className="text-[11.5px] font-semibold text-coffee-100 truncate">Banday Mohalla, JK</p>
            </div>
          </div>

          <div className="col-span-2 lg:col-span-1 flex items-center gap-3 justify-center text-left bg-[#1c110a]/30 border border-[#2c1c11]/30 rounded-2xl p-4.5 backdrop-blur-sm">
            <MessageSquare className="h-5 w-5 text-emerald-400 shrink-0" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#a48259]">Support Line</p>
              <p className="text-[11.5px] font-semibold text-coffee-100 font-mono">+91 99068 22212</p>
            </div>
          </div>
        </motion.div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-coffee-500 animate-bounce cursor-pointer">
          <a href="#menu"><ArrowDown className="h-5 w-5" /></a>
        </div>

      </div>
    </section>
  );
}
