import React from 'react';
import { ArrowRight, MessageCircle, Send, Sparkles, Tv } from 'lucide-react';
import {
  MARQUEE_PILLS,
  QUICK_SERVICES,
  TELEGRAM_URL,
  WHATSAPP_URL,
  buildTelegramLink,
} from '../../data/siteData';
import { useTranslation } from '../../context/TranslationContext';
import { RevealSection } from '../RevealSection';

export const HeroAndServices: React.FC = () => {
  const { t } = useTranslation();
  const repeatedPills = [...MARQUEE_PILLS, ...MARQUEE_PILLS, ...MARQUEE_PILLS];

  return (
    <>
      {/* Continuous Marquee Ticker */}
      <div className="container-shell" style={{ marginBottom: '22px' }}>
        <div
          className="bento-card"
          style={{
            padding: '12px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <span
            className="eyebrow-label"
            style={{ flexShrink: 0, paddingLeft: '6px', fontSize: '10.5px' }}
          >
            <Sparkles size={13} className="text-gold" /> {t('LIVE STATUS')}
          </span>
          <div className="marquee-wrapper">
            <div className="scrolling-text">
              {repeatedPills.map((pill, idx) => (
                <span key={idx} className="marquee-pill">
                  <span style={{ color: 'var(--accent-bright)' }}>✦</span> {t(pill)}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section (#top) */}
      <RevealSection id="top" className="is-revealed">
        <div className="container-shell">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(320px, 100%), 1fr))',
              gap: '24px',
              alignItems: 'stretch',
            }}
          >
            {/* Left Main Hero Copy */}
            <div
              className="bento-card"
              style={{
                padding: '34px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '24px',
                background:
                  'linear-gradient(145deg, rgba(14, 165, 233, 0.14) 0%, rgba(11, 17, 30, 0.8) 58%)',
              }}
            >
              <div>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '6px 14px',
                    borderRadius: '999px',
                    background: 'rgba(14, 165, 233, 0.14)',
                    border: '1px solid rgba(56, 189, 248, 0.35)',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--accent-tint)',
                    marginBottom: '20px',
                  }}
                >
                  <span style={{ color: 'var(--gold)' }}>✦</span>
                  <span>{t('Subscriptions • Reseller Panels • Restream • App Rebranding')}</span>
                </div>

                <h1
                  className="font-display"
                  style={{
                    fontSize: 'clamp(32px, 4.3vw, 52px)',
                    fontWeight: 700,
                    lineHeight: 1.12,
                    marginBottom: '18px',
                  }}
                >
                  {t('Your Entertainment Setup, ')}
                  <span className="text-brand">{t('Made Simple.')}</span>
                </h1>

                <p
                  style={{
                    fontSize: '15.5px',
                    color: 'var(--text-secondary)',
                    lineHeight: 1.7,
                    maxWidth: '580px',
                  }}
                >
                  {t(
                    'Subscriptions, reseller panels, restream infrastructure, and app rebranding for users, resellers, and businesses. Choose the service you need, confirm the details on Telegram, and get started with a straightforward process.'
                  )}
                </p>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                <a
                  href={buildTelegramLink('Hi, I want to get started.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-pill"
                >
                  <Send size={15} />
                  <span>{t('Get Started')}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <MessageCircle size={15} className="text-brand" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={buildTelegramLink('Hi, can I get a free 24h test line?')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <Sparkles size={15} className="text-gold" />
                  <span>{t('Free 24h Test')}</span>
                </a>
                <a href="#channels" className="btn-glass">
                  <Tv size={15} className="text-brand" />
                  <span>{t('Check Channels')}</span>
                </a>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <span>{t('Talk to Us on Telegram')}</span>
                  <ArrowRight size={15} />
                </a>
              </div>
            </div>

            {/* Right Hero Visual: Original Hero Multi-Device Photo + Circular Brand Logo + Price Callouts */}
            <div
              className="bento-card"
              style={{
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '18px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img
                    src="/images/fmt-logo.jpg"
                    alt="Famous Media Technologies"
                    className="logo-circle-nav"
                    style={{ width: '58px', height: '58px' }}
                  />
                  <div>
                    <span
                      className="name-badge-pill"
                      style={{ padding: '5px 14px', fontSize: '12.5px' }}
                    >
                      Famous Media Technologies
                    </span>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {t('Global Coverage • 99.9% Uptime • Direct Telegram')}
                    </div>
                  </div>
                </div>
                <span style={{ color: 'var(--gold)', fontSize: '16px' }}>✦</span>
              </div>

              {/* Original Multi-device Hero Image from famousiptvsolution.lovable.app */}
              <div className="media-image-frame" style={{ height: '225px' }}>
                <img
                  src="/images/famous/hero-devices.jpg"
                  alt="Smart TV, tablet, and smartphone streaming setup"
                />
              </div>

              {/* Floating Price Callouts */}
              <div
                style={{
                  width: '100%',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '10px',
                }}
              >
                <div
                  className="dashboard-preview-box animate-float-gentle"
                  style={{ padding: '12px', textAlign: 'left' }}
                >
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {t('Reseller Panel')}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF' }}>
                    120 Credits · <span className="text-brand">$300</span>
                  </div>
                </div>
                <div
                  className="dashboard-preview-box animate-float-gentle"
                  style={{ padding: '12px', textAlign: 'left', animationDelay: '1.2s' }}
                >
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {t('Restream Service')}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF' }}>
                    50+ Conn · <span className="text-brand">$150/mo</span>
                  </div>
                </div>
                <div className="dashboard-preview-box" style={{ padding: '12px', textAlign: 'left' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {t('Subscriptions')}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF' }}>
                    1–12 Months · <span className="text-brand">{t('From $10')}</span>
                  </div>
                </div>
                <div className="dashboard-preview-box" style={{ padding: '12px', textAlign: 'left' }}>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                    {t('App Rebrand')}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF' }}>
                    {t('Your Logo')} · <span className="text-brand">$150</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Quick Service Strip (#services) */}
      <RevealSection id="services" className="is-revealed">
        <div className="container-shell">
          <div className="grid-auto-260">
            {QUICK_SERVICES.map((service) => (
              <a
                key={service.title}
                href={service.href}
                className="bento-card"
                style={{
                  padding: '22px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span className="eyebrow-label">{t(service.badge)}</span>
                  <span style={{ color: 'var(--gold)' }}>✦</span>
                </div>
                <div style={{ fontSize: '19px', fontWeight: 700 }}>{t(service.title)}</div>
                <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--accent-bright)' }}>
                  {t(service.price)}
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {t(service.detail)}
                </p>
              </a>
            ))}
          </div>
        </div>
      </RevealSection>
    </>
  );
};
