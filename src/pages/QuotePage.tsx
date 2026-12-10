import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle, FileText, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { QUOTE_CATEGORIES } from '../data/siteData';

export const QuotePage: React.FC = () => {
  const { user, apiRequest } = useAuth();
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || QUOTE_CATEGORIES[0];

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [category, setCategory] = useState(
    QUOTE_CATEGORIES.includes(initialCat) ? initialCat : QUOTE_CATEGORIES[0]
  );
  const [budgetRange, setBudgetRange] = useState('$300 – $750');
  const [timeline, setTimeline] = useState('Within 48 Hours');
  const [projectDetails, setProjectDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdQuoteId, setCreatedQuoteId] = useState('');

  useEffect(() => {
    if (user) {
      if (!name) setName(user.name);
      if (!email) setEmail(user.email);
    }
  }, [user, name, email]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await apiRequest<{ quote: { id: string } }>('/api/quotes', {
        method: 'POST',
        body: JSON.stringify({
          name,
          email,
          category,
          budget_range: budgetRange,
          timeline,
          project_details: projectDetails,
        }),
      });
      setCreatedQuoteId(res.quote.id);
      setProjectDetails('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit quote request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container-shell" style={{ maxWidth: '760px' }}>
        <div className="bento-card" style={{ padding: '32px' }}>
          <span className="eyebrow-label">✦ STRUCTURED TECHNICAL QUOTE</span>
          <h1 className="section-heading" style={{ fontSize: 'clamp(26px, 4vw, 38px)', marginTop: '8px' }}>
            Request a Custom Quote
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px', marginBottom: '24px' }}>
            Submit requirements for Full IPTV Servers, Dedicated Restream Clusters, DRM Security,
            App Rebranding, or Wholesale Reseller volume. Our engineering desk responds with a
            tracked proposal inside your Portal.
          </p>

          {createdQuoteId && (
            <div
              style={{
                padding: '16px 18px',
                borderRadius: '12px',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                color: '#a7f3d0',
                marginBottom: '20px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700 }}>
                <CheckCircle size={18} />
                <span>Quote Reference {createdQuoteId} Created</span>
              </div>
              <p style={{ fontSize: '13px', marginTop: '6px', color: '#d1fae5' }}>
                Our team received your request and will reply directly.{' '}
                {user ? (
                  <Link to="/portal" style={{ color: '#38bdf8', textDecoration: 'underline' }}>
                    View quote status in your Portal
                  </Link>
                ) : (
                  <Link to="/register" style={{ color: '#38bdf8', textDecoration: 'underline' }}>
                    Create an account with {email} to track your quote live
                  </Link>
                )}
              </p>
            </div>
          )}

          {error && (
            <div
              style={{
                padding: '12px 14px',
                borderRadius: '10px',
                background: 'rgba(239, 68, 68, 0.14)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                color: '#fca5a5',
                fontSize: '13px',
                marginBottom: '16px',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '14px' }}>
            <div className="grid-2" style={{ gap: '12px' }}>
              <div>
                <label className="portal-label">Full Name *</label>
                <input
                  type="text"
                  required
                  className="portal-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="portal-label">Email Address *</label>
                <input
                  type="email"
                  required
                  className="portal-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                />
              </div>
            </div>

            <div>
              <label className="portal-label">Solution / Service Category *</label>
              <select
                className="portal-input"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                {QUOTE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid-2" style={{ gap: '12px' }}>
              <div>
                <label className="portal-label">Estimated Budget</label>
                <select
                  className="portal-input"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                >
                  <option value="$150 – $300">$150 – $300</option>
                  <option value="$300 – $750">$300 – $750</option>
                  <option value="$750 – $1,500">$750 – $1,500</option>
                  <option value="$1,500+ Enterprise">$1,500+ Enterprise</option>
                </select>
              </div>
              <div>
                <label className="portal-label">Target Timeline</label>
                <select
                  className="portal-input"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                >
                  <option value="Immediate / Today">Immediate / Today</option>
                  <option value="Within 48 Hours">Within 48 Hours</option>
                  <option value="This Week">This Week</option>
                  <option value="Planning / Exploratory">Planning / Exploratory</option>
                </select>
              </div>
            </div>

            <div>
              <label className="portal-label">Technical Requirements &amp; Project Details *</label>
              <textarea
                rows={4}
                required
                className="portal-input"
                value={projectDetails}
                onChange={(e) => setProjectDetails(e.target.value)}
                placeholder="Describe connection count, target regions, panel type, rebrand app count, or security requirements..."
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '6px' }}>
              <button type="submit" disabled={submitting} className="btn-brand-pill">
                <FileText size={15} />
                <span>{submitting ? 'Submitting Quote...' : 'Submit Technical Quote'}</span>
              </button>
              <a
                href="https://t.me/Phamouxetv"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass"
              >
                <Send size={15} className="text-brand" />
                <span>Or Discuss on @Phamouxetv</span>
              </a>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
