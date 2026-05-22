import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Globe } from 'lucide-react';

interface LanguageSwitcherProps {
  isLight?: boolean;
}

export default function LanguageSwitcher({ isLight = false }: LanguageSwitcherProps) {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ko' : 'en';
    i18n.changeLanguage(newLang);
  };

  const isEN = i18n.language === 'en';

  const globeColor  = isLight ? 'rgba(248,244,238,0.5)' : 'rgba(0,0,0,0.3)';
  const activeText  = isLight ? '#F8F4EE'               : '#000000';
  const inactiveText = isLight ? 'rgba(248,244,238,0.35)' : 'rgba(0,0,0,0.28)';
  const dividerClass = isLight ? 'bg-cream-deep/20' : 'bg-ink/10';

  return (
    <button
      onClick={toggleLanguage}
      className="group flex items-center gap-2 hover:opacity-100 transition-opacity"
      aria-label="Toggle language"
    >
      <Globe
        size={11}
        strokeWidth={1.8}
        style={{ color: globeColor }}
        className="group-hover:text-gold transition-colors shrink-0"
      />
      <div className="flex items-center gap-[6px] font-mono text-[9px] uppercase tracking-[2.5px]">
        <motion.span
          animate={{ color: isEN ? activeText : inactiveText }}
          transition={{ duration: 0.2 }}
        >
          EN
        </motion.span>
        <span className={`w-[1px] h-[8px] ${dividerClass}`} />
        <motion.span
          animate={{ color: !isEN ? activeText : inactiveText }}
          transition={{ duration: 0.2 }}
        >
          KR
        </motion.span>
      </div>
    </button>
  );
}
