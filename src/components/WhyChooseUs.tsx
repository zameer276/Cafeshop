import { Leaf, Coffee, Zap, Sofa, Wifi, Smile, Sparkles } from 'lucide-react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: Leaf,
      title: 'Fresh Ingredients',
      description: 'We source fresh organic herbs, hand-cut chicken fillets, and culinary condiments daily for peak quality and hygiene.',
    },
    {
      icon: Coffee,
      title: 'Premium Coffee',
      description: 'Slow-roasted artisan espresso brews and authentic Kashmiri Saffron Kehwa prepared by dedicated baristas.',
    },
    {
      icon: Zap,
      title: 'Fast Service',
      description: 'Our digital kitchen pipelines and supportive servers ensure your warm pizzas and burgers reach your table in minutes.',
    },
    {
      icon: Sofa,
      title: 'Comfortable Seating',
      description: 'Ergonomic plush velvet couches, ambient designer lighting, and charging ports. Ideal for relaxing, reading, or working.',
    },
    {
      icon: Wifi,
      title: 'Free High-Speed WiFi',
      description: 'Symmetric high-speed fiber internet connection so you stay seamlessly connected with projects, classes, or social feeds.',
    },
    {
      icon: Smile,
      title: 'Family Friendly',
      description: 'A cozy, smoke-free, secure environment welcoming students, friends, parenting dates, and large family birthday reunions.',
    },
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-[#090503] relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute left-0 bottom-0 h-96 w-96 rounded-full bg-gold-950/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#a48259] font-mono">
            <Sparkles className="h-4 w-4 text-gold-400" />
            <span>Why Choose Brew Heaven</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight">
            The Ultimate Hangout Experience
          </h2>
          <div className="h-1 w-16 bg-gold-500 rounded-full mx-auto" />
          <p className="text-xs sm:text-sm text-coffee-300 leading-normal">
            More than just a caf&eacute; &mdash; we are a community-woven destination dedicated to authentic flavors, comfort, and positive vibes in Handwara.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="group relative rounded-3xl p-6.5 bg-[#120a06]/40 border border-coffee-900/30 hover:border-gold-500/20 glass-panel-light hover:bg-[#1a1009]/60 transform transition duration-350 hover:-translate-y-1"
              >
                {/* Decorative corner flash */}
                <div className="absolute top-0 right-0 h-12 w-12 rounded-bl-3xl bg-gold-500/5 group-hover:bg-gold-500/10 transition duration-350" />

                {/* Icon Wrapper */}
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1d120a] group-hover:bg-gold-500/15 text-gold-400 border border-coffee-800/80 group-hover:border-gold-500/30 transition duration-350 mb-5 shadow-sm">
                  <Icon className="h-6 w-6" />
                </div>

                <h3 className="font-serif text-lg font-bold text-gold-100 mb-2">
                  {feature.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-coffee-300 leading-relaxed font-sans font-light">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
