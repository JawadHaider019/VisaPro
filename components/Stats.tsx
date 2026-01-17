
import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Users, CheckCircle, Clock } from 'lucide-react';

interface AnimatedNumberProps {
  value: number;
  suffix?: string;
}

const AnimatedNumber: React.FC<AnimatedNumberProps> = ({ value, suffix = "" }) => {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: "easeOut",
        onUpdate: (latest) => {
          setDisplayValue(Math.floor(latest));
        },
      });
      return () => controls.stop();
    }
  }, [inView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}{suffix}
    </span>
  );
};

const Stats: React.FC = () => {
  const stats = [
    {
      numericValue: 240,
      suffix: "+",
      label: "We Have Worked With Clients",
      icon: <Users className="text-blue-400" size={32} />,
    },
    {
      numericValue: 95,
      suffix: "%",
      label: "Successfull Visa Process Rate",
      icon: <CheckCircle className="text-blue-400" size={32} />,
    },
    {
      numericValue: 3,
      suffix: " Months",
      label: "Application Approval Time We Follow",
      icon: <Clock className="text-blue-400" size={32} />,
    }
  ];

  return (
    <section className="py-32 bg-[#000d1a] border-y border-white/5 px-6 md:px-12 relative overflow-hidden">
      {/* Decorative Atmosphere */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-cyan-400/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="mb-8 p-6 bg-white/5 backdrop-blur-xl rounded-[2rem] border border-white/10 transition-all duration-700 group-hover:scale-110 group-hover:bg-white/10 group-hover:border-blue-500/30 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]">
                {stat.icon}
              </div>
              <div className="text-6xl md:text-7xl font-black text-white mb-4 tracking-tighter">
                <AnimatedNumber value={stat.numericValue} suffix={stat.suffix} />
              </div>
              <p className="text-blue-100/40 text-[10px] font-bold uppercase tracking-[0.4em] max-w-[240px] leading-relaxed transition-colors group-hover:text-blue-200/60">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Heroic background decorative text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[16vw] font-black text-white/[0.02] select-none pointer-events-none whitespace-nowrap uppercase tracking-tighter">
        Excellence
      </div>
    </section>
  );
};

export default Stats;
