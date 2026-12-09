import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  MessageCircle,
  Send,
  Sparkles,
} from 'lucide-react';
import {
  DEMO_SHOWCASE,
  FAQ_ITEMS,
  PAYMENT_METHODS,
  PAYMENT_STEPS,
  REQUIREMENTS_LIST,
  TELEGRAM_HANDLE,
  TELEGRAM_SHOWCASE_URL,
  TELEGRAM_URL,
  TESTIMONIALS,
  WHATSAPP_URL,
  WHY_US_PILLARS,
  buildTelegramLink,
} from '../../data/siteData';
import { useTranslation } from '../../context/TranslationContext';
import { useAuth } from '../../context/AuthContext';
import { RevealSection } from '../RevealSection';

export const TrustAndContactSections: React.FC = () => {
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsappContact, setWhatsappContact] = useState('');
  const [telegramContact, setTelegramContact] = useState('');
  const [service, setService] = useState('Subscription');
  const [message, setMessage] = useState('');
  const [enquiryStatus, setEnquiryStatus] = useState('');
  const [submittingEnquiry, setSubmittingEnquiry] = useState(false);
  const { t } = useTranslation();
  const { apiRequest } = useAuth();

  const currentTestimonial = TESTIMONIALS[testimonialIdx];

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittingEnquiry(true);
    setEnquiryStatus('');
    try {
      const res = await apiRequest<{ order: { id: string } }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          customer_name: name,
          customer_email: email,
          customer_whatsapp: whatsappContact,
          customer_telegram: telegramContact,
          service_type: service,
          message,
        }),
      });
      setEnquiryStatus(`Enquiry ${res.order.id} saved! We will contact you shortly.`);
      setMessage('');
    } catch {
      const composed = [
        name ? `Hi, I'm ${name}.` : 'Hi,',
        `Service: ${service}`,
        email ? `Email: ${email}` : '',
        message ? message : '',
      ]
        .filter(Boolean)
        .join(' | ');
      window.open(buildTelegramLink(composed), '_blank', 'noopener,noreferrer');
    } finally {
      setSubmittingEnquiry(false);
    }
  };

  return (
    <>
      {/* 13. Requirements (#requirements) */}
      <RevealSection id="requirements">
        <div className="container-shell">
          <div className="section-header-block">
            <span className="eyebrow-label">✦ {t('GETTING STARTED')}</span>
            <h2>{t('What I need to start')}</h2>
            <p>
              {t('Prepare the details below for your chosen service so we can confirm everything quickly on Telegram.')}
            </p>
          </div>

          <div className="grid-auto-260">
            {REQUIREMENTS_LIST.map((req) => (
              <div key={req.service} className="bento-card" style={{ padding: '22px' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '12px',
                  }}
                >
                  <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--accent-bright)' }}>
                    {t(req.service)}
                  </div>
                  <span style={{ color: 'var(--gold)' }}>✦</span>
                </div>
                <ul className="plan-features-list">
                  {req.items.map((item) => (
                    <li key={item}>{t(item)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '14px' }}>
            {t('IP & Authorisation Notice: For app rebranding, clients must provide logos, names, and source materials they own or are authorised to use.')}
          </p>
        </div>
      </RevealSection>

      {/* 14. Why Us & Business Identity (#why) with Brand Trust Image + Circular Logo */}
      <RevealSection id="why">
        <div className="container-shell">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
              gap: '20px',
            }}
          >
            {/* 5 Pillars */}
            <div className="bento-card" style={{ padding: '26px' }}>
              <span className="eyebrow-label">✦ {t('WHY FAMOUS MEDIA TECHNOLOGIES')}</span>
              <h2 style={{ fontSize: '26px', fontWeight: 700, margin: '8px 0 18px' }}>
                {t('Straightforward Process')}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {WHY_US_PILLARS.map((pillar) => (
                  <div
                    key={pillar.num}
                    style={{
                      display: 'flex',
                      gap: '14px',
                      alignItems: 'flex-start',
                      padding: '12px',
                      borderRadius: '12px',
                      background: 'rgba(226, 232, 240, 0.03)',
                      border: '1px solid rgba(148, 163, 184, 0.1)',
                    }}
                  >
                    <span style={{ fontWeight: 800, color: 'var(--accent-bright)', fontSize: '16px' }}>
                      {pillar.num}
                    </span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '14.5px' }}>{t(pillar.title)}</div>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        {t(pillar.desc)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Business Identity Card with Circular Logo & Brand Trust Image */}
            <div
              className="bento-card"
              style={{
                padding: '28px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                gap: '16px',
              }}
            >
              <img
                src="/images/fmt-logo.jpg"
                alt="Famous Media Technologies"
                className="logo-circle-hero"
                style={{ width: '136px', height: '136px' }}
              />
              <span className="name-badge-pill">Famous Media Technologies</span>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', maxWidth: '420px' }}>
                {t(
                  'Focused on Subscriptions ($10–$70), Reseller Panels (120 Credits · $300), Restream Services ($150–$1000/mo), and App Rebranding ($150) — with pre-order confirmation and direct Telegram support.'
                )}
              </p>

              <div className="media-image-frame" style={{ width: '100%', height: '135px' }}>
                <img src="/images/famous/brand-trust.jpg" alt="Famous Media Technologies Trust" />
              </div>

              <div
                style={{
                  width: '100%',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  gap: '10px',
                }}
              >
                <div
                  style={{
                    background: 'var(--bg-stat)',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                    borderRadius: '10px',
                    padding: '12px 8px',
                  }}
                >
                  <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--accent-bright)' }}>
                    99.9%
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t('UPTIME')}</div>
                </div>
                <div
                  style={{
                    background: 'var(--bg-stat)',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                    borderRadius: '10px',
                    padding: '12px 8px',
                  }}
                >
                  <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--accent-bright)' }}>
                    14+
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{t('PANELS')}</div>
                </div>
                <div
                  style={{
                    background: 'var(--bg-stat)',
                    border: '1px solid rgba(148, 163, 184, 0.12)',
                    borderRadius: '10px',
                    padding: '12px 8px',
                  }}
                >
                  <div style={{ fontSize: '20px', fontWeight: 800, color: 'var(--accent-bright)' }}>
                    24/7
                  </div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>TELEGRAM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 15. Demo Showcase (#work) — All 6 Original Demo Images */}
      <RevealSection id="work">
        <div className="container-shell">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              gap: '16px',
              marginBottom: '24px',
            }}
          >
            <div className="section-header-block" style={{ marginBottom: 0 }}>
              <span className="eyebrow-label">✦ {t('SHOWCASE')}</span>
              <h2>{t('Demo projects')}</h2>
              <p>{t('Illustrative layout & branding demonstrations (not client work).')}</p>
            </div>
            <a
              href={TELEGRAM_SHOWCASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand-pill"
            >
              <span>{t('Preview work on Telegram')}</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="grid-auto-280">
            {DEMO_SHOWCASE.map((item) => (
              <div key={item.num} className="bento-card" style={{ padding: '18px' }}>
                <div className="media-image-frame" style={{ height: '170px', marginBottom: '14px' }}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        'linear-gradient(to top, rgba(6, 9, 19, 0.85) 0%, rgba(6, 9, 19, 0.12) 60%)',
                      padding: '12px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: 700,
                          padding: '3px 9px',
                          borderRadius: '999px',
                          background: 'rgba(6, 9, 19, 0.78)',
                          border: '1px solid rgba(56, 189, 248, 0.45)',
                          color: 'var(--accent-tint)',
                        }}
                      >
                        DEMO {item.num}
                      </span>
                      <Sparkles size={15} className="text-gold" />
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: 700 }}>{t(item.label)}</div>
                  </div>
                </div>
                <div style={{ fontWeight: 700, fontSize: '16px' }}>{t(item.title)}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {t(item.tag)} • {t('Representative visual')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 16. Testimonials (#testimonials) with Original Customer Portraits */}
      <RevealSection id="testimonials">
        <div className="container-shell">
          <div className="bento-card" style={{ padding: '28px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '14px',
                marginBottom: '20px',
              }}
            >
              <div className="section-header-block" style={{ marginBottom: 0 }}>
                <span className="eyebrow-label">✦ {t('TESTIMONIALS')}</span>
                <h2>{t('Customer experiences')}</h2>
                <p>
                  {t('Representative feedback examples across Subscriptions, Reseller Panels, and App Rebranding.')}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                  }
                  aria-label="Previous testimonial"
                  className="social-icon-circle"
                  style={{ cursor: 'pointer' }}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => setTestimonialIdx((prev) => (prev + 1) % TESTIMONIALS.length)}
                  aria-label="Next testimonial"
                  className="social-icon-circle"
                  style={{ cursor: 'pointer' }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div className="dashboard-preview-box" style={{ padding: '26px', borderRadius: '14px' }}>
              <div
                style={{
                  position: 'relative',
                  zIndex: 1,
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: '20px',
                }}
              >
                <img
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  style={{
                    width: '78px',
                    height: '78px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '2px solid rgba(56, 189, 248, 0.55)',
                    boxShadow: '0 0 20px rgba(14, 165, 233, 0.35)',
                    flexShrink: 0,
                  }}
                />
                <div style={{ flex: '1 1 260px' }}>
                  <div
                    style={{
                      display: 'inline-block',
                      fontSize: '11px',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '999px',
                      background: 'rgba(14, 165, 233, 0.22)',
                      color: 'var(--accent-tint)',
                      marginBottom: '10px',
                    }}
                  >
                    {t(currentTestimonial.service)} • {t(currentTestimonial.location)}
                  </div>
                  <p style={{ fontSize: '16.5px', fontWeight: 500, lineHeight: 1.65, marginBottom: '10px' }}>
                    “{t(currentTestimonial.quote)}”
                  </p>
                  <div style={{ fontWeight: 700, color: 'var(--accent-bright)' }}>
                    {currentTestimonial.name}
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  aria-label={`View testimonial from ${item.name}`}
                  onClick={() => setTestimonialIdx(idx)}
                  style={{
                    width: idx === testimonialIdx ? '24px' : '8px',
                    height: '8px',
                    borderRadius: '999px',
                    border: 'none',
                    background:
                      idx === testimonialIdx
                        ? 'var(--accent-bright)'
                        : 'rgba(148, 163, 184, 0.25)',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </RevealSection>

      {/* 17. FAQ (#faq) */}
      <RevealSection id="faq">
        <div className="container-shell">
          <div className="section-header-block">
            <span className="eyebrow-label">✦ {t('FAQ')}</span>
            <h2>{t('Questions, answered')}</h2>
            <p>{t('Everything you need to know before ordering.')}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {FAQ_ITEMS.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div key={item.question} className="bento-card" style={{ overflow: 'hidden' }}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    style={{
                      width: '100%',
                      background: 'transparent',
                      border: 'none',
                      padding: '18px 22px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '14px',
                      color: '#FFFFFF',
                      fontSize: '15px',
                      fontWeight: 600,
                      textAlign: 'left',
                      cursor: 'pointer',
                    }}
                  >
                    <span>{t(item.question)}</span>
                    <ChevronDown
                      size={18}
                      className="text-brand"
                      style={{
                        flexShrink: 0,
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.25s ease',
                      }}
                    />
                  </button>
                  {isOpen && (
                    <div
                      style={{
                        padding: '0 22px 18px',
                        fontSize: '13.5px',
                        color: 'var(--text-secondary)',
                        lineHeight: 1.7,
                      }}
                    >
                      {t(item.answer)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </RevealSection>

      {/* 18. Community (#community) — Telegram Only */}
      <RevealSection id="community">
        <div className="container-shell">
          <div className="section-header-block">
            <span className="eyebrow-label">✦ {t('COMMUNITY & DIRECT CHANNELS')}</span>
            <h2>{t('Connect with Famous Media Technologies')}</h2>
            <p>{t('Reach us directly on Telegram or preview work in our official showcase channel.')}</p>
          </div>

          {/* 18. Community (#community) — WhatsApp, Telegram & Showcase */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px',
            }}
          >
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="eyebrow-label">{t('WHATSAPP DIRECT')}</span>
                <MessageCircle size={18} className="text-brand" />
              </div>
              <div style={{ fontSize: '22px', fontWeight: 700 }}>WhatsApp Chat</div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                {t(
                  'Chat directly on WhatsApp for quick quotes, device checks, reseller panels, and support.'
                )}
              </p>
            </a>

            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="eyebrow-label">{t('TELEGRAM DIRECT')}</span>
                <Send size={18} className="text-brand" />
              </div>
              <div style={{ fontSize: '22px', fontWeight: 700 }}>{TELEGRAM_HANDLE}</div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                {t(
                  'Message directly for Subscriptions, Reseller Panels, Restream Services, App Rebranding, and device compatibility checks.'
                )}
              </p>
            </a>

            <a
              href={TELEGRAM_SHOWCASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bento-card"
              style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="eyebrow-label">{t('WORK PREVIEW CHANNEL')}</span>
                <ArrowUpRight size={18} className="text-gold" />
              </div>
              <div style={{ fontSize: '22px', fontWeight: 700 }}>FMT Showcase</div>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                {t('Preview branding demos, app layouts, and reseller dashboard examples on Telegram.')}
              </p>
            </a>
          </div>
        </div>
      </RevealSection>

      {/* 19. Contact (#contact) — Telegram Only */}
      <RevealSection id="contact">
        <div className="container-shell">
          <div className="bento-card" style={{ padding: '28px' }}>
            <div className="section-header-block">
              <span className="eyebrow-label">✦ {t('CONTACT')}</span>
              <h2>{t('Send an enquiry')}</h2>
              <p>
                {t('Your message opens directly in Telegram')} ({TELEGRAM_HANDLE}), {t('ready to send to us.')}
              </p>
            </div>

            <form
              onSubmit={handleEnquirySubmit}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '16px',
              }}
            >
              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '12.5px',
                    marginBottom: '6px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {t('Name')}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t('Your name')}
                  style={{
                    width: '100%',
                    background: 'rgba(226, 232, 240, 0.05)',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    borderRadius: '10px',
                    padding: '11px 14px',
                    color: '#FFFFFF',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '12.5px',
                    marginBottom: '6px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {t('Email')}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  style={{
                    width: '100%',
                    background: 'rgba(226, 232, 240, 0.05)',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    borderRadius: '10px',
                    padding: '11px 14px',
                    color: '#FFFFFF',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '12.5px',
                    marginBottom: '6px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {t('WhatsApp Number')}
                </label>
                <input
                  type="text"
                  value={whatsappContact}
                  onChange={(e) => setWhatsappContact(e.target.value)}
                  placeholder="+1 555 123 4567"
                  style={{
                    width: '100%',
                    background: 'rgba(226, 232, 240, 0.05)',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    borderRadius: '10px',
                    padding: '11px 14px',
                    color: '#FFFFFF',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '12.5px',
                    marginBottom: '6px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {t('Telegram Username')}
                </label>
                <input
                  type="text"
                  value={telegramContact}
                  onChange={(e) => setTelegramContact(e.target.value)}
                  placeholder="@yourusername"
                  style={{
                    width: '100%',
                    background: 'rgba(226, 232, 240, 0.05)',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    borderRadius: '10px',
                    padding: '11px 14px',
                    color: '#FFFFFF',
                    outline: 'none',
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontSize: '12.5px',
                    marginBottom: '6px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {t('Service')}
                </label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  style={{
                    width: '100%',
                    background: '#0B111E',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    borderRadius: '10px',
                    padding: '11px 14px',
                    color: '#FFFFFF',
                    outline: 'none',
                  }}
                >
                  <option value="Subscription">{t('Subscription')}</option>
                  <option value="Free 24h Test Line">{t('Free 24h Test Line')}</option>
                  <option value="Reseller Panel">{t('Reseller Panel')}</option>
                  <option value="Restream Service">{t('Restream Service')}</option>
                  <option value="App Rebrand">{t('App Rebrand')}</option>
                  <option value="Custom TV App Development">{t('Custom TV App Development')}</option>
                  <option value="App Rebranding Academy">{t('App Rebranding Academy')}</option>
                  <option value="General Enquiry">{t('General Enquiry')}</option>
                </select>
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <label
                  style={{
                    display: 'block',
                    fontSize: '12.5px',
                    marginBottom: '6px',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {t('Message')}
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t(
                    'Tell us your preferred plan, panel, restream tier, device, or app rebrand details...'
                  )}
                  style={{
                    width: '100%',
                    background: 'rgba(226, 232, 240, 0.05)',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    borderRadius: '10px',
                    padding: '11px 14px',
                    color: '#FFFFFF',
                    outline: 'none',
                    resize: 'vertical',
                  }}
                />
              </div>

              <div
                style={{
                  gridColumn: '1 / -1',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '12px',
                  alignItems: 'center',
                }}
              >
                <button type="submit" disabled={submittingEnquiry} className="btn-brand-pill">
                  <Send size={15} />
                  <span>{submittingEnquiry ? t('Sending...') : t('Submit Enquiry')}</span>
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <MessageCircle size={15} className="text-brand" />
                  <span>{t('Chat on WhatsApp')}</span>
                </a>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  {t('Direct Telegram')} {TELEGRAM_HANDLE}
                </a>
              </div>
              {enquiryStatus && (
                <div
                  style={{
                    gridColumn: '1 / -1',
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.15)',
                    border: '1px solid rgba(16, 185, 129, 0.4)',
                    color: '#6EE7B7',
                    fontSize: '13.5px',
                  }}
                >
                  {enquiryStatus}
                </div>
              )}
            </form>
          </div>
        </div>
      </RevealSection>

      {/* 20. Payments (#payments) */}
      <RevealSection id="payments">
        <div className="container-shell">
          <div className="section-header-block">
            <span className="eyebrow-label">✦ {t('PAYMENTS')}</span>
            <h2>{t('Flexible Payment Options')}</h2>
            <p>{t('Confirm availability and pricing on Telegram before sending any payment.')}</p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))',
              gap: '14px',
              marginBottom: '22px',
            }}
          >
            {PAYMENT_METHODS.map((pm) => (
              <div key={pm.name} className="server-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <CreditCard size={16} className="text-brand" />
                  <span style={{ fontWeight: 700, fontSize: '15px' }}>{t(pm.name)}</span>
                </div>
                <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)' }}>
                  {t(pm.detail)}
                </div>
              </div>
            ))}
          </div>

          <div className="bento-card" style={{ padding: '24px' }}>
            <div className="eyebrow-label" style={{ marginBottom: '14px' }}>
              {t('BEFORE YOU PAY')}
            </div>
            <div className="grid-auto-220">
              {PAYMENT_STEPS.map((step) => (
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
                      marginBottom: '4px',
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
        </div>
      </RevealSection>

      {/* 21. Bottom CTA Banner with Original Final CTA Background */}
      <RevealSection id="cta-banner">
        <div className="container-shell">
          <div
            className="bento-card dashboard-preview-box"
            style={{
              padding: '44px 28px',
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              backgroundImage:
                'linear-gradient(rgba(6, 9, 19, 0.78), rgba(6, 9, 19, 0.86)), url(/images/famous/final-cta-bg.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div style={{ position: 'relative', zIndex: 1 }}>
              <span className="eyebrow-label">✦ FAMOUS MEDIA TECHNOLOGIES</span>
              <h2 style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', fontWeight: 700, margin: '8px 0' }}>
                {t('Ready to get started?')}
              </h2>
              <p style={{ fontSize: '15px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
                {t('Subscription. Reseller Panel. Restream Service. App Rebrand.')}
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '12px' }}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand-pill"
                >
                  <MessageCircle size={15} />
                  <span>{t('Chat on WhatsApp')}</span>
                </a>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                >
                  <Send size={15} className="text-brand" />
                  <span>
                    {t('Chat on Telegram')} ({TELEGRAM_HANDLE})
                  </span>
                </a>
                <a href="#subscription" className="btn-glass">
                  <span>{t('Get Started')}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
};
