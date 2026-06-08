import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, Sparkles } from 'lucide-react';
import { FAQ_ITEMS } from '../data';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-24 bg-[#0d0805] relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-gold-950/5 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a48259] font-mono">
            <HelpCircle className="h-4 w-4 text-gold-400" />
            <span>Frequestly Asked Queries</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Common Questions
          </h2>
          <div className="h-1 w-16 bg-gold-500 rounded-full mx-auto" />
          <p className="text-xs sm:text-sm text-coffee-300">
            Got questions about timings, special diets, or customized billing? Browse our quick answers or contact us directly on WhatsApp!
          </p>
        </div>

        {/* Collapsible Accordion entries */}
        <div className="space-y-4">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-3xl border border-coffee-950 bg-[#120a06]/35 glass-panel-light overflow-hidden transition-all duration-350 hover:border-coffee-800/40"
              >
                {/* Header click bar */}
                <button
                  type="button"
                  onClick={() => toggleIndex(idx)}
                  className="w-full flex items-center justify-between text-left p-6.5 text-white hover:text-gold-200 focus:outline-none transition-colors duration-250 cursor-pointer"
                >
                  <h3 className="font-serif text-sm sm:text-base font-bold leading-snug">
                    {item.question}
                  </h3>
                  <div className={`p-1 rounded-full bg-coffee-950 text-gold-400 border border-coffee-900/60 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Collapsible answer Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                    >
                      <div className="p-6.5 pt-0 border-t border-coffee-900/20 text-xs sm:text-sm text-coffee-300 leading-relaxed font-sans font-light">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
