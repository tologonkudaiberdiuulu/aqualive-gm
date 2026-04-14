import React from 'react';
import { useLanguage } from '../LanguageContext';

export default function Brands() {
  const { t } = useLanguage();

  const brands = ['Hach', 'ThermoFisher', 'IKA', 'Metop'];

  return (
    <section id="brands" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl font-semibold text-slate-500 mb-10 uppercase tracking-widest text-sm">
          {t.brands.title}
        </h2>
        
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          {brands.map((brand, idx) => (
            <div key={idx} className="text-3xl font-black text-slate-800 tracking-tighter">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
