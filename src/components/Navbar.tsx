import { Menu, X, ShoppingBag, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';
import { BUSINESS_INFO } from '../data';
import logoUrl from '../assets/images/brew_heaven_logo_1780934917708.png';

interface NavbarProps {
  onOpenCart: () => void;
  cartCount: number;
}

export default function Navbar({ onOpenCart, cartCount }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Menu', href: '#menu' },
    { label: 'About', href: '#about' },
    { label: 'Why Us', href: '#why-choose-us' },
    { label: 'Offers', href: '#offers' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQs', href: '#faqs' },
    { label: 'Find Us', href: '#location' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0d0805]/95 backdrop-blur-md border-b border-coffee-800/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Logo */}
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

          {/* Nav Links Desktop */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-xs font-bold uppercase tracking-wider text-coffee-200 hover:text-gold-400 transition"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Click-to-call details - Direct Local Trust */}
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold border border-coffee-800 bg-coffee-950/20 text-[#a48259] hover:border-gold-500/20 hover:text-gold-300 transition"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>Call Us</span>
            </a>

            {/* Shopping Bag Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center justify-center h-11 w-11 rounded-xl bg-gold-500 text-coffee-950 hover:bg-gold-400 active:scale-95 transition cursor-pointer"
            >
              <ShoppingBag className="h-5.5 w-5.5" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-[#0d0805]">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden flex h-11 w-11 items-center justify-center rounded-xl bg-coffee-950/40 text-coffee-300 border border-coffee-800/60 hover:text-gold-400 transition cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5.5 w-5.5" /> : <Menu className="h-5.5 w-5.5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer menu */}
      <div
        className={`lg:hidden fixed inset-x-0 top-20 bg-[#120804] border-b border-coffee-800/40 shadow-2xl transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'max-h-screen opacity-100 py-6 visible' : 'max-h-0 opacity-0 overflow-hidden invisible'
        }`}
      >
        <div className="px-4 space-y-4">
          <div className="grid grid-cols-2 gap-3 pb-4 border-b border-coffee-850">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-4 rounded-xl bg-coffee-950/40 border border-coffee-800/30 text-xs font-bold uppercase tracking-wider text-coffee-200 hover:text-gold-400 hover:border-gold-500/20 transition text-center"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Quick info boxes */}
          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-3 text-xs text-[#a48259] px-2">
              <MapPin className="h-4 w-4 shrink-0 text-gold-400" />
              <span className="truncate">{BUSINESS_INFO.address}</span>
            </div>
            
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-coffee-900 py-3 text-xs font-bold text-gold-200 border border-coffee-800 text-center"
            >
              <Phone className="h-4 w-4" />
              Call Barista Server: {BUSINESS_INFO.phone}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
