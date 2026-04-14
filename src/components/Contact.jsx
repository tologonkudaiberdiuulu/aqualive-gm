import React from 'react';
import { useLanguage } from '../LanguageContext';

export default function Contact() {
  const { t } = useLanguage();

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            {t.contact.title}
          </h2>
          <p className="text-lg text-slate-600 font-light">
            {t.contact.desc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          {/* Contact Details */}
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1 text-cyan-600 text-2xl">📍</div>
              <div className="ml-4">
                <h4 className="text-lg font-medium text-slate-900">Address</h4>
                <p className="mt-1 text-slate-600 font-light">Bishkek, Kyrgyzstan</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1 text-cyan-600 text-2xl">📞</div>
              <div className="ml-4">
                <h4 className="text-lg font-medium text-slate-900">Phone</h4>
                <p className="mt-1 text-slate-600 font-light">+996 (555) 00-00-00</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1 text-cyan-600 text-2xl">✉️</div>
              <div className="ml-4">
                <h4 className="text-lg font-medium text-slate-900">Email</h4>
                <p className="mt-1 text-slate-600 font-light">info@aqualive.kg</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form className="glass p-8 rounded-2xl bg-white shadow-xl shadow-slate-200" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-6">
              <div>
                <label className="sr-only">{t.contact.name}</label>
                <input 
                  type="text" 
                  placeholder={t.contact.name}
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
                />
              </div>
              <div>
                <label className="sr-only">{t.contact.email}</label>
                <input 
                  type="email" 
                  placeholder={t.contact.email}
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
                />
              </div>
              <div>
                <label className="sr-only">{t.contact.message}</label>
                <textarea 
                  rows="4"
                  placeholder={t.contact.message}
                  className="w-full px-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"
                ></textarea>
              </div>
              <button 
                type="submit"
                className="w-full bg-slate-900 text-white font-medium py-3 px-4 rounded-lg hover:bg-slate-800 transition-colors"
              >
                {t.contact.submit}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
