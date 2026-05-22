import { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Ticker from "../components/Ticker";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const { i18n } = useTranslation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    const activeLanguage = i18n.resolvedLanguage || i18n.language || "en";
    document.documentElement.lang = activeLanguage;
    document.body.lang = activeLanguage;
  }, [i18n, i18n.language, i18n.resolvedLanguage]);

  return (
    <div className="min-h-screen bg-cream flex flex-col selection:bg-gold-soft selection:text-ink overflow-x-hidden">
      <Navbar />
      <div className="flex-1">
        {children}
      </div>
      <Ticker />
      <Footer />
    </div>
  );
}
