import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Globe, Menu, MessageCircle, Send, X } from 'lucide-react';
import { NAV_ITEMS, TELEGRAM_URL, WHATSAPP_URL } from '../data/siteData';
import { LANGUAGES } from '../data/translations';
import { useTranslation } from '../context/TranslationContext';

export const Header: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { language, setLanguage, t, isTranslating } = useTranslation();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    route: string
  ) => {
    setMobileOpen(false);
    if (location.pathname === '/' && href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else if (targetId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    if (route.startsWith('/#')) {
      e.preventDefault();
      navigate('/');
      const targetId = route.slice(2);
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    }
  };

  return (
    <header className="global-header">
      <div className="container-shell">
        <nav className="global-navbar" aria-label="Main navigation">
          {/* Circular Logo arranged cleanly on the left like Global */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              flexShrink: 0,
            }}
            aria-label="Famous Media Technologies Home"
          >
            <img
              src="/images/fmt-logo.jpg"
              alt="Famous Media Technologies Logo"
              className="logo-circle-nav"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div
            className="desktop-nav-links"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              flexWrap: 'wrap',
              flex: 1,
              minWidth: 0,
            }}
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                (item.route === '/' && location.pathname === '/' && item.href === '#top') ||
                (item.route !== '/' && !item.route.startsWith('/#') && location.pathname === item.route);
              const targetTo = item.route.startsWith('/#') ? '/' : item.route;
              return (
                <Link
                  key={item.label}
                  to={targetTo}
                  onClick={(e) => handleNavClick(e, item.href, item.route)}
                  className={`nav-link-item ${isActive ? 'active' : ''}`}
                >
                  {t(item.label)}
                </Link>
              );
            })}
          </div>

          {/* Right Controls: Language Selector, Telegram Icon, Get Started */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
            <label
              aria-label="Choose website language"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                background: 'rgba(226, 232, 240, 0.06)',
                border: isTranslating
                  ? '1px solid rgba(56, 189, 248, 0.65)'
                  : '1px solid rgba(148, 163, 184, 0.18)',
                borderRadius: '999px',
                padding: '6px 10px',
                fontSize: '12px',
                color: 'rgba(255, 255, 255, 0.9)',
              }}
            >
              <Globe size={14} className="text-brand" />
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                aria-label="Choose website language"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#FFFFFF',
                  fontSize: '12px',
                  fontWeight: 500,
                  outline: 'none',
                  cursor: 'pointer',
                  maxWidth: '96px',
                }}
              >
                {LANGUAGES.map((lang) => (
                  <option
                    key={lang.code}
                    value={lang.code}
                    style={{ background: '#0B111E', color: '#FFFFFF' }}
                  >
                    {lang.label}
                  </option>
                ))}
              </select>
            </label>

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-circle"
              aria-label="Contact Famous Media Technologies on Telegram"
              title="Telegram @Phamouxetv"
            >
              <Send size={15} />
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-circle"
              aria-label="Contact Famous Media Technologies on WhatsApp"
              title="WhatsApp"
            >
              <MessageCircle size={15} />
            </a>

            <Link
              to="/request-quote"
              className="btn-glass header-cta-desktop"
              style={{ padding: '7px 13px', fontSize: '12.5px' }}
            >
              {t('Get a Quote')}
            </Link>

            <Link
              to="/subscription"
              onClick={(e) => handleNavClick(e, '#subscription', '/subscription')}
              className="btn-brand-pill header-cta-desktop"
              style={{ padding: '8px 16px', fontSize: '13px' }}
            >
              {t('Get Started')}
            </Link>

            <button
              type="button"
              className="mobile-menu-trigger"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              style={{
                background: 'rgba(226, 232, 240, 0.06)',
                border: '1px solid rgba(148, 163, 184, 0.18)',
                borderRadius: '10px',
                width: '38px',
                height: '38px',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                cursor: 'pointer',
              }}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div
            style={{
              marginTop: '10px',
              background: 'var(--bg-nav-mobile)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              border: '1px solid var(--border-default)',
              borderRadius: '14px',
              padding: '18px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                paddingBottom: '10px',
                marginBottom: '6px',
                borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
              }}
            >
              <img
                src="/images/fmt-logo.jpg"
                alt="Famous Media Technologies"
                style={{ width: '36px', height: '36px', borderRadius: '50%', objectFit: 'cover' }}
              />
              <div>
                <div style={{ fontSize: '13px', fontWeight: 700 }}>FAMOUS MEDIA TECHNOLOGIES</div>
                <div style={{ fontSize: '11px', color: 'var(--accent-bright)' }}>
                  Telegram: @Phamouxetv
                </div>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '8px',
              }}
            >
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.label}
                  to={item.route.startsWith('/#') ? '/' : item.route}
                  onClick={(e) => handleNavClick(e, item.href, item.route)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    background: 'rgba(226, 232, 240, 0.04)',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                    fontSize: '13px',
                    fontWeight: 500,
                  }}
                >
                  <span>{t(item.label)}</span>
                  <span style={{ fontSize: '11px', color: 'var(--accent-bright)' }}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </Link>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '10px' }}>
              <Link
                to="/request-quote"
                onClick={() => setMobileOpen(false)}
                className="btn-glass"
                style={{ flex: '1 1 130px', padding: '9px 12px', fontSize: '12.5px' }}
              >
                {t('Get a Quote')}
              </Link>
              <Link
                to="/learning-centre"
                onClick={() => setMobileOpen(false)}
                className="btn-glass"
                style={{ flex: '1 1 130px', padding: '9px 12px', fontSize: '12.5px' }}
              >
                {t('Learning Centre')}
              </Link>
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '8px' }}>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
                style={{ flex: 1 }}
              >
                <MessageCircle size={15} className="text-brand" /> WhatsApp
              </a>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-pill"
                style={{ flex: 1 }}
              >
                <Send size={15} /> Telegram
              </a>
            </div>
          </div>
        )}
      </div>

      <style>{`
        .mobile-menu-trigger {
          display: none;
        }
        @media (max-width: 1180px) {
          .desktop-nav-links,
          .header-cta-desktop {
            display: none !important;
          }
          .mobile-menu-trigger {
            display: inline-flex !important;
          }
        }
      `}</style>
    </header>
  );
};
