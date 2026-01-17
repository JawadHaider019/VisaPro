
import React from 'react';
import { motion } from 'framer-motion';

const Nature: React.FC = () => {
  const galleryItems = [
    { 
      src: "https://images.unsplash.com/photo-1520967824495-b529aeba26df?q=80&w=1200&auto=format&fit=crop", 
      title: "Vast Green Forests", 
      description: "Pristine woodlands spanning the majority of the Finnish landscape.",
      span: "md:col-span-2 md:row-span-2"
    },
    { 
      src: "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=800&auto=format&fit=crop", 
      title: "Arctic Fells", 
      description: "Windswept peaks in the northern reaches of Lapland.",
      span: "md:col-span-1 md:row-span-1"
    },
    { 
      src: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?q=80&w=800&auto=format&fit=crop", 
      title: "Blue Lakes", 
      description: "Home to the world's rarest seal and countless blue horizons.",
      span: "md:col-span-1 md:row-span-1"
    },
    { 
      src: "https://images.unsplash.com/photo-1516132006923-6cf348e5dee2?q=80&w=800&auto=format&fit=crop", 
      title: "Baltic Islands", 
      description: "Beautiful archipelagos that define the southern coastline.",
      span: "md:col-span-1 md:row-span-1"
    },
     { 
      src: "https://images.unsplash.com/photo-1520967824495-b529aeba26df?q=80&w=1200&auto=format&fit=crop", 
      title: "Vast Green Forests", 
      description: "Pristine woodlands spanning the majority of the Finnish landscape.",
      span: "md:col-span-1 md:row-span-1"
    },
    { 
      src: "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=800&auto=format&fit=crop", 
      title: "Arctic Fells", 
      description: "Windswept peaks in the northern reaches of Lapland.",
      span: "md:col-span-2 md:row-span-1"
    },
    { 
     src: "https://images.unsplash.com/photo-1516132006923-6cf348e5dee2?q=80&w=800&auto=format&fit=crop", 
      title: "Amazing Wildlife", 
      description: "Habitats for bears, lynxes, and golden eagles.",
      span: "md:col-span-2 md:row-span-1"
    }
  ];

  return (
    <section className="py-24 bg-[#000d1a] text-white px-6 md:px-12 overflow-hidden relative border-t border-white/5">
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-blue-400/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="text-sm font-bold text-blue-400 uppercase tracking-[0.3em] mb-4">Discover Finland</h2>
          <h3 className="text-4xl md:text-6xl font-black tracking-tighter max-w-3xl leading-[0.9]">
            YOUR FUTURE HOME IS<br/>
            <span className="text-blue-400">UNPARALLELED.</span>
          </h3>
          <p className="mt-8 text-blue-100/60 max-w-xl text-lg font-light leading-relaxed">
            Finland's vast green forests, beautiful Baltic islands, and countless blue lakes provide a lifestyle unlike any other.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-3 gap-4 h-auto md:h-[800px]">
          {galleryItems.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className={`${item.span} relative group overflow-hidden rounded-[2rem] bg-white/5 border border-white/10`}
            >
              <img 
                src={item.src} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 p-8 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                <p className="text-sm text-white/60 font-light opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
          <div className="mt-24 text-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#003580] text-white px-12 py-5 rounded-full text-lg font-bold shadow-xl hover:bg-blue-900 transition-all border border-blue-400/20"
          >
           Show More
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default Nature;
