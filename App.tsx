
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Stats from './components/Stats';
import Nature from './components/Nature';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import AssistantModal from './components/AssistantModal';

const App: React.FC = () => {
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onOpenAssistant={() => setIsAssistantOpen(true)} />
      
      <main className="flex-grow">
        <Hero onOpenAssistant={() => setIsAssistantOpen(true)} />
        <About />
        <Stats />
        <Services />
        <Nature />
        <FAQ />
      </main>

      <Footer />
      
      {isAssistantOpen && (
        <AssistantModal onClose={() => setIsAssistantOpen(false)} />
      )}

      {/* Persistent CTA Trigger for Mobile */}
      <button 
        onClick={() => setIsAssistantOpen(true)}
        className="fixed bottom-6 right-6 md:hidden bg-[#003580] text-white p-4 rounded-full shadow-2xl z-40 transition-transform active:scale-95"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z"/></svg>
      </button>
    </div>
  );
};

export default App;
