import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Lock, Send, Server, Shield } from 'lucide-react';
import { RevealSection } from '../RevealSection';
import {
  DRM_SOLUTIONS_FEATURES,
  ORDER_PIPELINE_STEPS,
  SERVER_SOLUTIONS_FEATURES,
  buildTelegramLink,
} from '../../data/siteData';

export const EnterpriseSolutionsSection: React.FC = () => {
  return (
    <>
      {/* Full Server & DRM Engineering Divisions */}
      <RevealSection id="enterprise-solutions" className="page-section">
        <div className="container-shell">
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <span className="eyebrow-label">✦ ENTERPRISE INFRASTRUCTURE</span>
            <h2 className="section-heading" style={{ fontSize: 'clamp(28px, 4vw, 44px)', marginTop: '8px' }}>
              Server Engineering &amp; DRM Security
            </h2>
            <p className="section-subtitle" style={{ margin: '10px auto 0' }}>
              Scalable streaming architecture, load-balanced clusters, and hardened APK/DNS
              security tailored for operators and high-volume resellers.
            </p>
          </div>

          <div className="grid-2" style={{ gap: '20px', marginBottom: '20px' }}>
            {SERVER_SOLUTIONS_FEATURES.map((item) => (
              <div key={item.title} className="bento-card" style={{ padding: '26px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div className="icon-box-brand" style={{ width: '38px', height: '38px' }}>
                    <Server size={18} />
                  </div>
                  <span className="pill-badge-brand">{item.tag}</span>
                </div>
                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: 1.6 }}>
                  {item.description}
                </p>
                <div style={{ display: 'grid', gap: '8px', marginBottom: '18px' }}>
                  {item.bullets.map((b) => (
                    <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px' }}>
                      <CheckCircle size={14} className="text-brand" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={buildTelegramLink(`Hi, I want more details about ${item.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                  style={{ width: '100%', justifyContent: 'space-between' }}
                >
                  <span>Ask on Telegram</span>
                  <Send size={15} className="text-brand" />
                </a>
              </div>
            ))}
          </div>

          <div className="grid-2" style={{ gap: '20px' }}>
            {DRM_SOLUTIONS_FEATURES.map((item) => (
              <div key={item.title} className="bento-card" style={{ padding: '26px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                  <div className="icon-box-brand" style={{ width: '38px', height: '38px' }}>
                    {item.tag === 'STREAM SECURITY' ? <Shield size={18} /> : <Lock size={18} />}
                  </div>
                  <span className="pill-badge-emerald">{item.tag}</span>
                </div>
                <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>{item.title}</h3>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '14px', lineHeight: 1.6 }}>
                  {item.description}
                </p>
                <div style={{ display: 'grid', gap: '8px', marginBottom: '18px' }}>
                  {item.bullets.map((b) => (
                    <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13.5px' }}>
                      <CheckCircle size={14} style={{ color: 'var(--emerald)' }} />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={buildTelegramLink(`Hi, I want more details about ${item.title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass"
                  style={{ width: '100%', justifyContent: 'space-between' }}
                >
                  <span>Ask on Telegram</span>
                  <Send size={15} className="text-brand" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </RevealSection>

      {/* 4-Step Order & Manual Payment Proof Pipeline */}
      <RevealSection id="order-pipeline" className="page-section">
        <div className="container-shell">
          <div className="bento-card" style={{ padding: '32px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '16px',
                marginBottom: '26px',
              }}
            >
              <div>
                <span className="eyebrow-label">✦ VERIFIED PROVISIONING WORKFLOW</span>
                <h2 className="section-heading" style={{ fontSize: 'clamp(24px, 3vw, 34px)', marginTop: '6px' }}>
                  Transparent 4-Step Order &amp; Payment Proof Pipeline
                </h2>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <Link to="/contact" className="btn-glass">
                  <Send size={15} className="text-brand" />
                  <span>Contact Us</span>
                </Link>
                <Link to="/reseller-apply" className="btn-brand-pill">
                  <span>Become a Reseller</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div className="grid-auto-220" style={{ gap: '16px' }}>
              {ORDER_PIPELINE_STEPS.map((s) => (
                <div
                  key={s.step}
                  style={{
                    background: 'rgba(10, 16, 31, 0.72)',
                    border: '1px solid rgba(56, 189, 248, 0.2)',
                    borderRadius: '14px',
                    padding: '18px',
                  }}
                >
                  <div
                    style={{
                      fontSize: '12px',
                      fontWeight: 800,
                      letterSpacing: '0.08em',
                      color: 'var(--accent-bright)',
                      marginBottom: '8px',
                    }}
                  >
                    STEP {s.step}
                  </div>
                  <div style={{ fontSize: '16px', fontWeight: 700, marginBottom: '6px' }}>
                    {s.title}
                  </div>
                  <div style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {s.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealSection>
    </>
  );
};
