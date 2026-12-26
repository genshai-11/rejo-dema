import { type FormEvent, useState } from 'react';
import { useTranslation } from 'react-i18next';
import FadeIn from '../components/FadeIn';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactPage() {
  const { t } = useTranslation();
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [clinic, setClinic] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const clearErrorOnEdit = () => {
    if (formStatus === 'error') {
      setFormStatus('idle');
      setErrorMessage(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (formStatus === 'submitting') {
      return;
    }

    const trimmedClinic = clinic.trim();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedClinic || !trimmedName || !trimmedEmail || !trimmedMessage || !EMAIL_REGEX.test(trimmedEmail)) {
      setFormStatus('error');
      setErrorMessage(t('contact.validationError'));
      return;
    }

    setFormStatus('submitting');
    setErrorMessage(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clinic, name, email, message }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setFormStatus('error');
        setErrorMessage(
          data && typeof data.error === 'string' && data.error
            ? data.error
            : t('contact.errorBody'),
        );
        return;
      }

      setFormStatus('success');
      setErrorMessage(null);
      setClinic('');
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setFormStatus('error');
      setErrorMessage(t('contact.errorBody'));
    }
  };

  return (
    <div className="pt-[110px] md:pt-[96px] pb-[96px] px-6 md:px-[52px] bg-white min-h-screen">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[80px] items-start mt-[40px]">
          <FadeIn className="md:pr-[80px] md:border-r border-ink/5">
            <div className="font-mono text-[9.5px] uppercase tracking-[3px] text-gold flex items-center gap-[10px] mb-[12px]">
              <div className="w-[14px] h-[1px] bg-gold"></div>
              {t('contact.eyebrow')}
            </div>
            <h2 className="font-serif text-[clamp(30px,4.5vw,52px)] leading-[1.0] tracking-[-0.3px] text-ink">
              {t('contact.title1')}<br />
              <em className="text-gold italic font-serif">{t('contact.title2')}</em>
            </h2>
            <p className="text-[14.5px] text-ink/70 leading-[1.9] mt-[12px] mb-[40px]">
              {t('contact.description')}
            </p>

            <div className="mt-[16px] font-mono text-[9px] tracking-[1px] text-ink/40 pt-[14px] border-t border-ink/5">
              {t('contact.availabilityNote')}
            </div>
          </FadeIn>

          <FadeIn delay={0.2} className="md:pl-[80px]">
            <div className="bg-cream p-[40px] border border-ink/5 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gold-bright"></div>
              <div className="font-mono text-[10px] uppercase tracking-[3px] text-gold mb-[24px]">{t('contact.partnerships')}</div>
              <h3 className="font-serif text-[28px] text-ink mb-[8px] leading-tight">{t('contact.formTitle')}</h3>
              <p className="text-[13px] text-ink/60 mb-[32px] leading-relaxed">
                {t('contact.formDescription')}
              </p>

              {formStatus === 'success' ? (
                <div className="py-[40px] text-center border border-sage/30 bg-sage/5">
                  <div className="w-[48px] h-[48px] rounded-full bg-sage/10 text-sage flex items-center justify-center mx-auto mb-[16px]">OK</div>
                  <h4 className="font-serif text-[20px] text-ink mb-[8px]">{t('contact.successTitle')}</h4>
                  <p className="text-[13px] text-ink/60">{t('contact.successBody')}</p>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-[20px]">
                  <div>
                    <label htmlFor="contact-clinic" className="block font-mono text-[9px] uppercase tracking-[2px] text-ink/50 mb-[8px]">{t('contact.fields.clinic')}</label>
                    <input
                      id="contact-clinic"
                      name="clinic"
                      required
                      type="text"
                      value={clinic}
                      onChange={(e) => {
                        setClinic(e.target.value);
                        clearErrorOnEdit();
                      }}
                      className="w-full bg-white border border-ink/10 p-[12px] text-[14px] font-sans text-ink focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-[20px]">
                    <div>
                      <label htmlFor="contact-name" className="block font-mono text-[9px] uppercase tracking-[2px] text-ink/50 mb-[8px]">{t('contact.fields.name')}</label>
                      <input
                        id="contact-name"
                        name="name"
                        required
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          clearErrorOnEdit();
                        }}
                        className="w-full bg-white border border-ink/10 p-[12px] text-[14px] font-sans text-ink focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block font-mono text-[9px] uppercase tracking-[2px] text-ink/50 mb-[8px]">{t('contact.fields.email')}</label>
                      <input
                        id="contact-email"
                        name="email"
                        required
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          clearErrorOnEdit();
                        }}
                        className="w-full bg-white border border-ink/10 p-[12px] text-[14px] font-sans text-ink focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block font-mono text-[9px] uppercase tracking-[2px] text-ink/50 mb-[8px]">{t('contact.fields.message')}</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        clearErrorOnEdit();
                      }}
                      className="w-full bg-white border border-ink/10 p-[12px] text-[14px] font-sans text-ink resize-none focus:outline-none focus:border-gold transition-colors"
                    ></textarea>
                  </div>
                  {formStatus === 'error' && errorMessage && (
                    <div
                      role="alert"
                      className="border border-red-300 bg-red-50 px-[16px] py-[12px] text-red-900"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-[2px] font-semibold mb-[4px]">
                        {t('contact.errorTitle')}
                      </div>
                      <p className="text-[13px] leading-relaxed">{errorMessage}</p>
                    </div>
                  )}
                  <button
                    disabled={formStatus === 'submitting'}
                    type="submit"
                    className="mt-[10px] w-full bg-ink text-white font-mono text-[10px] uppercase tracking-[3px] py-[16px] hover:bg-gold-bright transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {formStatus === 'submitting' ? t('contact.submitting') : t('contact.submit')}
                  </button>
                </form>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
