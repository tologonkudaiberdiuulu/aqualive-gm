import React from 'react';
import { useLanguage } from '../LanguageContext';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-slate-400 font-light text-sm">
          {t.footer.text}
        </p>
      </div>
    </footer>
  );
}
