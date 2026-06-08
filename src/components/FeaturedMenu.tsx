import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingBag, Flame, Sparkles, Filter, Check } from 'lucide-react';
import { MenuItem, MenuItemCategory } from '../types';
import { MENU_ITEMS } from '../data';

interface FeaturedMenuProps {
  onAddToBag: (item: MenuItem) => void;
  cart: { menuItem: MenuItem; quantity: number }[];
  onAddToast: (msg: string, type: 'success' | 'info') => void;
}

export default function FeaturedMenu({ onAddToBag, cart, onAddToast }: FeaturedMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuItemCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: (MenuItemCategory | 'All')[] = [
    'All',
    'Coffee',
    'Tea',
    'Burgers',
    'Pizza',
    'Sandwiches',
    'Momos',
    'Shakes',
    'Desserts',
  ];

  // Search & Tag filtering
  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getQuantityInCart = (itemId: string) => {
    const found = cart.find((item) => item.menuItem.id === itemId);
    return found ? found.quantity : 0;
  };

  const handleAddWithFeedback = (item: MenuItem) => {
    onAddToBag(item);
    onAddToast(`🛒 Added "${item.name}" to your Handwara order basket!`, 'success');
  };

  return (
    <section id="menu" className="py-24 bg-[#0d0805] relative overflow-hidden">
      {/* Decorative Lights */}
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-coffee-950/10 blur-3xl z-0" />
      <div className="absolute left-10 bottom-10 h-72 w-72 rounded-full bg-gold-950/5 blur-3xl z-0" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a48259] font-mono">
            <Sparkles className="h-4 w-4 text-gold-400" />
            <span>Handcraft Menu Catalogue</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Explore Handwara's Favorite Dishes
          </h2>
          <div className="h-1 w-16 bg-gold-500 rounded-full mx-auto" />
          <p className="text-xs sm:text-sm text-coffee-300">
            Dine-in, takeaway, or request immediate doorstep delivery. Build your custom platter and order directly on WhatsApp.
          </p>
        </div>

        {/* Search & Filter controls bar */}
        <div className="max-w-4xl mx-auto mb-12 flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Custom Search field */}
          <div className="relative w-full md:max-w-md">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-coffee-500">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              placeholder="Search for saffron kehwa, chicken momos, burgers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#18100a] text-sm text-gold-100 placeholder-coffee-500 border border-coffee-800 rounded-2xl pl-11 pr-4 py-3.5 focus:outline-none focus:border-gold-500 transition shadow-sm"
            />
          </div>

          {/* Quick Stats badge */}
          <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl bg-coffee-950/40 border border-coffee-800/30 text-xs text-[#a48259] font-semibold">
            <Filter className="h-3.5 w-3.5 text-gold-400" />
            <span>Found {filteredItems.length} delicacies</span>
          </div>
        </div>

        {/* Horizontal Category Nav */}
        <div className="flex justify-start lg:justify-center overflow-x-auto pb-4 mb-14 scrollbar-thin select-none snap-x gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`snap-start px-5 py-3 rounded-2xl text-xs font-bold uppercase tracking-wider border transition whitespace-nowrap cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-gold-600 to-gold-500 text-[#0d0805] border-gold-500 shadow-lg shadow-gold-950/20'
                  : 'bg-coffee-950/35 text-[#a48259] border-coffee-900/40 hover:border-coffee-700/55 hover:text-gold-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filteredItems.map((item) => {
                const quantity = getQuantityInCart(item.id);
                return (
                  <motion.div
                    key={item.id}
                    layoutId={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl bg-[#130b06]/55 border border-coffee-900/40 glass-card-hover"
                  >
                    
                    {/* Item Image with hover expansion */}
                    <div className="relative aspect-video overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-108"
                      />
                      
                      {/* Popular / Combo Badges overlay */}
                      <div className="absolute top-3 left-3 flex flex-col gap-1">
                        {item.isPopular && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500/90 text-[9px] font-extrabold uppercase tracking-widest text-[#0d0805] px-2.5 py-1 backdrop-blur-sm shadow-md ring-1 ring-black/10">
                            <Flame className="h-3 w-3 inline text-[#0d0805] fill-current" /> Popular
                          </span>
                        )}
                        {!item.isPopular && item.price >= 200 && (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-gold-400/90 text-[9px] font-extrabold uppercase tracking-widest text-[#0d0805] px-2.5 py-1 backdrop-blur-sm shadow-md">
                            ⭐ Premium Feast
                          </span>
                        )}
                      </div>

                      {/* Quantity Tag */}
                      {quantity > 0 && (
                        <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-gold-500 text-[#0d0805] text-xs font-extrabold shadow-lg">
                          x{quantity}
                        </div>
                      )}
                    </div>

                    {/* Card Description Elements */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      
                      {/* Name and Price */}
                      <div className="space-y-1.5">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-[15px] font-bold text-white leading-tight group-hover:text-gold-300 transition duration-300">
                            {item.name}
                          </h3>
                          <span className="font-mono text-sm font-extrabold text-gold-400 shrink-0">
                            ₹{item.price}
                          </span>
                        </div>
                        <p className="text-xs text-coffee-300 font-sans leading-relaxed line-clamp-3">
                          {item.description}
                        </p>
                      </div>

                      {/* Add directly to Cart system */}
                      <button
                        onClick={() => handleAddWithFeedback(item)}
                        className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-xs font-extrabold tracking-wide transition-all cursor-pointer ${
                          quantity > 0 
                            ? 'bg-coffee-900 border border-gold-500/30 text-gold-300 hover:bg-coffee-800'
                            : 'bg-coffee-950 border border-coffee-850 text-coffee-200 hover:border-gold-500/25 hover:text-gold-300 hover:bg-[#1a110a]'
                        }`}
                      >
                        {quantity > 0 ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400 stroke-[3px]" />
                            <span>Add {quantity + 1} more</span>
                          </>
                        ) : (
                          <>
                            <ShoppingBag className="h-3.5 w-3.5" />
                            <span>Add to Bag</span>
                          </>
                        )}
                      </button>

                    </div>

                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <div className="py-20 text-center space-y-4 bg-coffee-950/10 border border-dashed border-coffee-900 rounded-3xl">
              <p className="text-coffee-400 font-medium font-serif">No scrumptious items match your query.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-full bg-gold-500 text-coffee-950 text-xs font-bold hover:bg-gold-400 transition cursor-pointer"
              >
                Reset Search Filters
              </button>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
