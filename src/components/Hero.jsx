import React from 'react';
import { useLanguage } from '../LanguageContext';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900 text-white min-h-screen flex items-center">
      {/* Abstract background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 blur-[100px] rounded-full transform -translate-y-1/2"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 max-w-4xl mx-auto leading-tight">
          {t.hero.title}
        </h1>
        <p className="mt-4 text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
          {t.hero.subtitle}
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <a
            href="#contact"
            className="px-8 py-4 rounded-lg bg-cyan-600 text-white font-semibold text-lg hover:bg-cyan-500 shadow-lg shadow-cyan-600/30 transition-all transform hover:-translate-y-1"
          >
            {t.hero.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
