import React, { createContext, useState, useContext } from 'react';

const translations = {
  en: {
    nav: {
      about: 'About Us',
      services: 'Services',
      brands: 'Brands',
      contact: 'Contact',
    },
    hero: {
      title: 'Precision Laboratory Solutions & Trusted Quality Control',
      subtitle: 'Empowering your processes with cutting-edge equipment, high-grade reagents, and expert service maintenance.',
      cta: 'Contact Us',
    },
    about: {
      title: 'About Us',
      text: 'We are a trusted partner in providing comprehensive laboratory solutions. Supported by streamlined global logistics and deep industry expertise, we deliver unyielding reliability for your water and food quality control requirements.',
    },
    services: {
      title: 'Our Specialization',
      items: [
        {
          title: 'Equipment Supply',
          desc: 'High-precision instruments for modern laboratories.',
          icon: '🔬',
        },
        {
          title: 'Reagents',
          desc: 'Certified reagents and standard solutions for accurate testing.',
          icon: '🧪',
        },
        {
          title: 'Service Maintenance',
          desc: 'Preventive maintenance and responsive repair services.',
          icon: '🛠️',
        },
        {
          title: 'Commissioning',
          desc: 'Professional installation and start-up operations.',
          icon: '⚙️',
        },
      ]
    },
    brands: {
      title: 'Trusted Global Partners',
    },
    contact: {
      title: 'Get in Touch',
      desc: 'Reach out today for supply inquiries or service consultations.',
      name: 'Your Name',
      email: 'Your Email',
      message: 'Your Message',
      submit: 'Send Message',
    },
    footer: {
      text: '© 2026 Aqualive. All rights reserved.',
    }
  },
  kg: {
    nav: {
      about: 'Биз жөнүндө',
      services: 'Кызматтар',
      brands: 'Бренддер',
      contact: 'Байланыш',
    },
    hero: {
      title: 'Так лабораториялык чечимдер жана сапатты ишенимдүү көзөмөлдөө',
      subtitle: 'Заманбап жабдуулар, жогорку сапаттагы реагенттер жана квалификациялуу сервистик тейлөө менен процесстериңизди өркүндөтүү.',
      cta: 'Биз менен байланышыңыз',
    },
    about: {
      title: 'Биз жөнүндө',
      text: 'Биз комплекстүү лабораториялык чечимдерди камсыздоодо ишенимдүү өнөктөшпүз. Глобалдык логистикага жана терең тажрыйбага таянып, суунун жана тамак-аштын сапатын көзөмөлдөө муктаждыктарыңыз үчүн жогорку ишенимдүүлүктү сунуштайбыз.',
    },
    services: {
      title: 'Биздин адистешүүбүз',
      items: [
        {
          title: 'Жабдууларды жеткирүү',
          desc: 'Заманбап лабораториялар үчүн жогорку тактыктагы приборлор.',
          icon: '🔬',
        },
        {
          title: 'Реагенттер',
          desc: 'Так сыноо үчүн тастыкталган реагенттер жана стандарттык эритмелер.',
          icon: '🧪',
        },
        {
          title: 'Сервистик тейлөө',
          desc: 'Профилактикалык тейлөө жана тез чара көрүүчү оңдоо кызматтары.',
          icon: '🛠️',
        },
        {
          title: 'Ишке киргизүү',
          desc: 'Кесиптик деңгээлде орнотуу жана ишке киргизүү операциялары.',
          icon: '⚙️',
        },
      ]
    },
    brands: {
      title: 'Ишенимдүү глобалдык өнөктөштөр',
    },
    contact: {
      title: 'Биз менен байланышыңыз',
      desc: 'Жеткирүү же сервистик тейлөө боюнча суроолор менен бизге кайрылыңыз.',
      name: 'Сиздин атыңыз',
      email: 'Электрондук почтаңыз',
      message: 'Катыңыздын тексти',
      submit: 'Кат жөнөтүү',
    },
    footer: {
      text: '© 2026 Aqualive. Бардык укуктар корголгон.',
    }
  }
};

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'kg' : 'en');
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
