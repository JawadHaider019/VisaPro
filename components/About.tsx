
import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="grid grid-cols-2 gap-4">
          <img src="https://picsum.photos/seed/fin-office/400/500" className="rounded-2xl shadow-lg mt-12" alt="Office" />
          <img src="https://picsum.photos/seed/fin-people/400/500" className="rounded-2xl shadow-lg" alt="Team" />
        </div>
        
        <div>
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-4">Who we are</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-6 leading-snug">
            Expert Immigration Consulting based in the Heart of Finland.
          </h3>
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">
            VisaPro is an immigration consulting company dedicated to making your transition to Finland seamless. 
            We provide end-to-end guidance, from customized consulting packages to obtaining your residence permit.
          </p>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1 text-xl">We know what we are doing</h4>
                <p className="text-slate-500">Years of experience in the Finnish legal and academic landscapes.</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-1 text-xl">Customized Packages</h4>
                <p className="text-slate-500">Solutions tailored specifically to your unique needs and background.</p>
              </div>
            </div>
          </div>
          
          <button className="mt-10 inline-flex items-center gap-2 text-[#003580] font-bold hover:gap-4 transition-all group">
            Leave a contact request 
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
