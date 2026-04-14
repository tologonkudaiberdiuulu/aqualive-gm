import React from 'react';
import { useLanguage } from '../LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  return (
    <section id="services" className="py-24 bg-slate-900 relative">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-900/20 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16 text-white">
          {t.services.title}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {t.services.items.map((item, index) => (
            <div 
              key={index} 
              className="glass-dark p-8 rounded-2xl hover:scale-[1.02] transition-transform duration-300"
            >
              <div className="text-5xl mb-6">{item.icon}</div>
              <h3 className="text-2xl font-semibold text-white mb-4">
                {item.title}
              </h3>
              <p className="text-slate-300 font-light leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
