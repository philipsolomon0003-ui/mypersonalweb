import React, { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Send } from 'lucide-react';
import { TELEGRAM_URL, WHATSAPP_URL } from '../data/siteData';
import { useTranslation } from '../context/TranslationContext';

export const FloatingTelegram: React.FC = () => {
  const [showTop, setShowTop] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop Floating WhatsApp, Telegram & Scroll-to-Top */}
      <div
        className="floating-desktop-actions"
        style={{
          position: 'fixed',
          right: '22px',
          bottom: '22px',
          zIndex: 900,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '10px',
        }}
      >
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              background: 'rgba(11, 17, 30, 0.88)',
              backdropFilter: 'blur(16px)',
              border: '1px solid rgba(148, 163, 184, 0.24)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.35)',
            }}
          >
            <ArrowUp size={17} />
          </button>
        )}

        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Famous Media Technologies on WhatsApp"
          title="WhatsApp Direct"
          style={{
            width: '50px',
            height: '50px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #059669 0%, #10B981 100%)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 24px rgba(16, 185, 129, 0.42)',
            border: '2px solid rgba(224, 242, 254, 0.3)',
            transition: 'transform 0.25s ease',
          }}
        >
          <MessageCircle size={21} />
        </a>

        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Famous Media Technologies on Telegram"
          title="Telegram @Phamouxetv"
          style={{
            width: '54px',
            height: '54px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #2563EB 0%, #0EA5E9 100%)',
            color: '#FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 28px rgba(14, 165, 233, 0.5)',
            border: '2px solid rgba(224, 242, 254, 0.35)',
            transition: 'transform 0.25s ease',
          }}
        >
          <Send size={22} />
        </a>
      </div>

      {/* Mobile Sticky Bottom Bar — WhatsApp, Telegram & Get Started */}
      <div
        className="mobile-sticky-bar"
        style={{
          position: 'fixed',
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 950,
          background: 'rgba(9, 14, 26, 0.94)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(148, 163, 184, 0.16)',
          padding: '10px 12px',
          display: 'none',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glass"
          style={{ flex: 1, padding: '10px 10px', fontSize: '13px' }}
        >
          <MessageCircle size={15} className="text-brand" />
          <span>WhatsApp</span>
        </a>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glass"
          style={{ flex: 1, padding: '10px 10px', fontSize: '13px' }}
        >
          <Send size={15} className="text-brand" />
          <span>Telegram</span>
        </a>
        <a
          href="#subscription"
          className="btn-brand-pill"
          style={{ flex: 1.15, padding: '10px 12px', fontSize: '13px' }}
        >
          {t('Get Started')}
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .floating-desktop-actions {
            display: none !important;
          }
          .mobile-sticky-bar {
            display: flex !important;
          }
        }
      `}</style>
    </>
  );
};
