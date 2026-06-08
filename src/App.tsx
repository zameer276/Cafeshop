import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ShoppingBag, X, Phone, AlertCircle, CheckCircle2 } from 'lucide-react';

// Imports types & local data
import { CartItem, MenuItem } from './types';
import { BUSINESS_INFO } from './data';

// Sub-components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutUs from './components/AboutUs';
import WhyChooseUs from './components/WhyChooseUs';
import FeaturedMenu from './components/FeaturedMenu';
import SpecialOffers from './components/SpecialOffers';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import FaqSection from './components/FaqSection';
import LocationSection from './components/LocationSection';
import Footer from './components/Footer';

// Heavy Custom Drawer & Modals
import WhatsAppOrderDrawer from './components/WhatsAppOrderDrawer';
import LeadCaptureModal from './components/LeadCaptureModal';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'info';
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Local Storage loaders for persistent user cart (re-hydrating basket easily)
  useEffect(() => {
    const cachedCart = localStorage.getItem('brew_heaven_cart');
    const cachedPromo = localStorage.getItem('brew_heaven_promo');
    if (cachedCart) {
      try {
        setCart(JSON.parse(cachedCart));
      } catch (err) {
        // ignore fallback
      }
    }
    if (cachedPromo) {
      setAppliedPromo(cachedPromo);
    }
  }, []);

  // Syncing with localStorage
  const saveCartToStorage = (updatedCart: CartItem[]) => {
    localStorage.setItem('brew_heaven_cart', JSON.stringify(updatedCart));
  };

  // Toast Notifier engine
  const handleAddToast = (message: string, type: 'success' | 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    
    // Auto remove toast after 3500ms
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3500);
  };

  // Cart operations
  const handleAddToBag = (menuItem: MenuItem) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.menuItem.id === menuItem.id);
      let updated: CartItem[] = [];
      
      if (existingIdx > -1) {
        updated = [...prev];
        updated[existingIdx].quantity += 1;
      } else {
        updated = [...prev, { menuItem, quantity: 1, notes: '' }];
      }
      
      saveCartToStorage(updated);
      return updated;
    });
  };

  const handleRemoveFromBag = (itemId: string) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.menuItem.id === itemId);
      if (existingIdx === -1) return prev;

      let updated = [...prev];
      if (updated[existingIdx].quantity > 1) {
        updated[existingIdx].quantity -= 1;
      } else {
        updated = updated.filter((item) => item.menuItem.id !== itemId);
        handleAddToast('Delight removed from order basket.', 'info');
      }

      saveCartToStorage(updated);
      return updated;
    });
  };

  const handleDeleteItem = (itemId: string) => {
    setCart((prev) => {
      const updated = prev.filter((it) => it.menuItem.id !== itemId);
      saveCartToStorage(updated);
      handleAddToast('Delight removed from order basket.', 'info');
      return updated;
    });
  };

  const handleClearCart = () => {
    setCart([]);
    localStorage.removeItem('brew_heaven_cart');
    handleAddToast('Basket emptied successfully.', 'info');
  };

  const handleApplyPromo = (code: string) => {
    setAppliedPromo(code);
    localStorage.setItem('brew_heaven_promo', code);
  };

  const totalBasketCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="relative min-h-screen bg-[#0d0805] text-[#f7ede2] font-sans antialiased overflow-x-hidden selection:bg-gold-500 selection:text-coffee-950">
      
      {/* Dynamic Local Business Schema for SEO indexing */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CafeOrCoffeeShop",
          "name": "Brew Heaven Cafe Handwara",
          "image": "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Banday Mohalla",
            "addressLocality": "Handwara",
            "addressRegion": "Jammu and Kashmir",
            "postalCode": "193221",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": "34.3989",
            "longitude": "74.2797"
          },
          "telephone": "+91 99068 22212",
          "priceRange": "₹₹",
          "openingHoursSpecification": [
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
              "opens": "10:00",
              "closes": "22:00"
            },
            {
              "@type": "OpeningHoursSpecification",
              "dayOfWeek": "Sunday",
              "opens": "12:00",
              "closes": "22:00"
            }
          ]
        })}
      </script>

      {/* Exit Intent Offer & Discount Modal */}
      <LeadCaptureModal onAddToast={handleAddToast} onApplyPromoCode={handleApplyPromo} />

      {/* Header section */}
      <Navbar onOpenCart={() => setIsCartOpen(true)} cartCount={totalBasketCount} />

      {/* Main content viewport block */}
      <main>
        {/* Landing viewport */}
        <Hero onOpenCart={() => setIsCartOpen(true)} />

        {/* Featured menu category selectors */}
        <FeaturedMenu 
          onAddToBag={handleAddToBag} 
          cart={cart} 
          onAddToast={handleAddToast} 
        />

        {/* About detail descriptions */}
        <AboutUs />

        {/* Active discount offers */}
        <SpecialOffers 
          onApplyPromoCode={handleApplyPromo} 
          onAddToast={handleAddToast} 
        />

        {/* Icons core features */}
        <WhyChooseUs />

        {/* Gallery media lists */}
        <Gallery />

        {/* Local verified Reviews */}
        <Testimonials />

        {/* FAQ sections */}
        <FaqSection />

        {/* Google Map + Lead signups */}
        <LocationSection 
          onAddToast={handleAddToast} 
          onApplyPromoCode={handleApplyPromo} 
        />
      </main>

      {/* Footer information details */}
      <Footer />

      {/* Sliding Checkout/Cart side Drawer */}
      <WhatsAppOrderDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onAdd={handleAddToBag}
        onRemove={handleRemoveFromBag}
        onDelete={handleDeleteItem}
        onClear={handleClearCart}
        appliedPromo={appliedPromo}
        onApplyPromo={handleApplyPromo}
        onAddToast={handleAddToast}
      />

      {/* --- FLOATING CONVERSION UTILITIES --- */}
      
      {/* Fixed lower-right actions container */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        
        {/* Quick click-to-call mobile utility */}
        <a
          href={`tel:${BUSINESS_INFO.phone}`}
          className="flex sm:hidden h-12 w-12 items-center justify-center rounded-full bg-coffee-950 text-gold-400 border border-coffee-800 shadow-xl"
          title="Direct Call Barista"
        >
          <Phone className="h-5 w-5" />
        </a>

        {/* Sticky floating shopping basket bag indicators */}
        <AnimatePresence>
          {totalBasketCount > 0 && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-coffee-950 hover:bg-gold-400 shadow-2xl active:scale-95 transition-all cursor-pointer ring-4 ring-gold-500/10"
              title="Open Dining Cart"
            >
              <ShoppingBag className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-650 font-mono text-xs font-bold text-white ring-2 ring-[#0d0805]">
                {totalBasketCount}
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Sticky Global Conversion green Whatsapp widget */}
        <a
          href="https://wa.me/919906822212"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500 text-[#0d0906] hover:bg-emerald-400 shadow-xl hover:scale-105 active:scale-95 transition-all shrink-0 ring-4 ring-emerald-500/15"
          title="Direct WhatsApp Helpline"
        >
          <MessageSquare className="h-6.5 w-6.5 fill-current" />
          {/* Pulsing attention ring */}
          <span className="absolute inset-0 rounded-full ring-2 ring-emerald-400/50 animate-ping" />
        </a>

      </div>

      {/* --- NON-BLOCKING DYNAMIC TOASTS PANEL --- */}
      <div className="fixed bottom-6 left-6 z-50 pointer-events-none max-w-sm w-full space-y-2">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: 5 }}
              className="pointer-events-auto flex items-start gap-3 rounded-2xl bg-[#140b06]/95 border border-coffee-800/40 p-4 shadow-xl backdrop-blur-md"
            >
              <div className="shrink-0 mt-0.5">
                {t.type === 'success' ? (
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400" />
                ) : (
                  <AlertCircle className="h-4.5 w-4.5 text-gold-400" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-white leading-relaxed">
                  {t.message}
                </p>
              </div>
              <button
                onClick={() => setToasts((prev) => prev.filter((toast) => toast.id !== t.id))}
                className="text-coffee-500 hover:text-white transition cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </div>
  );
}
