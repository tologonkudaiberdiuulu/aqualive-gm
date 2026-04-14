import React from 'react';
import { useLanguage } from '../LanguageContext';

export default function About() {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
          {t.about.title}
        </h2>
        <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-light">
          {t.about.text}
        </p>
      </div>
    </section>
  );
}
