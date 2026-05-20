import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ko' : 'en';
    i18n.changeLanguage(newLang);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[3px] text-ink/40 hover:text-gold transition-colors"
    >
      <motion.span
        animate={{ color: i18n.language === 'en' ? '#000' : 'rgba(0,0,0,0.3)' }}
        className="transition-colors"
      >
        EN
      </motion.span>
      <span className="w-[1px] h-[8px] bg-ink/10"></span>
      <motion.span
        animate={{ color: i18n.language === 'ko' ? '#000' : 'rgba(0,0,0,0.3)' }}
        className="transition-colors"
      >
        KR
      </motion.span>
    </button>
  );
}
