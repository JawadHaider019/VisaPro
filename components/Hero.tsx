
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, ShieldCheck, ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroProps {
  onOpenAssistant: () => void;
}

const SLIDES = [
  {
    image: "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=2000&auto=format&fit=crop",
    badge: "Official Finnish Immigration Support",
    headline: "YOUR FUTURE",
    accent: "SECURED.",
    description: "Experience a seamless transition to Finland with VisaPro. We provide premium legal guidance for students, professionals, and families."
  },
  {
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2000&auto=format&fit=crop",
    badge: "Career & Growth Specialized",
    headline: "PROFESSIONAL",
    accent: "HORIZONS.",
    description: "Unlock specialist and research opportunities in the world's most innovative economy. Your Finnish career starts with expert consulting."
  },
  {
    image: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=2000&auto=format&fit=crop",
    badge: "Family Reunification Experts",
    headline: "FAMILIES",
    accent: "UNITED.",
    description: "Finland is the best place to raise a family. We specialize in making your loved ones' move as simple and efficient as possible."
  }
];

const Hero: React.FC<HeroProps> = ({ onOpenAssistant }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const paginate = (newDirection: number) => {
    setCurrent((prev) => (prev + newDirection + SLIDES.length) % SLIDES.length);
  };

  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden bg-[#000d1a] selection:bg-blue-500/30">
      <AnimatePresence mode="wait">
        <motion.div 
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 z-0"
        >
          {/* Background Image with Ken Burns effect */}
          <motion.img 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.5 }}
            transition={{ duration: 8, ease: "easeOut" }}
            src={SLIDES[current].image} 
            alt="Finland Background"
            className="w-full h-full object-cover grayscale-[20%]"
          />
          
          {/* Layered Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#000d1a] via-[#000d1a]/70 to-transparent z-10"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#000d1a] via-transparent to-transparent z-10"></div>
        </motion.div>
      </AnimatePresence>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={`content-${current}`}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            >
              {/* Premium Badge */}
              <div className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 bg-blue-500/10 backdrop-blur-md border border-blue-400/20 rounded-full">
                <ShieldCheck size={14} className="text-blue-400" />
                <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-blue-200">
                  {SLIDES[current].badge}
                </span>
              </div>

              {/* Dynamic Headline */}
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-[0.9] tracking-tighter text-white mb-8">
                {SLIDES[current].headline}<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  {SLIDES[current].accent}
                </span>
              </h1>

              {/* Dynamic Description */}
              <p className="text-lg md:text-xl text-blue-100/50 max-w-xl font-light leading-relaxed mb-12">
                {SLIDES[current].description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Persistent Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-5 w-full sm:w-auto"
          >
            <button 
             
              className="group relative px-10 py-5 bg-white text-[#000d1a] rounded-2xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-4 transition-all hover:bg-blue-50 active:scale-95 shadow-2xl"
            >
              Start Free Assessment
              <div className="w-6 h-6 bg-[#000d1a] text-white rounded-full flex items-center justify-center transition-transform group-hover:translate-x-1">
                <ArrowRight size={14} />
              </div>
            </button>

          
          </motion.div>
        </div>
      </div>

      {/* Slider Controls - Bottom Right */}
      <div className="absolute bottom-12 right-12 z-30 flex items-center gap-6">
        <div className="flex gap-2">
          {SLIDES.map((_, idx) => (
            <button 
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`h-1 transition-all duration-500 rounded-full ${current === idx ? 'w-12 bg-blue-400' : 'w-4 bg-white/20 hover:bg-white/40'}`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        
        <div className="h-8 w-px bg-white/10 mx-2 hidden sm:block"></div>
        
        <div className="hidden sm:flex gap-4">
          <button 
            onClick={() => paginate(-1)}
            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#000d1a] transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={() => paginate(1)}
            className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-[#000d1a] transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

    
    </section>
  );
};

export default Hero;
