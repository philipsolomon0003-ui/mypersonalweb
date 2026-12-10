import React from 'react';
import { CheckCircle, Lock, Send, Server, Shield } from 'lucide-react';
import { RevealSection } from '../RevealSection';
import {
  DRM_SOLUTIONS_FEATURES,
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
    </>
  );
};
