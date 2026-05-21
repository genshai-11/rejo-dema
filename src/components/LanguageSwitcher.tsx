import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';

interface LanguageSwitcherProps {
  isLight?: boolean;
}

export default function LanguageSwitcher({ isLight = false }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ko' : 'en';
    i18n.changeLanguage(newLang);
  };

  const activeColor   = isLight ? '#F8F4EE'               : '#000000';
  const inactiveColor = isLight ? 'rgba(248,244,238,0.35)' : 'rgba(0,0,0,0.3)';
  const separatorClass = isLight ? 'bg-cream-deep/20' : 'bg-ink/10';

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[3px] text-ink/40 hover:text-gold transition-colors"
    >
      <motion.span
        animate={{ color: i18n.language === 'en' ? activeColor : inactiveColor }}
        className="transition-colors"
      >
        EN
      </motion.span>
      <span className={`w-[1px] h-[8px] ${separatorClass}`}></span>
      <motion.span
        animate={{ color: i18n.language === 'ko' ? activeColor : inactiveColor }}
        className="transition-colors"
      >
        KR
      </motion.span>
    </button>
  );
}
