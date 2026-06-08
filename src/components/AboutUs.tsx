import { Heart, Users, Coffee, Sparkles } from 'lucide-react';

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-[#0d0805] relative overflow-hidden">
      {/* Background Decorative Rings */}
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-coffee-900/10 blur-3xl" />
      <div className="absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-gold-900/5 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Images Grid Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-gold-500 to-coffee-400 opacity-20 blur" />
              <img
                src="https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=800&q=80"
                alt="Brew Heaven Handwara Cozy Corner View"
                referrerPolicy="no-referrer"
                className="relative rounded-3xl object-cover h-96 w-full shadow-2xl"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1453614512568-c4024d13c247?auto=format&fit=crop&w=400&q=80"
                alt="Artisan Barista Pouring Cappuccino"
                referrerPolicy="no-referrer"
                className="rounded-2xl object-cover h-36 w-full shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80"
                alt="Fresh Chocolate Pastries"
                referrerPolicy="no-referrer"
                className="rounded-2xl object-cover h-36 w-full shadow-lg"
              />
            </div>
          </div>

          {/* Details Content Column (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a48259] font-mono">
                <Sparkles className="h-4 w-4 text-gold-400" />
                <span>Our Story &amp; Philosophy</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
                Where Handwara Gathers <br />
                For Pure Comfort &amp; Flavor
              </h2>
              <div className="h-1 w-20 bg-gold-500 rounded-full" />
            </div>

            <div className="text-sm sm:text-base text-coffee-200 space-y-4 leading-relaxed">
              <p>
                Brew Heaven Caf&eacute; Handwara was founded with a singular, beautiful mission: to craft an authentic modern sanctuary where exceptional coffee meets heartwarming hospitality. Located centrally in Banday Mohalla, Handwara, we serve as the premier fast-food and cultural hub for local students, working professionals, families, and travelers.
              </p>
              <p>
                Every single item in our kitchen is prepared with meticulous care. Whether you are craving the rich aroma of traditional Kashmiri Saffron Kehwa, sipping on a decant Nutella Oreo Shake, or indulging in our golden, wok-tossed Schezwan Momos or premium gourmet burgers, we ensure every bite feels like absolute bliss.
              </p>
              <p>
                Our spacious, Instagram-worthy aesthetic layouts and comfortable lounge couches provide free high-speed WiFi, offering you the absolute ideal destination to brainstorm, unwind, read a favorite book, or share a premium laughter-fueled meal with those who matter most. 
              </p>
            </div>

            {/* Core Values / Stats blocks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4 border-t border-coffee-800/20">
              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400">
                  <Heart className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Local Heart</h4>
                <p className="text-xs text-coffee-300">Proudly serving fresh tastes tailored to Handwara’s food heritage.</p>
              </div>

              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400">
                  <Users className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Student Hub</h4>
                <p className="text-xs text-coffee-300">Affordable combos, cozy study seats, and active student discounts.</p>
              </div>

              <div className="space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500/10 text-gold-400">
                  <Coffee className="h-5 w-5" />
                </div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider">Premium Grade</h4>
                <p className="text-xs text-coffee-300">High-grade select beans, fresh ingredients, and gourmet preparation.</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
