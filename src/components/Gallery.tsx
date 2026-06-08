import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Maximize2, X, Image as ImageIcon } from 'lucide-react';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<'All' | 'Interiors' | 'Brews' | 'Food'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryItems = [
    {
      url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
      category: 'Interiors',
      title: 'Our Warm Main Dining Hall',
    },
    {
      url: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80',
      category: 'Interiors',
      title: 'Coszy Study Couch Corner Area',
    },
    {
      url: 'https://images.unsplash.com/photo-1507133750040-4a8f57021571?auto=format&fit=crop&w=800&q=80',
      category: 'Brews',
      title: 'Espresso Extraction Rich Cream',
    },
    {
      url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=800&q=80',
      category: 'Brews',
      title: 'Silky Fine Latte Art Coffee',
    },
    {
      url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
      category: 'Food',
      title: 'Artisan Double Cheese Burger',
    },
    {
      url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
      category: 'Food',
      title: 'Crispy WoodfiredPaneer Pizza',
    },
    {
      url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
      category: 'Food',
      title: 'Fresh Traditional Spiced Momos',
    },
    {
      url: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=800&q=80',
      category: 'Food',
      title: 'Warm Fudgy Skillet Brownie',
    },
  ];

  const filteredItems = galleryItems.filter(
    (item) => activeTab === 'All' || item.category === activeTab
  );

  return (
    <section id="gallery" className="py-24 bg-[#0d0805] relative overflow-hidden">
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-coffee-950/15 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a48259] font-mono">
            <ImageIcon className="h-4 w-4 text-gold-400" />
            <span>Visual Showcase</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Inside Brew Heaven Cafe
          </h2>
          <div className="h-1 w-16 bg-gold-500 rounded-full mx-auto" />
          <p className="text-xs sm:text-sm text-coffee-300">
            A visual tour of our cozy interior spacing, live hot bar barista extractions, signature kitchen platters, and energetic young memories in Handwara.
          </p>
        </div>

        {/* Gallery category tab selectors */}
        <div className="flex justify-center gap-3 mb-10 overflow-x-auto pb-2 scrollbar-none">
          {(['All', 'Interiors', 'Brews', 'Food'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest border transition whitespace-nowrap cursor-pointer ${
                activeTab === tab
                  ? 'bg-[#edd095] text-[#0d0805] border-gold-400 font-extrabold shadow-sm'
                  : 'bg-coffee-950/40 text-coffee-300 border-coffee-900/30 hover:border-gold-500/20'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Media Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredItems.map((item, index) => {
            // Find global index in full un-filtered list for dynamic light-box mapping
            const globalIndex = galleryItems.findIndex((x) => x.url === item.url);
            
            return (
              <motion.div
                layout
                key={item.url}
                onClick={() => setLightboxIndex(globalIndex)}
                className="group relative h-64 overflow-hidden rounded-3xl border border-coffee-900/40 bg-coffee-950 cursor-pointer shadow-md"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-108"
                />

                {/* Dark Hover overlay */}
                <div className="absolute inset-0 bg-black/75 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-5" />

                {/* Glass magnifying hover indicators */}
                <div className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/10 backdrop-blur-sm shadow-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition duration-300">
                  <Maximize2 className="h-4.5 w-4.5" />
                </div>

                <div className="absolute bottom-5 left-5 opacity-0 group-hover:opacity-100 transform translate-y-3 group-hover:translate-y-0 transition duration-300 text-left z-10">
                  <span className="text-[9px] uppercase font-bold text-gold-400 font-mono tracking-widest">{item.category}</span>
                  <h4 className="font-serif text-sm font-bold text-white mt-0.5 leading-snug">{item.title}</h4>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

      </div>

      {/* Lightbox Modal display */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4 md:p-8">
            <button
              onClick={() => setLightboxIndex(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition cursor-pointer z-10"
            >
              <X className="h-6 w-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative max-w-4xl max-h-[80vh] w-full flex items-center justify-center"
            >
              <img
                src={galleryItems[lightboxIndex].url}
                alt={galleryItems[lightboxIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[80vh] object-contain rounded-2xl border border-coffee-800/10 shadow-2xl"
              />
            </motion.div>

            {/* Captions navigation info block */}
            <div className="mt-5 text-center space-y-1">
              <span className="text-[10px] uppercase font-bold text-gold-400 tracking-widest font-mono">
                {galleryItems[lightboxIndex].category}
              </span>
              <h3 className="font-serif text-lg text-white font-bold leading-normal">
                {galleryItems[lightboxIndex].title}
              </h3>
              <p className="text-xs text-coffee-400">
                Photo {lightboxIndex + 1} of {galleryItems.length}
              </p>
            </div>
            
            {/* Horizontal quick navigation dots */}
            <div className="flex gap-2 mt-4">
              {galleryItems.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setLightboxIndex(i)}
                  className={`h-2 w-2 rounded-full transition cursor-pointer ${
                    lightboxIndex === i ? 'bg-gold-400 w-4' : 'bg-coffee-800'
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
