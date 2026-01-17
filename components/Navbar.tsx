
import React from 'react';

interface NavbarProps {
  onOpenAssistant: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenAssistant }) => {
  return (
    <nav className="glass-nav sticky top-0 z-50 py-4 px-6 md:px-12 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div className="text-2xl font-bold tracking-tighter text-[#003580]">
          VisaPro<span className="text-blue-400">.</span>
        </div>
        <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a href="#services" className="hover:text-[#003580] transition-colors">Services</a>
          <a href="#packages" className="hover:text-[#003580] transition-colors">Packages</a>
          <a href="#about" className="hover:text-[#003580] transition-colors">About Us</a>
          <a href="#contact" className="hover:text-[#003580] transition-colors">Contact Us</a>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="hidden sm:flex items-center gap-4 text-sm font-medium mr-4">
          <button className="hover:text-[#003580]">Login</button>
          <button className="bg-slate-100 px-3 py-1.5 rounded-md hover:bg-slate-200">Register</button>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer p-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
            <span className="absolute -top-1 -right-1 bg-[#003580] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </div>
          <button 
            onClick={onOpenAssistant}
            className="bg-[#003580] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#002a66] transition-all shadow-lg hover:shadow-xl active:scale-95 whitespace-nowrap"
          >
            Talk To A Consultant
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
