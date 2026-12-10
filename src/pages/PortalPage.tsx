import React, { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Bell,
  CheckCircle,
  CreditCard,
  FileText,
  LogOut,
  Package,
  Send,
  Ticket,
  Upload,
  User,
  Users,
} from 'lucide-react';
import { AccountRole, formatRoleLabel, useAuth } from '../context/AuthContext';
import { SUPPORTED_DEVICES, SUPPORTED_REBRAND_APPS } from '../data/siteData';

export interface OrderRecord {
  id: string;
  user_id?: string;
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
  payment_method?: string;
  payment_reference?: string;
  payment_proof_name?: string;
  payment_proof_data?: string;
  payment_status?: string;
  status: string;
  admin_notes?: string;
  created_at: string;
}

export interface QuoteRecord {
  id: string;
  user_id?: string | null;
  customer_name: string;
  customer_email: string;
  contact_handle: string;
  company_name?: string;
  category: string;
  budget: string;
  timeline: string;
  target_scale?: string;
  requirements: string;
  status: string;
  quoted_amount?: string;
  admin_response?: string;
  created_at: string;
}

export interface TicketRecord {
  id: string;
  user_id: string;
  customer_name: string;
  customer_email: string;
  subject: string;
  category: string;
  order_ref?: string;
  message: string;
  status: string;
  admin_reply?: string;
  created_at: string;
}

export interface NotificationRecord {
  id: string;
  title: string;
  body: string;
  is_read: boolean;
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

  const [tab, setTab] = useState<
    'new_order' | 'orders' | 'quotes' | 'tickets' | 'notifications' | 'profile'
  >('new_order');
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [quotes, setQuotes] = useState<QuoteRecord[]>([]);
  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [notifications, setNotifications] = useState<NotificationRecord[]>([]);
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

  // Manual payment proof submission state
  const [proofOrderId, setProofOrderId] = useState<string | null>(null);
  const [paymentMethod, setPaymentMethod] = useState('Binance Pay / USDT');
  const [paymentReference, setPaymentReference] = useState('');
  const [proofFileName, setProofFileName] = useState('');
  const [proofFileData, setProofFileData] = useState('');
  const [proofSubmitting, setProofSubmitting] = useState(false);
  const [proofError, setProofError] = useState('');

  // Support ticket creation state
  const [ticketSubject, setTicketSubject] = useState('');
  const [ticketPriority, setTicketPriority] = useState('normal');
  const [ticketMessage, setTicketMessage] = useState('');
  const [ticketSaving, setTicketSaving] = useState(false);
  const [ticketFeedback, setTicketFeedback] = useState('');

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

  const fetchPortalData = useCallback(async () => {
    if (!user) return;
    setLoadingOrders(true);
    try {
      const [ordRes, qRes, tRes, nRes] = await Promise.all([
        apiRequest<{ orders: OrderRecord[] }>('/api/orders'),
        apiRequest<{ quotes: QuoteRecord[] }>('/api/quotes'),
        apiRequest<{ tickets: TicketRecord[] }>('/api/tickets'),
        apiRequest<{ notifications: NotificationRecord[] }>('/api/notifications'),
      ]);
      setOrders(ordRes.orders || []);
      setQuotes(qRes.quotes || []);
      setTickets(tRes.tickets || []);
      setNotifications(nRes.notifications || []);
    } catch {
      // ignore offline error
    } finally {
      setLoadingOrders(false);
    }
  }, [user, apiRequest]);

  useEffect(() => {
    void fetchPortalData();
  }, [fetchPortalData]);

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

  const handleProofFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 850 * 1024) {
      setProofError('Receipt screenshot must be under 850 KB.');
      return;
    }
    setProofError('');
    setProofFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setProofFileData(reader.result);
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
      setOrderFeedback(
        `Order ${res.order.id} created! Submit your manual payment proof below when ready.`
      );
      setOrderMessage('');
      setBrandName('');
      setBrandColours('');
      setLogoName('');
      setLogoData('');
      await fetchPortalData();
      setTab('orders');
    } catch (err) {
      setOrderError(err instanceof Error ? err.message : 'Failed to submit request');
    } finally {
      setSubmittingOrder(false);
    }
  };

  const handleSubmitPaymentProof = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!proofOrderId) return;
    setProofError('');
    setProofSubmitting(true);
    try {
      await apiRequest('/api/payments/submit', {
        method: 'POST',
        body: JSON.stringify({
          order_id: proofOrderId,
          payment_method: paymentMethod,
          payment_reference: paymentReference,
          payment_proof_name: proofFileName,
          payment_proof_data: proofFileData,
        }),
      });
      setOrderFeedback(`Payment proof submitted for ${proofOrderId}. Admin review is underway.`);
      setProofOrderId(null);
      setPaymentReference('');
      setProofFileName('');
      setProofFileData('');
      await fetchPortalData();
    } catch (err) {
      setProofError(err instanceof Error ? err.message : 'Failed to submit payment proof');
    } finally {
      setProofSubmitting(false);
    }
  };

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setTicketFeedback('');
    setTicketSaving(true);
    try {
      await apiRequest('/api/tickets', {
        method: 'POST',
        body: JSON.stringify({
          subject: ticketSubject,
          priority: ticketPriority,
          message: ticketMessage,
        }),
      });
      setTicketSubject('');
      setTicketMessage('');
      setTicketFeedback('Support ticket opened! Our technical desk has been notified.');
      await fetchPortalData();
    } finally {
      setTicketSaving(false);
    }
  };

  const handleMarkNotificationsRead = async () => {
    const res = await apiRequest<{ notifications: NotificationRecord[] }>('/api/notifications', {
      method: 'PATCH',
    });
    setNotifications(res.notifications || []);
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

  const unreadCount = notifications.filter((n) => !n.is_read).length;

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
            {user.reseller_status === 'approved' || user.role === 'admin' ? (
              <Link to="/reseller" className="btn-glass">
                <Users size={15} className="text-brand" />
                <span>Reseller Hub</span>
              </Link>
            ) : (
              <Link to="/reseller-apply" className="btn-glass">
                <Users size={15} className="text-brand" />
                <span>Reseller Programme</span>
              </Link>
            )}
            <Link to="/request-quote" className="btn-glass">
              <FileText size={15} className="text-brand" />
              <span>Request Quote</span>
            </Link>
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
            <Send size={15} /> New Order / App Rebrand
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={tab === 'orders' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Package size={15} /> My Orders &amp; Proofs ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('quotes')}
            className={tab === 'quotes' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <FileText size={15} /> My Quotes ({quotes.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('tickets')}
            className={tab === 'tickets' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Ticket size={15} /> Support Tickets ({tickets.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('notifications')}
            className={tab === 'notifications' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Bell size={15} /> Updates {unreadCount > 0 ? `(${unreadCount} new)` : `(${notifications.length})`}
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
              Creates a tracked order reference. You can upload your manual payment proof in the
              next step inside <strong>My Orders &amp; Proofs</strong>.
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
                <label className="portal-label">Service</label>
                <select
                  value={serviceType}
                  onChange={(e) => handleServiceChange(e.target.value)}
                  className="portal-input"
                >
                  {Object.keys(PLAN_OPTIONS).map((srv) => (
                    <option key={srv} value={srv}>
                      {srv}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="portal-label">Package / Plan</label>
                <select
                  value={planName}
                  onChange={(e) => {
                    const selected = PLAN_OPTIONS[serviceType]?.find(
                      (p) => p.plan === e.target.value
                    );
                    setPlanName(e.target.value);
                    if (selected) setAmountLabel(selected.amount);
                  }}
                  className="portal-input"
                >
                  {(PLAN_OPTIONS[serviceType] || []).map((opt) => (
                    <option key={opt.plan} value={opt.plan}>
                      {opt.plan} — {opt.amount}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="portal-label">Device / Platform</label>
                <select
                  value={orderDevice}
                  onChange={(e) => setOrderDevice(e.target.value)}
                  className="portal-input"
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
                    <label className="portal-label">Your Brand Name *</label>
                    <input
                      type="text"
                      required
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      placeholder="e.g. Famous Media TV"
                      className="portal-input"
                    />
                  </div>
                  <div>
                    <label className="portal-label">Brand Colours</label>
                    <input
                      type="text"
                      value={brandColours}
                      onChange={(e) => setBrandColours(e.target.value)}
                      placeholder="e.g. Black, Silver & Electric Blue"
                      className="portal-input"
                    />
                  </div>
                  <div>
                    <label className="portal-label">Supported App</label>
                    <select
                      value={rebrandApp}
                      onChange={(e) => setRebrandApp(e.target.value)}
                      className="portal-input"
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
                    <label className="portal-label">Target Platform</label>
                    <input
                      type="text"
                      value={rebrandPlatform}
                      onChange={(e) => setRebrandPlatform(e.target.value)}
                      className="portal-input"
                    />
                  </div>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label className="portal-label">
                      Upload Brand Logo (PNG, JPG, WEBP, SVG — max 2 MB)
                    </label>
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
                <label className="portal-label">Notes / Panel Preference / Extra Details</label>
                <textarea
                  rows={3}
                  value={orderMessage}
                  onChange={(e) => setOrderMessage(e.target.value)}
                  placeholder="Optional: preferred panel (e.g. B1G, Strong 8K, Trex), DNS details, or questions..."
                  className="portal-input"
                  style={{ resize: 'vertical' }}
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

        {/* Tab 2: My Orders + Manual Payment Proof */}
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

            <h2 style={{ fontSize: '22px', marginBottom: '14px' }}>
              My Orders, Payment Proofs &amp; Delivery Notes
            </h2>
            {loadingOrders ? (
              <p style={{ color: 'var(--text-secondary)' }}>Loading orders...</p>
            ) : orders.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>
                You haven&apos;t submitted any orders yet. Click &quot;New Order / App Rebrand&quot; to get started.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {orders.map((ord) => (
                  <div
                    key={ord.id}
                    className="server-card"
                    style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}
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
                      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <span className="pill-badge-emerald">
                          PAYMENT: {(ord.payment_status || 'unpaid').toUpperCase()}
                        </span>
                        <span className="pill-badge-brand">
                          {ord.status.toUpperCase()}
                        </span>
                      </div>
                    </div>

                    {ord.rebrand_brand_name && (
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        Brand: <strong>{ord.rebrand_brand_name}</strong> • App: {ord.rebrand_app}
                      </div>
                    )}

                    {ord.payment_reference && (
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        <strong>Submitted Payment:</strong> {ord.payment_method} • Ref:{' '}
                        <code>{ord.payment_reference}</code>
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

                    {ord.payment_status !== 'verified' && (
                      <div>
                        <button
                          type="button"
                          onClick={() =>
                            setProofOrderId(proofOrderId === ord.id ? null : ord.id)
                          }
                          className="btn-glass"
                          style={{ padding: '7px 14px', fontSize: '12.5px' }}
                        >
                          <CreditCard size={14} className="text-brand" />
                          <span>
                            {proofOrderId === ord.id
                              ? 'Close Payment Form'
                              : ord.payment_status === 'proof_submitted'
                              ? 'Update Payment Proof'
                              : 'Submit Manual Payment Proof'}
                          </span>
                        </button>

                        {proofOrderId === ord.id && (
                          <form
                            onSubmit={handleSubmitPaymentProof}
                            style={{
                              marginTop: '12px',
                              padding: '14px',
                              borderRadius: '12px',
                              background: 'rgba(10, 16, 31, 0.85)',
                              border: '1px solid rgba(56, 189, 248, 0.28)',
                              display: 'grid',
                              gap: '10px',
                            }}
                          >
                            {proofError && (
                              <div style={{ color: '#FCA5A5', fontSize: '12.5px' }}>{proofError}</div>
                            )}
                            <div className="grid-2" style={{ gap: '10px' }}>
                              <div>
                                <label className="portal-label">Payment Method Used</label>
                                <select
                                  className="portal-input"
                                  value={paymentMethod}
                                  onChange={(e) => setPaymentMethod(e.target.value)}
                                >
                                  <option value="Binance Pay / USDT">Binance Pay / USDT</option>
                                  <option value="Crypto (BTC / ETH / TRC20)">
                                    Crypto (BTC / ETH / TRC20)
                                  </option>
                                  <option value="PayPal">PayPal</option>
                                  <option value="Bank Transfer / Wise / Revolut">
                                    Bank Transfer / Wise / Revolut
                                  </option>
                                  <option value="Other Agreed Method">Other Agreed Method</option>
                                </select>
                              </div>
                              <div>
                                <label className="portal-label">Transaction ID / Hash / Ref *</label>
                                <input
                                  type="text"
                                  className="portal-input"
                                  value={paymentReference}
                                  onChange={(e) => setPaymentReference(e.target.value)}
                                  placeholder="TXID or payment reference..."
                                />
                              </div>
                            </div>
                            <div>
                              <label className="portal-label">
                                Upload Payment Receipt Screenshot (Optional, max 850 KB)
                              </label>
                              <input type="file" accept="image/*" onChange={handleProofFile} />
                              {proofFileName && (
                                <div style={{ fontSize: '12px', color: '#6EE7B7', marginTop: '4px' }}>
                                  Attached: {proofFileName}
                                </div>
                              )}
                            </div>
                            <button
                              type="submit"
                              disabled={proofSubmitting}
                              className="btn-brand-pill"
                              style={{ justifySelf: 'start', padding: '8px 16px', fontSize: '12.5px' }}
                            >
                              {proofSubmitting ? 'Uploading Proof...' : 'Confirm & Send Proof'}
                            </button>
                          </form>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: My Quotes */}
        {tab === 'quotes' && (
          <div className="bento-card" style={{ padding: '26px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <h2 style={{ fontSize: '22px' }}>My Technical &amp; Custom Quotes</h2>
              <Link to="/request-quote" className="btn-brand-pill" style={{ padding: '8px 14px', fontSize: '13px' }}>
                + Request New Quote
              </Link>
            </div>
            {quotes.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>
                No quote requests linked to {user.email} yet.
              </p>
            ) : (
              <div style={{ display: 'grid', gap: '12px' }}>
                {quotes.map((q) => (
                  <div key={q.id} className="server-card" style={{ display: 'grid', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
                      <div>
                        <strong style={{ color: 'var(--accent-bright)' }}>{q.id}</strong> —{' '}
                        <strong>{q.category}</strong>
                      </div>
                      <span className="pill-badge-brand">{q.status.toUpperCase()}</span>
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      Budget: {q.budget || '—'} • Timeline: {q.timeline || '—'}
                    </div>
                    <div style={{ fontSize: '13px' }}>{q.requirements}</div>
                    {(q.quoted_amount || q.admin_response) && (
                      <div style={{ padding: '10px 12px', borderRadius: '10px', background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.3)', color: '#A7F3D0', fontSize: '13px', marginTop: '4px' }}>
                        {q.quoted_amount && <div><strong>Quoted Price:</strong> {q.quoted_amount}</div>}
                        {q.admin_response && <div><strong>Proposal Note:</strong> {q.admin_response}</div>}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Support Tickets */}
        {tab === 'tickets' && (
          <div className="grid-2" style={{ gap: '20px', alignItems: 'start' }}>
            <div className="bento-card" style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>Open Support Ticket</h2>
              {ticketFeedback && (
                <div style={{ padding: '10px 12px', borderRadius: '10px', background: 'rgba(16,185,129,0.14)', color: '#6EE7B7', fontSize: '13px', marginBottom: '12px' }}>
                  {ticketFeedback}
                </div>
              )}
              <form onSubmit={handleCreateTicket} style={{ display: 'grid', gap: '12px' }}>
                <div>
                  <label className="portal-label">Subject *</label>
                  <input
                    type="text"
                    required
                    className="portal-input"
                    value={ticketSubject}
                    onChange={(e) => setTicketSubject(e.target.value)}
                    placeholder="e.g. DNS update or playlist setup"
                  />
                </div>
                <div>
                  <label className="portal-label">Priority</label>
                  <select
                    className="portal-input"
                    value={ticketPriority}
                    onChange={(e) => setTicketPriority(e.target.value)}
                  >
                    <option value="normal">Normal</option>
                    <option value="high">High (Service Down / Match Day)</option>
                  </select>
                </div>
                <div>
                  <label className="portal-label">Message *</label>
                  <textarea
                    rows={4}
                    required
                    className="portal-input"
                    value={ticketMessage}
                    onChange={(e) => setTicketMessage(e.target.value)}
                    placeholder="Describe your issue or order reference..."
                  />
                </div>
                <button type="submit" disabled={ticketSaving} className="btn-brand-pill">
                  {ticketSaving ? 'Sending...' : 'Submit Support Ticket'}
                </button>
              </form>
            </div>

            <div className="bento-card" style={{ padding: '24px' }}>
              <h2 style={{ fontSize: '20px', marginBottom: '12px' }}>My Support Tickets</h2>
              {tickets.length === 0 ? (
                <p style={{ color: 'var(--text-secondary)', fontSize: '13.5px' }}>
                  No tickets opened yet.
                </p>
              ) : (
                <div style={{ display: 'grid', gap: '10px' }}>
                  {tickets.map((t) => (
                    <div key={t.id} className="server-card" style={{ display: 'grid', gap: '6px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                        <strong>
                          {t.id} — {t.subject}
                        </strong>
                        <span className="pill-badge-brand">{t.status.toUpperCase()}</span>
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{t.message}</div>
                      {t.admin_reply && (
                        <div style={{ padding: '8px 10px', borderRadius: '8px', background: 'rgba(16,185,129,0.12)', color: '#A7F3D0', fontSize: '13px' }}>
                          <strong>Support Reply:</strong> {t.admin_reply}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 5: Notifications */}
        {tab === 'notifications' && (
          <div className="bento-card" style={{ padding: '26px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <h2 style={{ fontSize: '22px' }}>Account Updates &amp; Provisioning Alerts</h2>
              {unreadCount > 0 && (
                <button type="button" onClick={handleMarkNotificationsRead} className="btn-glass">
                  Mark All Read
                </button>
              )}
            </div>
            {notifications.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>No notifications yet.</p>
            ) : (
              <div style={{ display: 'grid', gap: '10px' }}>
                {notifications.map((n) => (
                  <div
                    key={n.id}
                    className="server-card"
                    style={{
                      borderColor: n.is_read ? undefined : 'rgba(56, 189, 248, 0.5)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                      <strong>{n.title}</strong>
                      <span style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                        {new Date(n.created_at).toLocaleString()}
                      </span>
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '4px' }}>
                      {n.body}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 6: Profile Editor */}
        {tab === 'profile' && (
          <div className="bento-card" style={{ padding: '26px' }}>
            <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>My Contact Information</h2>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginBottom: '18px' }}>
              Keep your WhatsApp, Telegram username, and device details up to date so our team can
              contact you smoothly.
            </p>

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
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(220px, 100%), 1fr))',
                gap: '14px',
              }}
            >
              <div>
                <label className="portal-label">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="portal-input"
                />
              </div>
              {user.role !== 'admin' && (
                <div>
                  <label className="portal-label">Account Role</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as Exclude<AccountRole, 'admin'>)}
                    className="portal-input"
                  >
                    <option value="user">Streaming User</option>
                    <option value="reseller">IPTV Reseller / Restreamer</option>
                    <option value="app_client">App Rebranding Client</option>
                    <option value="academy_student">Academy Student</option>
                  </select>
                </div>
              )}
              <div>
                <label className="portal-label">WhatsApp Number</label>
                <input
                  type="text"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="portal-input"
                />
              </div>
              <div>
                <label className="portal-label">Telegram Username</label>
                <input
                  type="text"
                  value={telegram}
                  onChange={(e) => setTelegram(e.target.value)}
                  className="portal-input"
                />
              </div>
              <div>
                <label className="portal-label">Country / Region</label>
                <input
                  type="text"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="portal-input"
                />
              </div>
              <div>
                <label className="portal-label">Primary Device</label>
                <input
                  type="text"
                  value={device}
                  onChange={(e) => setDevice(e.target.value)}
                  className="portal-input"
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
