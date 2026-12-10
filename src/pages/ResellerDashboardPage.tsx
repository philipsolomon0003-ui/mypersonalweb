import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { ALL_PANEL_ITEMS, RESELLER_TIERS } from '../data/siteData';

interface ResellerCustomer {
  id: string;
  client_name: string;
  whatsapp: string;
  telegram: string;
  plan_label: string;
  expiry_date: string;
  status: string;
  notes: string;
  created_at: string;
}

export const ResellerDashboardPage: React.FC = () => {
  const { user, loading, apiRequest } = useAuth();
  const navigate = useNavigate();

  const [resellerStatus, setResellerStatus] = useState<string>('none');
  const [customers, setCustomers] = useState<ResellerCustomer[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [contact, setContact] = useState('');
  const [panelName, setPanelName] = useState(ALL_PANEL_ITEMS[0]?.name || 'Strong 8K');
  const [planDuration, setPlanDuration] = useState('12 Months');
  const [creditsUsed, setCreditsUsed] = useState(1);
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login', { replace: true });
    }
  }, [loading, user, navigate]);

  const loadData = useCallback(async () => {
    if (!user) return;
    const res = await apiRequest<{
      reseller_status: string;
      customers: ResellerCustomer[];
    }>('/api/resellers');
    setResellerStatus(res.reseller_status || 'none');
    setCustomers(res.customers || []);
  }, [user, apiRequest]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const handleAddCustomer = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSavedMsg('');
    setSaving(true);
    try {
      await apiRequest('/api/resellers', {
        method: 'POST',
        body: JSON.stringify({
          action: 'add_customer',
          customer_name: customerName,
          contact,
          panel_name: panelName,
          plan_duration: planDuration,
          credits_used: creditsUsed,
          notes,
        }),
      });
      setCustomerName('');
      setContact('');
      setNotes('');
      setSavedMsg('Reseller client record added.');
      await loadData();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save reseller client');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !user) {
    return (
      <section className="page-section">
        <div className="container-shell">
          <div className="bento-card" style={{ padding: '32px', textAlign: 'center' }}>
            Loading Reseller Hub...
          </div>
        </div>
      </section>
    );
  }

  const isApproved = user.role === 'admin' || resellerStatus === 'approved';

  return (
    <section className="page-section">
      <div className="container-shell">
        <div
          className="bento-card"
          style={{
            padding: '24px 28px',
            marginBottom: '20px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '14px',
          }}
        >
          <div>
            <span className="eyebrow-label">✦ RESELLER OPERATIONS HUB</span>
            <h1 style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginTop: '6px' }}>
              Wholesale Panel &amp; Customer Tracker
            </h1>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              Partner Status:{' '}
              <strong style={{ color: isApproved ? 'var(--emerald)' : 'var(--gold)' }}>
                {isApproved ? 'APPROVED PARTNER' : resellerStatus.toUpperCase()}
              </strong>
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/portal" className="btn-glass">
              Back to Client Portal
            </Link>
            <Link to="/reseller-panels" className="btn-brand-pill">
              Order Panel Credits
            </Link>
          </div>
        </div>

        {!isApproved ? (
          <div className="bento-card" style={{ padding: '28px', textAlign: 'center' }}>
            <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>Reseller Approval Required</h2>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '18px' }}>
              Apply to the Official Partner Programme to unlock customer tracking inside your
              Reseller Hub.
            </p>
            <Link to="/reseller-apply" className="btn-brand-pill">
              Apply to Become a Reseller
            </Link>
          </div>
        ) : (
          <div className="grid-2" style={{ gap: '20px', alignItems: 'start' }}>
            {/* Add Sub-Customer Form */}
            <div className="bento-card" style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '19px', marginBottom: '14px' }}>
                <Users size={17} className="text-brand" style={{ display: 'inline', marginRight: '8px' }} />
                Log New End-User / Line Activation
              </h2>

              {savedMsg && (
                <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(16,185,129,0.14)', color: '#a7f3d0', fontSize: '13px', marginBottom: '12px' }}>
                  {savedMsg}
                </div>
              )}
              {error && (
                <div style={{ padding: '10px 12px', borderRadius: '8px', background: 'rgba(239,68,68,0.14)', color: '#fca5a5', fontSize: '13px', marginBottom: '12px' }}>
                  {error}
                </div>
              )}

              <form onSubmit={handleAddCustomer} style={{ display: 'grid', gap: '12px' }}>
                <div>
                  <label className="portal-label">Customer Name / Username *</label>
                  <input
                    type="text"
                    required
                    className="portal-input"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Client name or panel username"
                  />
                </div>
                <div>
                  <label className="portal-label">WhatsApp / Telegram / Email</label>
                  <input
                    type="text"
                    className="portal-input"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="+1... or @client"
                  />
                </div>
                <div className="grid-2" style={{ gap: '10px' }}>
                  <div>
                    <label className="portal-label">Panel</label>
                    <select
                      className="portal-input"
                      value={panelName}
                      onChange={(e) => setPanelName(e.target.value)}
                    >
                      {ALL_PANEL_ITEMS.map((p) => (
                        <option key={p.name} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="portal-label">Duration</label>
                    <select
                      className="portal-input"
                      value={planDuration}
                      onChange={(e) => setPlanDuration(e.target.value)}
                    >
                      <option value="1 Month">1 Month</option>
                      <option value="3 Months">3 Months</option>
                      <option value="6 Months">6 Months</option>
                      <option value="12 Months">12 Months</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="portal-label">Credits Used</label>
                  <input
                    type="number"
                    min={1}
                    max={500}
                    className="portal-input"
                    value={creditsUsed}
                    onChange={(e) => setCreditsUsed(Number(e.target.value))}
                  />
                </div>
                <div>
                  <label className="portal-label">Notes / MAC Address</label>
                  <input
                    type="text"
                    className="portal-input"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Optional device or renewal note"
                  />
                </div>
                <button type="submit" disabled={saving} className="btn-brand-pill">
                  <span>{saving ? 'Saving...' : 'Add Customer Record'}</span>
                </button>
              </form>
            </div>

            {/* Wholesale Credit Tiers + Customer List */}
            <div style={{ display: 'grid', gap: '20px' }}>
              <div className="bento-card" style={{ padding: '22px' }}>
                <h3 style={{ fontSize: '17px', marginBottom: '12px' }}>Wholesale Credit Bundles</h3>
                <div style={{ display: 'grid', gap: '10px' }}>
                  {RESELLER_TIERS.map((tier) => (
                    <div
                      key={tier.credits}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '10px 14px',
                        borderRadius: '10px',
                        background: 'rgba(10, 16, 31, 0.7)',
                        border: '1px solid rgba(56, 189, 248, 0.18)',
                      }}
                    >
                      <span>
                        <strong>{tier.credits} Credits</strong> — {tier.badge}
                      </span>
                      <span style={{ fontWeight: 800, color: 'var(--accent-bright)' }}>
                        ${tier.priceUsd}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bento-card" style={{ padding: '22px' }}>
                <h3 style={{ fontSize: '17px', marginBottom: '12px' }}>
                  My Reseller Clients ({customers.length})
                </h3>
                {customers.length === 0 ? (
                  <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
                    No end-users logged yet. Use the form on the left to track activations.
                  </p>
                ) : (
                  <div style={{ display: 'grid', gap: '10px' }}>
                    {customers.map((c) => (
                      <div
                        key={c.id}
                        style={{
                          padding: '12px 14px',
                          borderRadius: '10px',
                          background: 'rgba(10, 16, 31, 0.7)',
                          border: '1px solid rgba(56, 189, 248, 0.18)',
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                          <strong>{c.client_name}</strong>
                          <span className="pill-badge-emerald">
                            <CheckCircle size={11} style={{ display: 'inline', marginRight: '4px' }} />
                            {c.plan_label || c.status}
                          </span>
                        </div>
                        <div style={{ fontSize: '12.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                          {c.whatsapp || c.telegram || 'No contact note'}
                          {c.notes ? ` • ${c.notes}` : ''}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
