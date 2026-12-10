import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle, Search } from 'lucide-react';
import { LEARNING_GUIDES, LearningGuide } from '../data/siteData';

const CATEGORIES: Array<'All Guides' | LearningGuide['category']> = [
  'All Guides',
  'Logo & Splash Prep',
  'Android TV Setup',
  'Smart TV Setup',
  'App Configuration',
  'Technical Guides',
];

export const LearningCentrePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Guides');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LEARNING_GUIDES.filter((g) => {
      if (selectedCategory !== 'All Guides' && g.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <section className="page-section">
      <div className="container-shell">
        <div style={{ textAlign: 'center', marginBottom: '34px' }}>
          <span className="eyebrow-label">✦ KNOWLEDGE BASE &amp; SETUP GUIDES</span>
          <h1 className="section-heading" style={{ fontSize: 'clamp(28px, 4vw, 44px)', marginTop: '8px' }}>
            Famous Media Learning Centre
          </h1>
          <p className="section-subtitle" style={{ margin: '10px auto 0' }}>
            Step-by-step preparation docs for logo rebranding, Smart TV &amp; Firestick provisioning,
            multi-DNS routing, and our payment proof workflow.
          </p>
        </div>

        {/* Filters */}
        <div
          className="bento-card"
          style={{
            padding: '18px',
            marginBottom: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={selectedCategory === cat ? 'btn-brand-pill' : 'btn-glass'}
                style={{ padding: '7px 14px', fontSize: '12.5px' }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ position: 'relative', minWidth: '240px', flex: '0 1 280px' }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="text"
              className="portal-input"
              style={{ paddingLeft: '36px' }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides..."
            />
          </div>
        </div>

        {/* Guides Grid */}
        <div className="grid-2" style={{ gap: '20px' }}>
          {filtered.map((guide) => (
            <div key={guide.id} className="bento-card" style={{ padding: '26px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '10px',
                  marginBottom: '12px',
                }}
              >
                <span className="pill-badge-brand">{guide.category}</span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  <BookOpen size={13} style={{ display: 'inline', marginRight: '4px' }} />
                  {guide.readTime}
                </span>
              </div>
              <h2 style={{ fontSize: '20px', marginBottom: '8px' }}>{guide.title}</h2>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px', lineHeight: 1.6 }}>
                {guide.summary}
              </p>
              <div style={{ display: 'grid', gap: '9px' }}>
                {guide.steps.map((step, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '13.5px' }}>
                    <CheckCircle size={15} className="text-brand" style={{ flexShrink: 0, marginTop: '2px' }} />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="bento-card" style={{ padding: '32px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No guides match your filter.{' '}
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All Guides');
                setQuery('');
              }}
              style={{ color: 'var(--accent-bright)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
            >
              Reset filters
            </button>
          </div>
        )}

        <div className="bento-card" style={{ padding: '24px', marginTop: '26px', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '14px' }}>
          <div>
            <h3 style={{ fontSize: '18px' }}>Need Direct Technical Assistance?</h3>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              Open a Support Ticket inside your Portal or request a tailored architecture quote.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/portal" className="btn-glass">
              Client Portal
            </Link>
            <Link to="/request-quote" className="btn-brand-pill">
              Request Quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
