import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, LogOut, Package, Send, Upload, User } from 'lucide-react';
import { AccountRole, formatRoleLabel, useAuth } from '../context/AuthContext';
import { SUPPORTED_DEVICES, SUPPORTED_REBRAND_APPS } from '../data/siteData';

export interface OrderRecord {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_role: string;
  customer_whatsapp: string;
  customer_telegram: string;
  service_type: string;
  plan_name: string;
  amount_label: string;
  device: string;
  country: string;
  message: string;
  rebrand_brand_name?: string;
  rebrand_colours?: string;
  rebrand_app?: string;
  rebrand_platform?: string;
  rebrand_logo_name?: string;
  rebrand_logo_data?: string;
  status: string;
  admin_notes?: string;
  created_at: string;
}

const PLAN_OPTIONS: Record<string, Array<{ plan: string; amount: string }>> = {
  Subscription: [
    { plan: '1 Month Plan', amount: '$10' },
    { plan: '3 Months Plan', amount: '$25' },
    { plan: '6 Months Plan', amount: '$40' },
    { plan: '12 Months Plan', amount: '$70' },
  ],
  'Free 24h Test Line': [{ plan: '24-Hour Trial Line', amount: 'Free Test' }],
  'Reseller Panel': [
    { plan: '120 Credits Reseller Panel', amount: '$300' },
    { plan: '250 Credits Reseller Panel', amount: '$550' },
    { plan: '500 Credits Reseller Panel', amount: '$1,100' },
  ],
  'Restream Service': [
    { plan: '50 Connections', amount: '$150/mo' },
    { plan: '100 Connections', amount: '$250/mo' },
    { plan: '200 Connections', amount: '$400/mo' },
    { plan: 'Unlimited Connections', amount: '$1000/mo' },
  ],
  'App Rebrand': [{ plan: 'App Rebrand (Rebrand Only)', amount: '$150' }],
  'Custom TV App Development': [
    { plan: 'Roku / Samsung Tizen / LG webOS Custom App', amount: 'Custom Quote' },
  ],
  'App Rebranding Academy': [{ plan: '4-Module Rebrand Masterclass', amount: 'Ask on Telegram' }],
};

export const PortalPage: React.FC = () => {
  const { user, loading, logout, updateProfile, apiRequest } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState<'orders' | 'new_order' | 'profile'>('new_order');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Profile form state
  const [name, setName] = useState('');
  const [role, setRole] = useState<Exclude<AccountRole, 'admin'>>('user');
  const [whatsapp, setWhatsapp] = useState('');
  const [telegram, setTelegram] = useState('');
  const [country, setCountry] = useState('');
  const [device, setDevice] = useState('');
  const [profileSaved, setProfileSaved] = useState('');

  // New Order / Rebrand Upload state
  const [serviceType, setServiceType] = useState('Subscription');
  const [planName, setPlanName] = useState('1 Month Plan');
  const [amountLabel, setAmountLabel] = useState('$10');
  const [orderDevice, setOrderDevice] = useState('');
  const [orderMessage, setOrderMessage] = useState('');
  const [brandName, setBrandName] = useState('');
  const [brandColours, setBrandColours] = useState('');
  const [rebrandApp, setRebrandApp] = useState('IBO Player');
  const [rebrandPlatform, setRebrandPlatform] = useState('Android / Firestick / Android TV');
  const [logoName, setLogoName] = useState('');
  const [logoData, setLogoData] = useState('');
  const [orderFeedback, setOrderFeedback] = useState('');
  const [orderError, setOrderError] = useState('');
  const [submittingOrder, setSubmittingOrder] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login', { replace: true });
    }
  }, [loading, user, navigate]);

  useEffect(() => {
    if (user) {
      setName(user.name);
      if (user.role !== 'admin') setRole(user.role);
      setWhatsapp(user.whatsapp || '');
      setTelegram(user.telegram || '');
      setCountry(user.country || '');
      setDevice(user.device || 'Amazon Firestick');
      setOrderDevice(user.device || 'Amazon Firestick');
    }
  }, [user]);

  const fetchMyOrders = useCallback(async () => {
    if (!user) return;
    setLoadingOrders(true);
    try {
      const res = await apiRequest<{ orders: OrderRecord[] }>('/api/orders');
      setOrders(res.orders || []);
    } catch {
      // ignore
    } finally {
      setLoadingOrders(false);
    }
  }, [user, apiRequest]);

  useEffect(() => {
    void fetchMyOrders();
  }, [fetchMyOrders]);

  const handleServiceChange = (nextService: string) => {
    setServiceType(nextService);
    const first = PLAN_OPTIONS[nextService]?.[0];
    if (first) {
      setPlanName(first.plan);
      setAmountLabel(first.amount);
    }
  };

  const handleLogoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setOrderError('Logo file must be under 2 MB.');
      return;
    }
    setOrderError('');
    setLogoName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setLogoData(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleOrderSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setOrderError('');
    setOrderFeedback('');
    setSubmittingOrder(true);
    try {
      const res = await apiRequest<{ order: OrderRecord }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify({
          service_type: serviceType,
          plan_name: planName,
          amount_label: amountLabel,
          device: orderDevice,
          country,
          message: orderMessage,
          rebrand_brand_name: serviceType === 'App Rebrand' ? brandName : '',
          rebrand_colours: serviceType === 'App Rebrand' ? brandColours : '',
          rebrand_app: serviceType === 'App Rebrand' ? rebrandApp : '',
          rebrand_platform: serviceType === 'App Rebrand' ? rebrandPlatform : '',
          rebrand_logo_name: serviceType === 'App Rebrand' ? logoName : '',
          rebrand_logo_data: serviceType === 'App Rebrand' ? logoData : '',
        }),
      });
      setOrderFeedback(`Request ${res.order.id} submitted! Our team has been notified.`);
      setOrderMessage('');
      setBrandName('');
      setBrandColours('');
      setLogoName('');
      setLogoData('');
      await fetchMyOrders();
      setTab('orders');
    } catch (err) {
      setOrderError(err instanceof Error ? err.message : 'Failed to submit request');
    } finally {
      setSubmittingOrder(false);
    }
  };

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setProfileSaved('');
    await updateProfile({ name, role, whatsapp, telegram, country, device });
    setProfileSaved('Profile saved successfully.');
  };

  if (loading || !user) {
    return (
      <section className="page-section">
        <div className="container-shell">
          <div className="bento-card" style={{ padding: '32px', textAlign: 'center' }}>
            Loading your portal...
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="container-shell">
        {/* Portal Header */}
        <div
          className="bento-card"
          style={{
            padding: '24px 28px',
            marginBottom: '22px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
          }}
        >
          <div>
            <span className="eyebrow-label">✦ {formatRoleLabel(user.role)} PORTAL</span>
            <h1 style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginTop: '6px' }}>
              Welcome, {user.name}
            </h1>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '4px' }}>
              {user.email} • WhatsApp: {user.whatsapp || 'Not set'} • Telegram:{' '}
              {user.telegram || 'Not set'}
            </p>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {user.role === 'admin' && (
              <Link to="/admin" className="btn-brand-pill">
                Open Admin Dashboard
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="btn-glass"
            >
              <LogOut size={15} className="text-brand" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
          <button
            type="button"
            onClick={() => setTab('new_order')}
            className={tab === 'new_order' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Send size={15} /> New Order / App Rebrand Upload
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={tab === 'orders' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Package size={15} /> My Orders ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={tab === 'profile' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <User size={15} /> My Contact Info
          </button>
        </div>

        {/* Tab 1: New Order & Rebrand Logo Upload */}
        {tab === 'new_order' && (
          <div className="bento-card" style={{ padding: '26px' }}>
            <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>
              Submit Service Order or App Rebrand
            </h2>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '20px' }}>
              Your request saves directly to your account and notifies our team on Telegram.
            </p>

            {orderError && (
              <div
                style={{
                  marginBottom: '14px',
                  padding: '12px',
                  borderRadius: '10px',
                  background: 'rgba(239, 68, 68, 0.14)',
                  border: '1px solid rgba(239, 68, 68, 0.4)',
                  color: '#FCA5A5',
                  fontSize: '13px',
                }}
              >
                {orderError}
              </div>
            )}

            <form
              onSubmit={handleOrderSubmit}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
                gap: '14px',
              }}
            >
              <div>
                <label style={labelStyle}>Service</label>
                <select
                  value={serviceType}
                  onChange={(e) => handleServiceChange(e.target.value)}
                  style={{ ...inputStyle, background: '#0B111E' }}
                >
                  {Object.keys(PLAN_OPTIONS).map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Package / Plan</label>
                <select
                  value={planName}
                  onChange={(e) => {
                    const selected = PLAN_OPTIONS[serviceType]?.find(
                      (p) => p.plan === e.target.value
                    );
                    setPlanName(e.target.value);
                    if (selected) setAmountLabel(selected.amount);
                  }}
                  style={{ ...inputStyle, background: '#0B111E' }}
                >
                  {(PLAN_OPTIONS[serviceType] || []).map((opt) => (
                    <option key={opt.plan} value={opt.plan}>
                      {opt.plan} — {opt.amount}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={labelStyle}>Device / Platform</label>
                <select
                  value={orderDevice}
                  onChange={(e) => setOrderDevice(e.target.value)}
                  style={{ ...inputStyle, background: '#0B111E' }}
                >
                  {SUPPORTED_DEVICES.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                  <option value="Multiple / Reseller Business">Multiple / Reseller Business</option>
                </select>
              </div>

              {serviceType === 'App Rebrand' && (
                <>
                  <div>
                    <label style={labelStyle}>Your Brand Name *</label>
                    <input
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="e.g. Famous Media TV"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Brand Colours</label>
                    <input
                      type="text"
                      value={brandColours}
                      onChange={(e) => setBrandColours(e.target.value)}
                      placeholder="e.g. Black, Silver & Electric Blue"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Supported App</label>
                    <select
                      value={rebrandApp}
                      onChange={(e) => setRebrandApp(e.target.value)}
                      style={{ ...inputStyle, background: '#0B111E' }}
                    >
                      {SUPPORTED_REBRAND_APPS.map((a) => (
                        <option key={a.name} value={a.name}>
                          {a.name}
                        </option>
                      ))}
                      <option value="Other Supported App">Other Supported App</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Target Platform</label>
                    <input
                      type="text"
                      value={rebrandPlatform}
                      onChange={(e) => setRebrandPlatform(e.target.value)}
                      style={inputStyle}
                    />
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label style={labelStyle}>Upload Brand Logo (PNG, JPG, WEBP, SVG — max 2 MB)</label>
                    <label
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px',
                        padding: '14px',
                        borderRadius: '12px',
                        border: '1px dashed rgba(56, 189, 248, 0.45)',
                        background: 'rgba(14, 165, 233, 0.06)',
                        cursor: 'pointer',
                      }}
                    >
                      <Upload size={18} className="text-brand" />
                      <span style={{ fontSize: '13.5px' }}>
                        {logoName ? `Selected: ${logoName}` : 'Click to upload your logo image'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleLogoFile}
                        style={{ display: 'none' }}
                      />
                    </label>
                    {logoData && (
                      <img
                        src={logoData}
                        alt="Uploaded logo preview"
                        style={{
                          marginTop: '10px',
                          maxHeight: '90px',
                          borderRadius: '10px',
                          border: '1px solid rgba(56, 189, 248, 0.4)',
                        }}
                      />
                    )}
                  </div>
                </>
              )}

              <div style={{ gridColumn: '1 / -1' }}>
                <label style={labelStyle}>Notes / Panel Preference / Extra Details</label>
                <textarea
                  rows={3}
                  value={orderMessage}
                  onChange={(e) => setOrderMessage(e.target.value)}
                  placeholder="Optional: preferred panel (e.g. B1G, Strong 8K, Trex), DNS details, or questions..."
                  style={{ ...inputStyle, resize: 'vertical' }}
                />
              </div>

              <div style={{ gridColumn: '1 / -1' }}>
                <button type="submit" disabled={submittingOrder} className="btn-brand-pill">
                  <Send size={15} />
                  <span>{submittingOrder ? 'Submitting...' : 'Submit Order / Request'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Tab 2: My Orders */}
        {tab === 'orders' && (
          <div className="bento-card" style={{ padding: '26px' }}>
            {orderFeedback && (
              <div
                style={{
                  marginBottom: '16px',
                  padding: '12px 14px',
                  borderRadius: '10px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  color: '#6EE7B7',
                  fontSize: '13.5px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <CheckCircle size={16} />
                <span>{orderFeedback}</span>
              </div>
            )}

            <h2 style={{ fontSize: '22px', marginBottom: '14px' }}>My Orders &amp; Delivery Notes</h2>
            {loadingOrders ? (
              <p style={{ color: 'var(--text-secondary)' }}>Loading orders...</p>
            ) : orders.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>
                You haven't submitted any orders yet. Click "New Order / App Rebrand Upload" to get
                started.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="server-card"
                    style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                        gap: '10px',
                        alignItems: 'center',
                      }}
                    >
                      <div>
                        <span style={{ fontWeight: 800, color: 'var(--accent-bright)' }}>
                          {ord.id}
                        </span>{' '}
                        — <strong>{ord.service_type}</strong> ({ord.plan_name || ord.amount_label})
                      </div>
                      <span
                        style={{
                          fontSize: '11.5px',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          padding: '4px 10px',
                          borderRadius: '999px',
                          background: 'rgba(14, 165, 233, 0.18)',
                          border: '1px solid rgba(56, 189, 248, 0.4)',
                          color: 'var(--accent-tint)',
                        }}
                      >
                        {ord.status}
                      </span>
                    </div>

                    {ord.rebrand_brand_name && (
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        Brand: <strong>{ord.rebrand_brand_name}</strong> • App: {ord.rebrand_app}
                      </div>
                    )}

                    {ord.message && (
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        Your note: {ord.message}
                      </div>
                    )}

                    {ord.admin_notes && (
                      <div
                        style={{
                          marginTop: '4px',
                          padding: '10px 12px',
                          borderRadius: '10px',
                          background: 'rgba(16, 185, 129, 0.1)',
                          border: '1px solid rgba(16, 185, 129, 0.3)',
                          fontSize: '13px',
                          color: '#A7F3D0',
                        }}
                      >
                        <strong>Admin Update / Credentials:</strong> {ord.admin_notes}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Profile Editor */}
        {tab === 'profile' && (
          <div className="bento-card" style={{ padding: '26px' }}>
            <h2 style={{ fontSize: '22px', marginBottom: '14px' }}>My Account &amp; Contact Details</h2>
            {profileSaved && (
              <div
                style={{
                  marginBottom: '14px',
                  padding: '10px 14px',
                  borderRadius: '10px',
                  background: 'rgba(16, 185, 129, 0.15)',
                  border: '1px solid rgba(16, 185, 129, 0.4)',
                  color: '#6EE7B7',
                  fontSize: '13px',
                }}
              >
                {profileSaved}
              </div>
            )}
            <form
              onSubmit={handleProfileSave}
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 100%), 1fr))',
                gap: '14px',
              }}
            >
              <div>
                <label style={labelStyle}>Full Name / Business Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={inputStyle}
                />
              </div>
              {user.role !== 'admin' && (
                <div>
                  <label style={labelStyle}>Account Type</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as Exclude<AccountRole, 'admin'>)}
                    style={{ ...inputStyle, background: '#0B111E' }}
                  >
                    <option value="user">Streaming User</option>
                    <option value="reseller">Reseller</option>
                    <option value="app_client">App Brand Client</option>
                    <option value="academy_student">Academy Student</option>
                  </select>
                </div>
              )}
              <div>
                <label style={labelStyle}>WhatsApp Number</label>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Telegram Username</label>
                <input
                  type="text"
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Country / Region</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Primary Device</label>
                <input
                  type="text"
                  value={device}
                  onChange={(e) => setDevice(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <button type="submit" className="btn-brand-pill">
                  Save Profile Details
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontSize: '12.5px',
  fontWeight: 600,
  marginBottom: '6px',
  color: 'var(--text-secondary)',
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  background: 'rgba(226, 232, 240, 0.05)',
  border: '1px solid rgba(148, 163, 184, 0.2)',
  borderRadius: '10px',
  padding: '11px 14px',
  color: '#FFFFFF',
  fontSize: '13.5px',
  outline: 'none',
};
