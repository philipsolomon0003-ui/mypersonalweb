import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Globe,
  Layers,
  Lock,
  MessageCircle,
  Send,
  Server,
  ShieldCheck,
  Sparkles,
  Tv,
} from 'lucide-react';
import {
  ACADEMY_MODULES,
  ALL_PANEL_ITEMS,
  CUSTOM_TV_APPS,
  FEATURED_PANELS,
  REBRAND_INCLUDED,
  REBRAND_STEPS,
  RESELLER_HIGHLIGHTS,
  RESTREAM_PLANS,
  ROI_CREDIT_TIERS,
  SERVER_FEATURES,
  SUBSCRIPTION_PLANS,
  SUBSCRIPTION_STEPS,
  SUPPORTED_REBRAND_APPS,
  WHATSAPP_URL,
  buildTelegramLink,
} from '../../data/siteData';
import { useTranslation } from '../../context/TranslationContext';
import { useAuth } from '../../context/AuthContext';
import { RevealSection } from '../RevealSection';

export const PricingAndPanelsSections: React.FC = () => {
  const [showAllPanels, setShowAllPanels] = useState(false);
  const [selectedRoiIdx, setSelectedRoiIdx] = useState(0);
  const [resalePrice, setResalePrice] = useState(15);
  const visiblePanels = showAllPanels ? ALL_PANEL_ITEMS : ALL_PANEL_ITEMS.slice(0, 6);
  const activeRoi = ROI_CREDIT_TIERS[selectedRoiIdx] ?? ROI_CREDIT_TIERS[0];
  const estimatedRevenue = activeRoi.credits * resalePrice;
  const estimatedProfit = estimatedRevenue - activeRoi.cost;
  const { t } = useTranslation();
  const { catalog } = useAuth();

  const renderPanelStock = (panelName: string) => {
    const status = catalog.panel_availability[panelName] || 'in_stock';
    if (status === 'out_of_stock') return { label: 'Out of Stock', color: '#FCA5A5' };
    if (status === 'limited') return { label: 'Limited Stock', color: 'var(--gold)' };
    return { label: 'In Stock', color: 'var(--emerald)' };
  };

  const renderServerIcon = (icon: string) => {
    switch (icon) {
      case 'server':
        return <Server size={20} className="text-brand" />;
      case 'shield':
        return <ShieldCheck size={20} className="text-brand" />;
      case 'globe':
        return <Globe size={20} className="text-brand" />;
      default:
        return <Lock size={20} className="text-brand" />;
    }
  };

  return (
    <>
      {/* 10. Subscription Plans (#subscription) */}
      <RevealSection id="subscription">
        <div className="container-shell">
          <div className="section-header-block">
            <span className="eyebrow-label">✦ {t('SUBSCRIPTION PLANS')}</span>
            <h2>{t('Choose your plan')}</h2>
            <p>
              {t('Clear USD pricing with device verification, setup guidance, and direct Telegram support.')}
            </p>
          </div>

          <div className="grid-auto-260" style={{ marginBottom: '26px' }}>
            {SUBSCRIPTION_PLANS.map((plan) => (
              <div
                key={plan.duration}
                className={`pricing-card ${plan.badge ? 'featured-card' : ''}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--accent-bright)' }}>
                    {t(plan.duration)}
                  </div>
                  {plan.badge && (
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'rgba(14, 165, 233, 0.2)',
                        border: '1px solid rgba(56, 189, 248, 0.45)',
                        color: 'var(--accent-tint)',
                      }}
                    >
                      {t(plan.badge)}
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '34px', fontWeight: 800 }}>{plan.price}</div>

                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                  {t(plan.description)}
                </p>

                <ul className="plan-features-list">
                  {plan.features.map((feat) => (
                    <li key={feat}>{t(feat)}</li>
                  ))}
                </ul>

                <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                  <a
                    href={buildTelegramLink(plan.telegramMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pricing"
                    style={{ flex: 1.3 }}
                  >
                    <Send size={14} />
                    <span>{t('Order via Telegram')}</span>
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass"
                    style={{ padding: '12px 14px', fontSize: '13px' }}
                    aria-label="Order via WhatsApp"
                    title="WhatsApp"
                  >
                    <MessageCircle size={15} className="text-brand" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Free 24h Test Line Banner */}
          <div
            className="bento-card dashboard-preview-box"
            style={{
              padding: '20px 24px',
              marginBottom: '22px',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '14px',
            }}
          >
            <div style={{ position: 'relative', zIndex: 1 }}>
              <div className="eyebrow-label" style={{ marginBottom: '4px' }}>
                <Sparkles size={13} className="text-gold" /> {t('TRY BEFORE YOU COMMIT')}
              </div>
              <div style={{ fontSize: '18px', fontWeight: 700 }}>
                {t('Need a Free 24h Test Line First?')}
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                {t('Test stream quality and channel stability on your device before selecting a plan.')}
              </p>
            </div>
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <a
                href={buildTelegramLink('Hi, can I get a free 24h test line?')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand-pill"
              >
                <Send size={14} />
                <span>{t('Request 24h Test')}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
              >
                <MessageCircle size={14} className="text-brand" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* How subscription works (4 steps) */}
          <div className="bento-card" style={{ padding: '26px' }}>
            <div className="eyebrow-label" style={{ marginBottom: '16px' }}>
              {t('HOW SUBSCRIPTION WORKS')}
            </div>
            <div className="grid-auto-220">
              {SUBSCRIPTION_STEPS.map((step) => (
                <div
                  key={step.num}
                  style={{
                    background: 'rgba(226, 232, 240, 0.03)',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                    borderRadius: '12px',
                    padding: '16px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '20px',
                      fontWeight: 800,
                      color: 'var(--accent-bright)',
                      marginBottom: '6px',
                    }}
                  >
                    {step.num}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '6px' }}>
                    {t(step.title)}
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{t(step.desc)}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 11. Reseller Panels (#reseller-panels) — Real Panel Images, Zero Domain Strings */}
      <RevealSection id="reseller-panels">
        <div className="container-shell">
          <div className="section-header-block">
            <span className="eyebrow-label">✦ {t('FOR RESELLERS')}</span>
            <h2>{t('Manage Your Own Customer Base')}</h2>
            <p>
              {t('Launch or expand your customer base with credit-based reseller panels and direct guidance.')}
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '20px',
              marginBottom: '24px',
            }}
          >
            {/* $300 Package Card */}
            <div className="pricing-card featured-card" style={{ justifyContent: 'space-between' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                  <span className="eyebrow-label">{t('RESELLER PACKAGE')}</span>
                  <span style={{ color: 'var(--gold)' }}>✦</span>
                </div>
                <div style={{ fontSize: '22px', fontWeight: 700, color: 'var(--accent-bright)' }}>
                  {t('120 Credits — Reseller Panel')}
                </div>
                <div style={{ fontSize: '36px', fontWeight: 800, margin: '8px 0' }}>$300</div>
                <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                  {t('Includes 120 credits, access to an available panel, setup guidance, and direct support.')}
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
                  {RESELLER_HIGHLIGHTS.map((item) => (
                    <span key={item} className="skill-tag-pill">
                      <span style={{ color: 'var(--accent-bright)' }}>✦</span> {t(item)}
                    </span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                <a
                  href={buildTelegramLink('Hi, I want the $300 Reseller Panel (120 Credits).')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pricing"
                  style={{ flex: 1.4 }}
                >
                  <Send size={14} />
                  <span>{t('Ask About Reseller Panel')}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                  style={{ padding: '12px 16px' }}
                  aria-label="Ask on WhatsApp"
                  title="WhatsApp"
                >
                  <MessageCircle size={16} className="text-brand" />
                </a>
              </div>
            </div>

            {/* Original Reseller Panel Dashboard Image (no domain text) */}
            <div
              className="bento-card"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="eyebrow-label">{t('DASHBOARD PREVIEW')}</span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  {t('Credit & renewal management')}
                </span>
              </div>
              <div className="media-image-frame" style={{ flex: 1, minHeight: '220px' }}>
                <img
                  src="/images/famous/dashboard.jpg"
                  alt="Published Reseller Panel Dashboard Preview"
                />
              </div>
              <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                {t('Create lines, extend subscriptions, monitor active connections, and manage renewals from one clean panel.')}
              </p>
            </div>
          </div>

          {/* Featured Panel Catalogue with Real Panel Images (zero external domain labels) */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '14px',
              marginBottom: '22px',
            }}
          >
            {FEATURED_PANELS.map((panel) => (
              <div
                key={panel.name}
                className="bento-card"
                style={{
                  padding: '18px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <div>
                  <div
                    style={{
                      height: '88px',
                      borderRadius: '12px',
                      background: 'rgba(6, 9, 19, 0.78)',
                      border: '1px solid rgba(56, 189, 248, 0.22)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '10px',
                      marginBottom: '12px',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={panel.image}
                      alt={`${panel.name} panel`}
                      style={{
                        maxWidth: '100%',
                        maxHeight: '100%',
                        objectFit: 'contain',
                        borderRadius: '6px',
                      }}
                      loading="lazy"
                    />
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '6px',
                    }}
                  >
                    <span style={{ fontWeight: 700, fontSize: '17px' }}>{panel.name}</span>
                    <span style={{ fontSize: '11px', color: 'var(--accent-bright)' }}>
                      {t(panel.label)}
                    </span>
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                    {t(panel.summary)}
                  </p>
                </div>
                <a
                  href={buildTelegramLink(`Hi, is the ${panel.name} panel available?`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                  style={{ padding: '9px 12px', fontSize: '12.5px' }}
                >
                  <Send size={13} /> {t('Ask About Panel')}
                </a>
              </div>
            ))}
          </div>

          {/* Compare Panel Options Table with Real Panel Logos */}
          <div className="bento-card" style={{ padding: '24px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                marginBottom: '16px',
              }}
            >
              <div>
                <h3 style={{ fontSize: '19px', fontWeight: 700 }}>{t('Compare Panel Options')}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  {t('More available options — Ask us about other panels.')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllPanels((prev) => !prev)}
                className="btn-glass"
                style={{ padding: '8px 14px', fontSize: '13px' }}
              >
                {showAllPanels ? (
                  <>
                    <ChevronUp size={15} /> {t('Show fewer panels')}
                  </>
                ) : (
                  <>
                    <ChevronDown size={15} /> {t('Show all 14 panels')}
                  </>
                )}
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
                <thead>
                  <tr
                    style={{
                      borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
                      color: 'var(--accent-bright)',
                      textAlign: 'left',
                    }}
                  >
                    <th style={{ padding: '12px 10px' }}>{t('Panel')}</th>
                    <th style={{ padding: '12px 10px' }}>{t('Credit System')}</th>
                    <th style={{ padding: '12px 10px' }}>{t('Dashboard')}</th>
                    <th style={{ padding: '12px 10px' }}>{t('Customer Management')}</th>
                    <th style={{ padding: '12px 10px' }}>{t('Renewals')}</th>
                    <th style={{ padding: '12px 10px' }}>{t('Availability')}</th>
                  </tr>
                </thead>
                <tbody>
                  {visiblePanels.map((panel) => {
                    const stock = renderPanelStock(panel.name);
                    return (
                      <tr
                        key={panel.name}
                        style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}
                      >
                        <td style={{ padding: '12px 10px', fontWeight: 700 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img
                              src={panel.image}
                              alt={panel.name}
                              style={{
                                width: '34px',
                                height: '34px',
                                borderRadius: '8px',
                                objectFit: 'contain',
                                background: 'rgba(6, 9, 19, 0.85)',
                                border: '1px solid rgba(148, 163, 184, 0.18)',
                                padding: '3px',
                                flexShrink: 0,
                              }}
                              loading="lazy"
                            />
                            <span>{panel.name}</span>
                          </div>
                        </td>
                        <td style={{ padding: '12px 10px', color: 'var(--text-secondary)' }}>
                          {t('Varies by Panel')}
                        </td>
                        <td style={{ padding: '12px 10px', color: 'var(--text-secondary)' }}>
                          {t('Included')}
                        </td>
                        <td style={{ padding: '12px 10px', color: 'var(--text-secondary)' }}>
                          {t('Included')}
                        </td>
                        <td style={{ padding: '12px 10px', color: 'var(--text-secondary)' }}>
                          {t('Varies by Panel')}
                        </td>
                        <td style={{ padding: '12px 10px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: '12px', fontWeight: 700, color: stock.color }}>
                              {t(stock.label)}
                            </span>
                            <a
                              href={buildTelegramLink(`Hi, is the ${panel.name} panel available?`)}
                              target="_blank"
                              rel="noopener noreferrer"
                              style={{ color: 'var(--accent-bright)', fontWeight: 600 }}
                            >
                              {t('Ask Us')} →
                            </a>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Reseller Profit & ROI Calculator (from Vertex) */}
          <div className="bento-card" style={{ padding: '24px', marginTop: '22px' }}>
            <div className="section-header-block" style={{ marginBottom: '18px' }}>
              <span className="eyebrow-label">✦ {t('RESELLER PROFIT CALCULATOR')}</span>
              <h3 style={{ fontSize: '22px', fontWeight: 700, marginTop: '6px' }}>
                {t('Reseller Profit & ROI Calculator')}
              </h3>
              <p>{t('Estimate your potential revenue and profit selling monthly credits on our reseller panels.')}</p>
            </div>

            <div className="grid-split-2" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px', color: 'var(--text-secondary)' }}>
                    {t('Select Credit Bundle')}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {ROI_CREDIT_TIERS.map((tier, idx) => {
                      const active = idx === selectedRoiIdx;
                      return (
                        <button
                          key={tier.credits}
                          type="button"
                          onClick={() => setSelectedRoiIdx(idx)}
                          style={{
                            padding: '8px 12px',
                            borderRadius: '10px',
                            border: active
                              ? '1px solid var(--accent-bright)'
                              : '1px solid rgba(148, 163, 184, 0.16)',
                            background: active
                              ? 'linear-gradient(135deg, var(--accent-deep) 0%, var(--accent) 100%)'
                              : 'rgba(226, 232, 240, 0.05)',
                            color: '#FFFFFF',
                            fontSize: '12.5px',
                            fontWeight: 600,
                            cursor: 'pointer',
                          }}
                        >
                          {tier.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '8px' }}>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 600 }}>
                      {t('Your Resale Price Per 1-Month Line')}
                    </span>
                    <span style={{ color: 'var(--accent-bright)', fontWeight: 800 }}>
                      ${resalePrice}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={8}
                    max={30}
                    step={1}
                    value={resalePrice}
                    onChange={(e) => setResalePrice(Number(e.target.value))}
                    aria-label="Resale price per line"
                    style={{ width: '100%', accentColor: '#0EA5E9', cursor: 'pointer' }}
                  />
                </div>
              </div>

              <div
                className="dashboard-preview-box"
                style={{
                  padding: '20px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(130px, 100%), 1fr))',
                  gap: '12px',
                }}
              >
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{t('Panel Cost')}</div>
                  <div style={{ fontSize: '24px', fontWeight: 800 }}>${activeRoi.cost}</div>
                </div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{t('Est. Revenue')}</div>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--accent-bright)' }}>
                    ${estimatedRevenue.toLocaleString()}
                  </div>
                </div>
                <div style={{ position: 'relative', zIndex: 1 }}>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>{t('Net Profit')}</div>
                  <div style={{ fontSize: '24px', fontWeight: 800, color: 'var(--emerald)' }}>
                    +${estimatedProfit.toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Restream Services (#restream) added from Global */}
      <RevealSection id="restream">
        <div className="container-shell">
          <div className="section-header-block">
            <span className="eyebrow-label">✦ {t('RESTREAM INFRASTRUCTURE')}</span>
            <h2>{t('Restream Services')}</h2>
            <p>
              {t('High-performance restream infrastructure with anti-buffer tech, ready for any source.')}
            </p>
          </div>

          <div className="grid-auto-260" style={{ marginBottom: '26px' }}>
            {RESTREAM_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`pricing-card ${plan.featured ? 'featured-card' : ''}`}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--accent-bright)' }}>
                    {t(plan.name)}
                  </div>
                  {plan.featured && (
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: '999px',
                        background: 'rgba(14, 165, 233, 0.22)',
                        border: '1px solid rgba(56, 189, 248, 0.45)',
                        color: 'var(--accent-tint)',
                      }}
                    >
                      {t('Popular')}
                    </span>
                  )}
                </div>

                <div style={{ fontSize: '34px', fontWeight: 800 }}>
                  {plan.price}
                  <span style={{ fontSize: '14px', fontWeight: 500, color: 'var(--text-muted)' }}>
                    {plan.period}
                  </span>
                </div>

                <ul className="plan-features-list">
                  {plan.features.map((feature) => (
                    <li key={feature}>{t(feature)}</li>
                  ))}
                </ul>

                <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                  <a
                    href={buildTelegramLink(plan.telegramMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pricing"
                    style={{ flex: 1.3 }}
                  >
                    <Send size={14} />
                    <span>{t('Get Started')}</span>
                  </a>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass"
                    style={{ padding: '12px 14px' }}
                    aria-label="Ask on WhatsApp"
                    title="WhatsApp"
                  >
                    <MessageCircle size={15} className="text-brand" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Server Types & Features */}
          <div className="bento-card" style={{ padding: '26px' }}>
            <div className="section-header-block" style={{ marginBottom: '18px' }}>
              <span className="eyebrow-label">{t('SERVER TYPES & FEATURES')}</span>
              <h3 style={{ fontSize: '22px', fontWeight: 700, marginTop: '6px' }}>
                {t('High-performance infrastructure with enterprise-grade stability.')}
              </h3>
            </div>
            <div className="grid-auto-220">
              {SERVER_FEATURES.map((feat) => (
                <div key={feat.title} className="server-card">
                  <div style={{ marginBottom: '10px' }}>{renderServerIcon(feat.icon)}</div>
                  <div style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>
                    {t(feat.title)}
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    {t(feat.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 12. App Rebrand (#app-rebrand) — All 12 Supported Apps with Exact Icons + "and more" */}
      <RevealSection id="app-rebrand">
        <div className="container-shell">
          <div className="section-header-block">
            <span className="eyebrow-label">✦ {t('APP REBRANDING')}</span>
            <h2>{t('Put Your Own Brand on a Supported App.')}</h2>
            <p>
              {t('Rebrand an existing supported application with your own business identity — clean, straightforward, and priced at $150.')}
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
              gap: '20px',
              marginBottom: '22px',
            }}
          >
            {/* $150 Package */}
            <div className="pricing-card featured-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--accent-bright)' }}>
                  {t('App Rebrand (Rebrand Only)')}
                </span>
                <Layers size={18} className="text-gold" />
              </div>
              <div style={{ fontSize: '36px', fontWeight: 800 }}>$150</div>
              <ul className="plan-features-list">
                {REBRAND_INCLUDED.map((item) => (
                  <li key={item}>{t(item)}</li>
                ))}
              </ul>
              <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {t(
                  'Covers Android, Firestick, Android TV, Web, and iOS where supported. Excludes custom app development from scratch as well as Samsung Smart TV, LG Smart TV, and Roku development.'
                )}
              </p>
              <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
                <a
                  href={buildTelegramLink('Hi, I want the $150 App Rebrand.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-pricing"
                  style={{ flex: 1.4 }}
                >
                  <Send size={14} />
                  <span>{t('Ask About App Rebranding')}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                  style={{ padding: '12px 16px' }}
                  aria-label="Ask on WhatsApp"
                  title="WhatsApp"
                >
                  <MessageCircle size={16} className="text-brand" />
                </a>
              </div>
            </div>

            {/* Original App Rebrand Image + All 12 Supported Apps with Crisp Square Icons */}
            <div
              className="bento-card"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <div className="media-image-frame" style={{ height: '190px' }}>
                <img
                  src="/images/famous/rebrand.jpg"
                  alt="App Rebrand Before and After Identity"
                />
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <span className="eyebrow-label">{t('SUPPORTED APPS')}</span>
                  <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                    {t('And more available on request')}
                  </span>
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(175px, 1fr))',
                    gap: '10px',
                  }}
                >
                  {SUPPORTED_REBRAND_APPS.map((app) => (
                    <div
                      key={app.name}
                      className="server-card"
                      style={{
                        padding: '10px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                      }}
                    >
                      <img
                        src={app.image}
                        alt={app.name}
                        style={{
                          width: '44px',
                          height: '44px',
                          borderRadius: '10px',
                          objectFit: 'cover',
                          border: '1px solid rgba(56, 189, 248, 0.35)',
                          flexShrink: 0,
                          background: 'rgba(6, 9, 19, 0.85)',
                        }}
                        loading="lazy"
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: '13.5px' }}>{app.name}</div>
                        <div style={{ fontSize: '11px', color: 'var(--accent-bright)' }}>
                          {t(app.platforms)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    marginTop: '10px',
                    fontSize: '12.5px',
                    color: 'var(--accent-tint)',
                    fontWeight: 600,
                  }}
                >
                  ✦ {t('And more supported player apps — message @Phamouxetv on Telegram to confirm yours.')}
                </div>
                <p style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginTop: '6px' }}>
                  {t(
                    'Third-party app names are referenced strictly for compatibility identification; no trademark affiliation is claimed.'
                  )}
                </p>
              </div>
            </div>
          </div>

          {/* 5-step App Rebrand Process */}
          <div className="bento-card" style={{ padding: '24px' }}>
            <div className="eyebrow-label" style={{ marginBottom: '16px' }}>
              {t('HOW APP REBRANDING WORKS')}
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(195px, 1fr))',
                gap: '14px',
              }}
            >
              {REBRAND_STEPS.map((step) => (
                <div
                  key={step.num}
                  style={{
                    background: 'rgba(226, 232, 240, 0.03)',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                    borderRadius: '12px',
                    padding: '14px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '18px',
                      fontWeight: 800,
                      color: 'var(--accent-bright)',
                      marginBottom: '6px',
                    }}
                  >
                    {step.num}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '4px' }}>
                    {t(step.title)}
                  </div>
                  <p style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>{t(step.desc)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Custom Smart TV App Development (Roku, Samsung Tizen, LG webOS — Custom Quote) */}
          <div className="bento-card" style={{ padding: '26px', marginTop: '22px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: '16px',
                marginBottom: '20px',
              }}
            >
              <div className="section-header-block" style={{ marginBottom: 0 }}>
                <span className="eyebrow-label">✦ {t('CUSTOM SMART TV DEVELOPMENT')}</span>
                <h3 style={{ fontSize: '23px', fontWeight: 700, marginTop: '6px' }}>
                  {t('Roku, Samsung Tizen & LG webOS App Development')}
                </h3>
                <p>
                  {t('Need a custom native Smart TV app beyond the $150 rebrand-only package? Request a custom development quote.')}
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <a
                  href={buildTelegramLink('Hi, I want a custom Smart TV app quote.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-pill"
                >
                  <Tv size={15} />
                  <span>{t('Build Custom TV App')}</span>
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
              </div>
            </div>

            <div className="grid-auto-260">
              {CUSTOM_TV_APPS.map((tvApp) => (
                <div
                  key={tvApp.platform}
                  className="server-card"
                  style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
                >
                  <div style={{ fontSize: '11px', fontWeight: 700, color: 'var(--accent-bright)' }}>
                    {t(tvApp.tech)}
                  </div>
                  <div style={{ fontSize: '17px', fontWeight: 700 }}>{t(tvApp.platform)}</div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    {t(tvApp.description)}
                  </p>
                  <ul className="plan-features-list">
                    {tvApp.bullets.map((b) => (
                      <li key={b}>{t(b)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* App Rebranding Academy (Teaching / Masterclass from Vertex) */}
          <div id="academy" className="bento-card" style={{ padding: '26px', marginTop: '22px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: '16px',
                marginBottom: '20px',
              }}
            >
              <div className="section-header-block" style={{ marginBottom: 0 }}>
                <span className="eyebrow-label">✦ {t('TEACHING & MASTERCLASS')}</span>
                <h3 style={{ fontSize: '23px', fontWeight: 700, marginTop: '6px' }}>
                  {t('App Rebranding Academy (Learn How to Rebrand Apps)')}
                </h3>
                <p>
                  {t('Step-by-step training teaching APK decompiling, DNS hardcoding, custom UI design, and web admin panel hosting.')}
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <a
                  href={buildTelegramLink('Hi, I want to join the App Rebrand Academy.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-pill"
                >
                  <Send size={14} />
                  <span>{t('Enroll in Academy')}</span>
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <MessageCircle size={14} className="text-brand" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="grid-auto-260">
              {ACADEMY_MODULES.map((mod) => (
                <div key={mod.num} className="server-card">
                  <div
                    style={{
                      fontSize: '18px',
                      fontWeight: 800,
                      color: 'var(--accent-bright)',
                      marginBottom: '6px',
                    }}
                  >
                    {t('MODULE')} {mod.num}
                  </div>
                  <div style={{ fontSize: '15px', fontWeight: 700, marginBottom: '6px' }}>
                    {t(mod.title)}
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                    {t(mod.description)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
};
