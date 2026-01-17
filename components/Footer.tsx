
import React, { useRef } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { FaWhatsapp } from "react-icons/fa";
import { motion, useInView, Variants } from 'framer-motion';

const Footer: React.FC = () => {
  const collaborationRef = useRef<HTMLElement>(null);
  const footerRef = useRef<HTMLElement>(null);
  
  const isCollaborationInView = useInView(collaborationRef, { once: true, margin: "-100px" });
  const isFooterInView = useInView(footerRef, { once: true, margin: "-50px" });

  const whatsappNumber = '358401234567'; // Placeholder
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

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
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  const slideInLeft: Variants = {
    hidden: { opacity: 0, x: -100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  const slideInRight: Variants = {
    hidden: { opacity: 0, x: 100 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <>
      {/* Collaboration / Call-to-Action Section */}
      <section 
        ref={collaborationRef}
        className='overflow-x-hidden pb-20 border-b border-white/10 relative flex items-center justify-center flex-col gap-6 md:gap-8 text-center bg-[#000d1a] min-h-screen px-4'
      >
        <div className="absolute bottom-20 left-4 sm:left-10 w-48 h-48 sm:w-72 sm:h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-20 right-4 sm:right-10 w-48 h-48 sm:w-72 sm:h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />

        <div className="z-50 cursor-pointer absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <motion.div 
            initial="hidden"
            animate={isCollaborationInView ? "visible" : "hidden"}
            variants={{
              hidden: { scale: 0 },
              visible: { scale: 1, transition: { duration: 0.6, ease: [0.175, 0.885, 0.32, 1.275] } }
            }}
            className='bg-blue-400 hover:bg-white hover:text-blue-900 w-24 h-24 md:w-32 md:h-32 lg:w-44 lg:h-44 rounded-full text-blue-950 font-black flex flex-col items-center justify-center text-[10px] md:text-sm tracking-widest transition-all duration-300 hover:scale-110 group shadow-2xl shadow-blue-400/20'
          >
            <ArrowRight className='group-hover:rotate-[-45deg] transition-transform duration-500 mb-1 w-6 h-6 ' />
            <span className='uppercase'>Free Assessment</span>
          </motion.div>
        </div>
        
        <motion.h2 
          variants={itemVariants}
          initial="hidden"
          animate={isCollaborationInView ? "visible" : "hidden"}
          className='text-xl md:text-2xl font-black text-blue-400 tracking-[0.3em] uppercase'
        >
          Get Your Free Assessment Today
        </motion.h2>
        
        <h1 className='text-6xl sm:text-7xl md:text-9xl  font-black leading-tight md:leading-none px-2 text-white tracking-tighter relative z-10'>
          <motion.span variants={slideInLeft} initial="hidden" animate={isCollaborationInView ? "visible" : "hidden"} className='inline-block'>
           TALK TO 
          </motion.span>
          <br/>
          <motion.span variants={slideInRight} initial="hidden" animate={isCollaborationInView ? "visible" : "hidden"} className='inline-block text-blue-400'>
            CONSULTANT
          </motion.span>
        </h1>
      </section>

      {/* Main Footer Section */}
      <footer ref={footerRef} className="bg-[#000d1a] text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl opacity-50" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-400/5 rounded-full blur-3xl opacity-50" />
        </div>

        <motion.div variants={containerVariants} initial="hidden" animate={isFooterInView ? "visible" : "hidden"} className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
            {/* Brand Information */}
            <motion.div variants={itemVariants} className="lg:col-span-4 border border-white/10 p-8 rounded-[2.5rem] backdrop-blur-xl bg-white/5 shadow-2xl">
              <h2 className="text-3xl font-black text-white tracking-tighter mb-6">
                VisaPro<span className="text-blue-400">.</span>
              </h2>
             
              <p className="text-blue-100/50 text-sm leading-relaxed mb-10 font-light">
               VisaPro make immigration to Finland simpler. Our range of services include obtaining Finnish residence permits based on studies, work, and family ties.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 group cursor-pointer">
                  <div className="w-12 h-12 bg-blue-400 text-blue-950 rounded-2xl flex items-center justify-center group-hover:bg-white transition-all duration-500">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-blue-200/40 text-[10px] font-bold uppercase tracking-widest">Inquiries</p>
                    <p className="text-white font-medium">info@visapro.fi</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className='flex flex-col justify-between lg:col-span-8'>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-12 border-b border-white/10 pb-12 mb-12">
                {/* Services Column */}
                <div>
                  <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-8">Services</h3>
                  <ul className="space-y-4">
                    {['Study In Finland', 'Family Ties', 'Work Immigration'].map(item => (
                      <li key={item}><a href="#" className="text-blue-100/50 hover:text-blue-400 transition-all text-sm font-medium">{item}</a></li>
                    ))}
                  </ul>
                </div>
                
                {/* Useful Links Column */}
                <div>
                  <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-8">Useful Links</h3>
                  <ul className="space-y-4">
                    {['Packages', 'About Us', 'Contact Us'].map(item => (
                      <li key={item}><a href="#" className="text-blue-100/50 hover:text-blue-400 transition-all text-sm font-medium">{item}</a></li>
                    ))}
                  </ul>
                </div>

                {/* Discover More Column */}
                <div className="col-span-2 md:col-span-1">
                  <h3 className="text-white font-bold text-xs uppercase tracking-[0.3em] mb-8">Discover More</h3>
                  <ul className="space-y-4 mb-8">
                    {['Talk To A Consultant', 'Free Assessment Today'].map(item => (
                      <li key={item}><a href="#" className="text-blue-100/50 hover:text-blue-400 transition-all text-sm font-medium">{item}</a></li>
                    ))}
                  </ul>
                  <div className="flex gap-4">
                    <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-blue-400/10 hover:bg-blue-400 rounded-2xl flex items-center justify-center text-blue-400 hover:text-blue-950 border border-blue-400/20 transition-all">
                      <FaWhatsapp size={24} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Newsletter Block */}
              <div className="bg-white/5 p-8 rounded-[2rem] backdrop-blur-md border border-white/10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2 tracking-tight">Stay Informed</h4>
                    <p className="text-blue-100/40 text-sm">Updates on Finnish immigration policies.</p>
                  </div>
                  <div className="flex w-full md:w-auto gap-3">
                    <input type="email" placeholder="Email address" className="flex-1 md:w-64 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-white text-sm focus:ring-2 focus:ring-blue-400 outline-none transition-all" />
                    <button className="p-4 bg-blue-400 text-blue-950 rounded-2xl hover:bg-white transition-all shadow-xl shadow-blue-400/10">
                      <ArrowRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-blue-100/30 text-[10px] font-bold uppercase tracking-[0.15em] text-center md:text-left">
              VisaPro | Powered by tsorbit Revenue Booster Digital Marketing Agency <br className="hidden md:block"/>
              Copyright for UD Consulting Oy
            </div>
            <div className="flex gap-8">
              <a href="#" className="text-blue-100/20 text-[10px] font-bold uppercase tracking-widest hover:text-blue-400 transition-colors">Terms & Conditions</a>
            </div>
          </div>
        </motion.div>
      </footer>
    </>
  );
};

export default Footer;
