import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle, Send } from 'lucide-react';
import { NAV_ITEMS, TELEGRAM_HANDLE, TELEGRAM_SHOWCASE_URL, TELEGRAM_URL, WHATSAPP_URL } from '../data/siteData';
import { useTranslation } from '../context/TranslationContext';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  const dedicatedPages = [
    { label: 'Channels', to: '/channels' },
    { label: 'Subscription', to: '/subscription' },
    { label: 'Reseller Panels', to: '/reseller-panels' },
    { label: 'Restream Services', to: '/restream' },
    { label: 'App Rebrand', to: '/app-rebrand' },
    { label: 'Server Solutions', to: '/server-solutions' },
    { label: 'DRM & Security', to: '/drm-solutions' },
    { label: 'Learning Centre', to: '/learning-centre' },
    { label: 'Request a Quote', to: '/request-quote' },
    { label: 'Become a Reseller', to: '/reseller-apply' },
    { label: 'FAQ', to: '/faq' },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <footer
      style={{
        borderTop: '1px solid rgba(148, 163, 184, 0.14)',
        background: 'rgba(6, 9, 19, 0.94)',
        backdropFilter: 'blur(20px)',
        padding: '54px 0 90px',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div className="container-shell">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '32px',
            marginBottom: '40px',
          }}
        >
          {/* Brand Summary */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
              <img
                src="/images/fmt-logo.jpg"
                alt="Famous Media Technologies"
                className="logo-circle-nav"
              />
              <div>
                <div className="font-display" style={{ fontSize: '15px', fontWeight: 700 }}>
                  FAMOUS MEDIA TECHNOLOGIES
                </div>
                <div style={{ fontSize: '12px', color: 'var(--accent-bright)' }}>
                  {t('Subscriptions • Panels • Restream • App Rebrand')}
                </div>
              </div>
            </div>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>
              {t(
                'Personal subscriptions, reseller panels, dedicated restream infrastructure, and app rebranding with transparent pricing and direct Telegram communication.'
              )}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--accent-bright)',
                marginBottom: '14px',
              }}
            >
              {t('Quick Links')}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '8px' }}>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  style={{
                    fontSize: '13px',
                    color: 'var(--text-secondary)',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {t(item.label)}
                </a>
              ))}
            </div>
          </div>

          {/* Dedicated Pages */}
          <div>
            <div
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--accent-bright)',
                marginBottom: '14px',
              }}
            >
              {t('Pages')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {dedicatedPages.map((page) => (
                <Link
                  key={page.to}
                  to={page.to}
                  style={{ fontSize: '13px', color: 'var(--text-secondary)' }}
                >
                  {t(page.label)}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact — WhatsApp & Telegram */}
          <div>
            <div
              style={{
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--accent-bright)',
                marginBottom: '14px',
              }}
            >
              {t('Contact')}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
                style={{ justifyContent: 'flex-start', padding: '10px 14px' }}
              >
                <MessageCircle size={15} className="text-brand" />
                <span>WhatsApp Direct</span>
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
                style={{ justifyContent: 'flex-start', padding: '10px 14px' }}
              >
                <Send size={15} className="text-brand" />
                <span>{TELEGRAM_HANDLE}</span>
              </a>
              <a
                href={TELEGRAM_SHOWCASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>{t('Preview our work on Telegram')}</span>
                <ArrowUpRight size={14} className="text-brand" />
              </a>
            </div>
          </div>
        </div>

        {/* Disclaimers & Copyright */}
        <div
          style={{
            borderTop: '1px solid rgba(148, 163, 184, 0.12)',
            paddingTop: '22px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            {t(
              'Disclaimer: Channel line-ups, reseller panel availability, and restream capacity may vary by region and current service status — always confirm your requirements on Telegram before ordering. App rebranding applies only to supported applications using client-owned, authorised brand materials and does not imply affiliation with third-party trademarks or device manufacturers.'
            )}
          </p>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '12px',
              fontSize: '12.5px',
              color: 'var(--text-secondary)',
            }}
          >
            <span>© 2026 Famous Media Technologies. {t('All rights reserved.')}</span>
            <span>
              {t('Direct Support')}: Telegram {TELEGRAM_HANDLE}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
