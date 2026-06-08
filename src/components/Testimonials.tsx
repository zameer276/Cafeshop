import { motion } from 'motion/react';
import { Quote, MessageSquare, Star } from 'lucide-react';
import { REVIEWS } from '../data';

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-[#090503] relative overflow-hidden">
      {/* Decors background */}
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-coffee-950/15 blur-3xl" />
      <div className="absolute left-10 top-10 h-80 w-80 rounded-full bg-gold-950/5 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a48259] font-mono">
            <MessageSquare className="h-4 w-4 text-gold-400" />
            <span>Patron Testimonials</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            Loved By The Locals
          </h2>
          <div className="h-1 w-16 bg-gold-500 rounded-full mx-auto" />
          <p className="text-xs sm:text-sm text-coffee-300">
            Read stories from local students, food explorers, and families who make Brew Heaven Cafe Handwara their everyday home.
          </p>
        </div>

        {/* Testimonials Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {REVIEWS.map((review, inx) => (
            <div
              key={review.id}
              className="relative rounded-3xl p-8 bg-[#120a06]/40 border border-coffee-900/30 glass-panel-light flex flex-col justify-between hover:border-gold-500/25 duration-350 transition shadow-md group"
            >
              <div className="absolute top-6 right-6 text-gold-500 opacity-20 group-hover:opacity-40 transition shrink-0">
                <Quote className="h-10 w-10 fill-current" />
              </div>

              <div className="space-y-4 relative">
                {/* Visual Gold Stars */}
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4.5 w-4.5 text-gold-400 fill-current"
                    />
                  ))}
                </div>

                {/* Review Text */}
                <p className="text-xs sm:text-sm italic leading-relaxed text-coffee-200">
                  "{review.text}"
                </p>
              </div>

              {/* User Bio Footer */}
              <div className="mt-8 flex items-center gap-4 pt-4 border-t border-coffee-800/10">
                <img
                  src={review.photoUrl}
                  alt={review.name}
                  referrerPolicy="no-referrer"
                  className="h-12 w-12 rounded-full object-cover shadow-sm ring-1 ring-gold-500/20"
                />
                
                <div>
                  <h4 className="font-serif text-sm font-bold text-white leading-normal">
                    {review.name}
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] text-coffee-400 font-medium font-mono uppercase">
                    <span>Verified Dinner Patrons</span>
                    <span>&bull;</span>
                    <span>{review.date}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Trustpilot / Google Review badging */}
        <div className="mt-14 text-center">
          <p className="text-xs text-coffee-400 flex items-center justify-center gap-1.5 flex-wrap">
            <span>Overall rating:</span> 
            <span className="font-bold text-white font-mono text-sm">4.9 / 5.0 ★</span>
            <span>based on over 450+ physical guest register feedback and online Google Map reviews.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
