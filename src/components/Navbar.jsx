import React from 'react';
import { useLanguage } from '../LanguageContext';

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <nav className="fixed w-full z-50 glass-dark top-0 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              AQUALIVE
            </span>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#about" className="text-slate-300 hover:text-white font-medium transition-colors">
              {t.nav.about}
            </a>
            <a href="#services" className="text-slate-300 hover:text-white font-medium transition-colors">
              {t.nav.services}
            </a>
            <a href="#brands" className="text-slate-300 hover:text-white font-medium transition-colors">
              {t.nav.brands}
            </a>
            <a href="#contact" className="text-slate-300 hover:text-white font-medium transition-colors">
              {t.nav.contact}
            </a>
            
            <button 
              onClick={toggleLanguage}
              className="ml-4 px-4 py-1.5 rounded-full bg-cyan-600/20 text-cyan-400 border border-cyan-600/30 font-medium hover:bg-cyan-600 hover:text-white transition-all shadow-md"
            >
              {language === 'en' ? 'KG' : 'EN'}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
