import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ALL_PANEL_ITEMS } from '../data/siteData';

export const ResellerApplyPage: React.FC = () => {
  const { user, apiRequest } = useAuth();

  const [experience, setExperience] = useState('Active IPTV Seller');
  const [monthlyVolume, setMonthlyVolume] = useState('50 – 150 lines / month');
  const [preferredPanels, setPreferredPanels] = useState('Strong 8K, MegaOTT, B1G');
  const [notes, setNotes] = useState('');
  const [existingApp, setExistingApp] = useState<{ status: string; id: string; admin_note?: string } | null>(null);
  const [resellerStatus, setResellerStatus] = useState<string>('none');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (user) {
      apiRequest<{ reseller_status: string; application: { status: string; id: string; admin_note?: string } | null }>(
        '/api/resellers'
      )
        .then((res) => {
          setResellerStatus(res.reseller_status);
          setExistingApp(res.application);
        })
        .catch(() => {});
    }
  }, [user, apiRequest]);

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSubmitting(true);
    try {
      const res = await apiRequest<{ application: { status: string; id: string } }>('/api/resellers', {
        method: 'POST',
        body: JSON.stringify({
          action: 'apply',
          experience,
          monthly_volume: monthlyVolume,
          preferred_panels: preferredPanels,
          notes,
        }),
      });
      setExistingApp(res.application);
      setResellerStatus('pending');
      setSuccess(`Reseller application ${res.application.id} submitted! Admin review is underway.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit reseller application');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container-shell" style={{ maxWidth: '820px' }}>
        <div className="bento-card" style={{ padding: '32px' }}>
          <span className="eyebrow-label">✦ PARTNER RESELLER PROGRAMME</span>
          <h1 className="section-heading" style={{ fontSize: 'clamp(26px, 4vw, 38px)', marginTop: '8px' }}>
            Become an Official Reseller Partner
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginTop: '8px', marginBottom: '22px' }}>
            Unlock wholesale credit pricing ($300 for 120 Credits, $550 for 250 Credits, $1,100
            for 500 Credits), dedicated Reseller Dashboard tracking, and fast provisioning across{' '}
            {ALL_PANEL_ITEMS.length} panels.
          </p>

          {!user ? (
            <div
              style={{
                padding: '22px',
                borderRadius: '14px',
                background: 'rgba(14, 165, 233, 0.1)',
                border: '1px solid rgba(56, 189, 248, 0.3)',
              }}
            >
              <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>Sign In or Create a Reseller Account</h3>
              <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                Create your account with your email, WhatsApp, and Telegram first so your Reseller
                Dashboard and approved credit pricing stay linked to your profile.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                <Link to="/register" className="btn-brand-pill">
                  Register Account
                </Link>
                <Link to="/login" className="btn-glass">
                  Sign In
                </Link>
              </div>
            </div>
          ) : resellerStatus === 'approved' ? (
            <div
              style={{
                padding: '22px',
                borderRadius: '14px',
                background: 'rgba(16, 185, 129, 0.14)',
                border: '1px solid rgba(16, 185, 129, 0.35)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '17px', color: '#a7f3d0' }}>
                <CheckCircle size={18} />
                <span>Your Reseller Account is Approved!</span>
              </div>
              <p style={{ fontSize: '13.5px', color: '#d1fae5', marginTop: '8px', marginBottom: '16px' }}>
                Open your Reseller Hub to manage your customer list, track activations, and order
                wholesale credit bundles.
              </p>
              <Link to="/reseller" className="btn-brand-pill">
                <Users size={15} />
                <span>Open Reseller Hub</span>
              </Link>
            </div>
          ) : (
            <>
              {existingApp && (
                <div
                  style={{
                    padding: '14px 16px',
                    borderRadius: '12px',
                    background: 'rgba(56, 189, 248, 0.12)',
                    border: '1px solid rgba(56, 189, 248, 0.3)',
                    marginBottom: '18px',
                    fontSize: '13.5px',
                  }}
                >
                  <strong>Application Status ({existingApp.id}):</strong>{' '}
                  <span style={{ textTransform: 'uppercase', fontWeight: 700 }}>{existingApp.status}</span>
                  {existingApp.admin_note ? ` — ${existingApp.admin_note}` : ''}
                </div>
              )}

              {success && (
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '10px',
                    background: 'rgba(16, 185, 129, 0.14)',
                    border: '1px solid rgba(16, 185, 129, 0.35)',
                    color: '#a7f3d0',
                    fontSize: '13px',
                    marginBottom: '16px',
                  }}
                >
                  {success}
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

              <form onSubmit={handleApply} style={{ display: 'grid', gap: '14px' }}>
                <div className="grid-2" style={{ gap: '12px' }}>
                  <div>
                    <label className="portal-label">Selling Experience *</label>
                    <select
                      className="portal-input"
                      value={experience}
                      onChange={(e) => setExperience(e.target.value)}
                    >
                      <option value="New Reseller Starting Out">New Reseller Starting Out</option>
                      <option value="Active IPTV Seller">Active IPTV Seller</option>
                      <option value="High-Volume Distributor / Brand Owner">
                        High-Volume Distributor / Brand Owner
                      </option>
                    </select>
                  </div>
                  <div>
                    <label className="portal-label">Estimated Monthly Volume *</label>
                    <select
                      className="portal-input"
                      value={monthlyVolume}
                      onChange={(e) => setMonthlyVolume(e.target.value)}
                    >
                      <option value="10 – 50 lines / month">10 – 50 lines / month</option>
                      <option value="50 – 150 lines / month">50 – 150 lines / month</option>
                      <option value="150 – 500+ lines / month">150 – 500+ lines / month</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="portal-label">Preferred Panels</label>
                  <input
                    type="text"
                    className="portal-input"
                    value={preferredPanels}
                    onChange={(e) => setPreferredPanels(e.target.value)}
                    placeholder="e.g. Strong 8K, MegaOTT, B1G, Trex, Dino"
                  />
                </div>

                <div>
                  <label className="portal-label">Additional Notes</label>
                  <textarea
                    rows={3}
                    className="portal-input"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us your main regions or whether you also want an App Rebrand ($150)..."
                  />
                </div>

                <button type="submit" disabled={submitting} className="btn-brand-pill">
                  {submitting ? 'Submitting Application...' : 'Submit Reseller Application'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
