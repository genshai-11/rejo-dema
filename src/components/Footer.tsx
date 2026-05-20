import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { launchProducts, orderedProducts } from '../data/products';
import { useLocalizedProducts } from '../hooks/useLocalizedProduct';

export default function Footer() {
  const { t } = useTranslation();
  const localizedLaunchProducts = useLocalizedProducts(launchProducts);

  return (
    <footer className="bg-ink text-cream-deep py-12 md:py-20 px-6 md:px-12 border-t border-cream-deep/10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-12 md:gap-16 mb-12 md:mb-20 max-w-7xl mx-auto">
        <div>
          <div className="mb-6">
            <img
              src="/logo/Logo Rejo Derma (No background).png"
              alt="Rejo Derma"
              className="h-[43px] w-auto object-contain"
            />          </div>
          <p className="font-serif italic text-lg text-cream-deep/60 mt-5 max-w-xs">
            "{t('footer.tagline')}"
          </p>
          <div className="mt-8 space-y-2 text-[13px] text-cream-deep/50 leading-relaxed">
            <p>{t('footer.education')}</p>
            <p>{t('footer.availability')}</p>
            <p>(c) 2026 Rejo Derma / {t('footer.madeIn')}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:contents gap-8">
          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[3px] text-gold-bright mb-6 font-bold">{t('nav.products')}</h4>
            <ul className="space-y-4">
              {localizedLaunchProducts.map((product) => (
                <li key={product.slug}>
                  <Link to={`/products/${product.slug}`} className="text-[13px] md:text-[15px] text-cream-deep/70 hover:text-gold-bright transition-colors block border-b border-cream-deep/10 pb-2">
                    {product.displayName}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/products" className="text-[13px] md:text-[15px] text-cream-deep/70 hover:text-gold-bright transition-colors block border-b border-cream-deep/10 pb-2">
                  {t('footer.completeRange')}
                </Link>
              </li>
              <li>
                <Link to="/routine" className="text-[13px] md:text-[15px] text-cream-deep/70 hover:text-gold-bright transition-colors block border-b border-cream-deep/10 pb-2">
                  {t('footer.routineGuide')}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-[10px] uppercase tracking-[3px] text-gold-bright mb-6 font-bold">{t('footer.navigate')}</h4>
            <ul className="space-y-4">
              <li>
                <Link to="/routine" className="text-[13px] md:text-[15px] text-cream-deep/70 hover:text-gold-bright transition-colors block border-b border-cream-deep/10 pb-2">{t('nav.routine')}</Link>
              </li>
              <li>
                <Link to="/science" className="text-[13px] md:text-[15px] text-cream-deep/70 hover:text-gold-bright transition-colors block border-b border-cream-deep/10 pb-2">{t('nav.science')}</Link>
              </li>
              <li>
                <Link to="/about" className="text-[13px] md:text-[15px] text-cream-deep/70 hover:text-gold-bright transition-colors block border-b border-cream-deep/10 pb-2">{t('nav.about')}</Link>
              </li>
              <li>
                <Link to="/contact" className="text-[13px] md:text-[15px] text-cream-deep/70 hover:text-gold-bright transition-colors block border-b border-cream-deep/10 pb-2">{t('nav.contact')}</Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-cream-deep/10 gap-6 max-w-7xl mx-auto text-center md:text-left">
        <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-widest text-cream-deep/40 font-semibold leading-relaxed">
          {t('footer.rights')} / {orderedProducts.length} {t('nav.products')} / {t('footer.officialGuide')}
        </span>
        <div className="flex flex-wrap gap-2 md:gap-4 justify-center">
          {[t('footer.madeIn'), t('footer.barrierSupport'), t('footer.glowCare')].map((item) => (
            <span key={item} className="font-mono text-[8px] md:text-[9px] uppercase tracking-widest text-cream-deep/50 px-3 py-1.5 md:px-4 md:py-2 border border-cream-deep/20 rounded-sm">
              {item}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
