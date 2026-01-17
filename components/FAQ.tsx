
import React, { useState, useRef, startTransition } from 'react';
import { motion, useInView, AnimatePresence, Variants } from 'framer-motion';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { FAQS } from '../constants';

const FAQ: React.FC = () => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const faqContainerRef = useRef<HTMLDivElement>(null);
  
  const isSectionInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-50px" });
  const isFaqContainerInView = useInView(faqContainerRef, { once: true, margin: "-50px" });

  // Animation variants
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  const headerVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const backgroundVariants: Variants = {
    hidden: { scale: 0, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: "easeOut"
      }
    }
  };

  const answerVariants: Variants = {
    collapsed: { 
      opacity: 0,
      height: 0,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    },
    expanded: { 
      opacity: 1,
      height: "auto",
      transition: {
        duration: 0.4,
        ease: "easeOut"
      }
    }
  };

  const handleToggle = (index: number) => {
    startTransition(() => {
      setExpandedIndex(current => current === index ? null : index);
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      handleToggle(index);
    }
  };

  return (
    <section 
      ref={sectionRef}
      className="w-full bg-white text-slate-900 py-24 md:py-32 px-6 md:px-20 relative z-20 overflow-hidden"
      aria-label="Frequently Asked Questions"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          variants={backgroundVariants}
          initial="hidden"
          animate={isSectionInView ? "visible" : "hidden"}
          className="absolute top-10 md:top-20 right-10 md:right-20 w-48 md:w-96 h-48 md:h-96 bg-blue-50 rounded-full blur-3xl opacity-50" 
        />
        <motion.div 
          variants={backgroundVariants}
          initial="hidden"
          animate={isSectionInView ? "visible" : "hidden"}
          transition={{ delay: 0.2 }}
          className="absolute bottom-10 md:bottom-20 left-10 md:left-20 w-48 md:w-96 h-48 md:h-96 bg-slate-50 rounded-full blur-3xl opacity-50" 
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div 
          ref={headerRef}
          variants={headerVariants}
          initial="hidden"
          animate={isHeaderInView ? "visible" : "hidden"}
          className="flex flex-col md:flex-row justify-between items-center text-center md:text-left mb-20"
        >
          <div className="text-4xl md:text-6xl lg:text-8xl font-black uppercase leading-none tracking-tighter text-slate-900">
            <motion.h3 
              variants={itemVariants}
              className="text-[#003580] text-sm md:text-base font-bold mb-4 uppercase tracking-[0.3em]"
            >
              FAQ
            </motion.h3>
            EVERYTHING<br />
            <span className="text-[#003580]">YOU NEED</span><br />
            TO KNOW
          </div>

          <motion.p 
            variants={itemVariants}
            className="text-base md:text-lg text-slate-500 tracking-wide max-w-md mt-10 md:mt-0 md:pt-16 text-center md:text-left font-light leading-relaxed"
          >
            Find answers to common questions about Finnish residency, study permits, and family reunification. 
            Can't find what you're looking for? Talk to our consultants for personalized guidance.
          </motion.p>
        </motion.div>

        {/* FAQ List */}
        <motion.div 
          ref={faqContainerRef}
          variants={containerVariants}
          initial="hidden"
          animate={isFaqContainerInView ? "visible" : "hidden"}
          className="w-full border-t border-slate-100 overflow-hidden divide-y divide-slate-100"
        >
          {FAQS.map((faq, index) => {
            const isOpen = expandedIndex === index;
            
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`group flex flex-col md:flex-row items-center justify-between md:items-start px-4 md:px-12 py-10 md:py-14 transition-all duration-500 cursor-pointer ${
                  isOpen ? "bg-blue-50/30 border-l-4 border-[#003580]" : "border-l-4 border-transparent"
                }`}
                onClick={() => handleToggle(index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
              >
                <div className="flex flex-col justify-center md:w-5/6 w-full pr-0 md:pr-12">
                  <motion.h3 
                    className={`text-xl md:text-2xl lg:text-3xl font-bold uppercase tracking-tight text-left w-full transition-all duration-300 ${
                      isOpen ? "text-[#003580]" : "text-slate-800 group-hover:text-[#003580]"
                    }`}
                  >
                    {faq.question}
                  </motion.h3>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-answer-${index}`}
                        variants={answerVariants}
                        initial="collapsed"
                        animate="expanded"
                        exit="collapsed"
                        className="mt-6 overflow-hidden"
                      >
                        <p className="text-slate-600 text-base md:text-lg lg:text-xl leading-relaxed font-light">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="flex items-center justify-end md:w-1/6 w-full mt-6 md:mt-0">
                  <motion.div
                    className="transform transition-all duration-500 group-hover:scale-125"
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <ArrowUpRight className="w-8 h-8 md:w-10 md:h-10 text-[#003580]" />
                    ) : (
                      <ArrowDownRight className="w-8 h-8 md:w-10 md:h-10 text-slate-200 group-hover:text-[#003580]" />
                    )}
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#003580] text-white px-12 py-5 rounded-full text-lg font-bold shadow-xl hover:bg-blue-900 transition-all"
          >
            Still Have Questions? Talk To Us
          </motion.button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
