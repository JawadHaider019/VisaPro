
import React from 'react';
import { SERVICES } from '../constants';

const IconMap: Record<string, React.ReactNode> = {
  GraduationCap: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>,
  Users: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  Briefcase: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white px-6 md:px-12 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-[120px] opacity-50 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-sm font-bold text-blue-400 uppercase tracking-[0.3em] mb-4">OUR EXPERTIES</h2>
          <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight uppercase">
            Specialized Visa & <span className="text-[#003580]">Consulting.</span>
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg md:text-xl font-light leading-relaxed">
            From world-class education to thriving careers, we manage the intricate details of your Finnish residence permit.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div 
              key={service.id} 
              className="group relative bg-white border border-slate-100 p-10 md:p-12 rounded-[2.5rem] shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_80px_rgba(0,53,128,0.08)] transition-all duration-500 hover:-translate-y-3 overflow-hidden flex flex-col h-full"
            >
              {/* Number Indicator in background */}
              <div className="absolute top-8 right-8 text-7xl font-bold text-slate-50 opacity-[0.05] pointer-events-none transition-all duration-500 group-hover:scale-110 group-hover:opacity-10">
                0{index + 1}
              </div>

              <div className="relative z-10 flex-grow">
                <div className="w-20 h-20 bg-slate-50 text-[#003580] rounded-[2rem] flex items-center justify-center mb-10 group-hover:bg-[#003580] group-hover:text-white group-hover:rotate-6 transition-all duration-500 shadow-sm">
                  {IconMap[service.icon]}
                </div>
                
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6 tracking-tight group-hover:text-[#003580] transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-500 mb-10 text-lg leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              <div className="relative z-10 mt-auto">
                <a 
                  href={`#${service.id}`} 
                  className="inline-flex items-center gap-3 text-sm font-bold text-[#003580] uppercase tracking-widest group/link"
                >
                  <span className="relative overflow-hidden inline-block">
                    <span className="block transition-transform duration-300 group-hover/link:-translate-y-full">
                      Learn More
                    </span>
                    <span className="absolute top-0 left-0 block transition-transform duration-300 translate-y-full group-hover/link:translate-y-0">
                      Explore Service
                    </span>
                  </span>
                  <div className="w-10 h-10 border border-slate-200 rounded-full flex items-center justify-center transition-all duration-300 group-hover/link:bg-[#003580] group-hover/link:border-[#003580] group-hover/link:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </div>
                </a>
              </div>

              {/* Subtle hover gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Bottom CTA for Services */}
        <div className="mt-20 text-center">
          <p className="text-slate-400 text-sm font-medium italic mb-6">
            Looking for something specific? We offer customized packages.
          </p>
          <div className="h-px w-24 bg-slate-100 mx-auto" />
        </div>
      </div>
    </section>
  );
};

export default Services;
