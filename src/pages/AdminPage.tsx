import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ClipboardCheck,
  Download,
  Eye,
  FileText,
  LogOut,
  MessageCircle,
  Package,
  Send,
  Settings,
  Ticket,
  Users,
  X,
} from 'lucide-react';
import { AuthUser, CatalogSettings, formatRoleLabel, useAuth } from '../context/AuthContext';
import { OrderRecord, QuoteRecord, TicketRecord } from './PortalPage';
import { ALL_PANEL_ITEMS } from '../data/siteData';

interface AdminUserRow extends AuthUser {
  order_count: number;
}

interface ResellerApplicationRow {
  id: string;
  user_id: string;
  applicant_name: string;
  applicant_email: string;
  whatsapp: string;
  telegram: string;
  country: string;
  expected_volume: string;
  experience: string;
  status: string;
  admin_note: string;
  created_at: string;
}

interface AuditLogRow {
  id: string;
  actor_email: string;
  action: string;
  target_id: string;
  details: string;
  created_at: string;
}

function buildWhatsAppHref(raw: string): string {
  if (!raw) return '';
  if (raw.startsWith('http')) return raw;
  const digits = raw.replace(/[^0-9]/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}

function buildTelegramHref(raw: string): string {
  if (!raw) return '';
  if (raw.startsWith('http')) return raw;
  const clean = raw.replace(/^@+/, '').trim();
  return clean ? `https://t.me/${clean}` : '';
}

export const AdminPage: React.FC = () => {
  const { user, loading, logout, apiRequest, refreshCatalog } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState<
    'users' | 'orders' | 'quotes' | 'resellers' | 'tickets' | 'settings' | 'audit'
  >('users');
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [quotes, setQuotes] = useState<QuoteRecord[]>([]);
  const [resellers, setResellers] = useState<ResellerApplicationRow[]>([]);
  const [tickets, setTickets] = useState<TicketRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRow[]>([]);
  const [settings, setSettings] = useState<CatalogSettings>({
    panel_availability: {},
    service_prices: {},
  });

  const [inspectedUser, setInspectedUser] = useState<AdminUserRow | null>(null);
  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const [savingOrderId, setSavingOrderId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [statusDraft, setStatusDraft] = useState<Record<string, string>>({});
  const [paymentStatusDraft, setPaymentStatusDraft] = useState<Record<string, string>>({});

  const [quoteStatusDraft, setQuoteStatusDraft] = useState<Record<string, string>>({});
  const [quoteAmountDraft, setQuoteAmountDraft] = useState<Record<string, string>>({});
  const [quoteRespDraft, setQuoteRespDraft] = useState<Record<string, string>>({});
  const [savingQuoteId, setSavingQuoteId] = useState<string | null>(null);

  const [resellerNoteDraft, setResellerNoteDraft] = useState<Record<string, string>>({});
  const [savingResellerId, setSavingResellerId] = useState<string | null>(null);

  const [ticketStatusDraft, setTicketStatusDraft] = useState<Record<string, string>>({});
  const [ticketReplyDraft, setTicketReplyDraft] = useState<Record<string, string>>({});
  const [savingTicketId, setSavingTicketId] = useState<string | null>(null);

  const [settingsSaved, setSettingsSaved] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login', { replace: true });
    }
  }, [loading, user, navigate]);

  const loadAdminData = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    const [uRes, oRes, sRes, qRes, rRes, tRes, aRes] = await Promise.all([
      apiRequest<{ users: AdminUserRow[] }>('/api/admin/users'),
      apiRequest<{ orders: OrderRecord[] }>('/api/admin/orders'),
      apiRequest<CatalogSettings>('/api/admin/settings'),
      apiRequest<{ quotes: QuoteRecord[] }>('/api/admin/quotes'),
      apiRequest<{ applications: ResellerApplicationRow[] }>('/api/admin/resellers'),
      apiRequest<{ tickets: TicketRecord[] }>('/api/admin/tickets'),
      apiRequest<{ logs: AuditLogRow[] }>('/api/admin/audit'),
    ]);

    setUsers(uRes.users || []);
    setOrders(oRes.orders || []);
    setSettings(sRes);
    setQuotes(qRes.quotes || []);
    setResellers(rRes.applications || []);
    setTickets(tRes.tickets || []);
    setAuditLogs(aRes.logs || []);

    const nDraft: Record<string, string> = {};
    const sDraft: Record<string, string> = {};
    const pDraft: Record<string, string> = {};
    for (const o of oRes.orders || []) {
      nDraft[o.id] = o.admin_notes || '';
      sDraft[o.id] = o.status;
      pDraft[o.id] = o.payment_status || 'unpaid';
    }
    setNotesDraft(nDraft);
    setStatusDraft(sDraft);
    setPaymentStatusDraft(pDraft);

    const qsDraft: Record<string, string> = {};
    const qaDraft: Record<string, string> = {};
    const qrDraft: Record<string, string> = {};
    for (const q of qRes.quotes || []) {
      qsDraft[q.id] = q.status;
      qaDraft[q.id] = q.quoted_amount || '';
      qrDraft[q.id] = q.admin_response || '';
    }
    setQuoteStatusDraft(qsDraft);
    setQuoteAmountDraft(qaDraft);
    setQuoteRespDraft(qrDraft);

    const rnDraft: Record<string, string> = {};
    for (const r of rRes.applications || []) {
      rnDraft[r.id] = r.admin_note || '';
    }
    setResellerNoteDraft(rnDraft);

    const tsDraft: Record<string, string> = {};
    const trDraft: Record<string, string> = {};
    for (const t of tRes.tickets || []) {
      tsDraft[t.id] = t.status;
      trDraft[t.id] = t.admin_reply || '';
    }
    setTicketStatusDraft(tsDraft);
    setTicketReplyDraft(trDraft);
  }, [user, apiRequest]);

  useEffect(() => {
    void loadAdminData();
  }, [loadAdminData]);

  const filteredUsers = useMemo(() => {
    const q = userSearch.trim().toLowerCase();
    return users.filter((u) => {
      if (roleFilter !== 'all' && u.role !== roleFilter) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.whatsapp.toLowerCase().includes(q) ||
        u.telegram.toLowerCase().includes(q) ||
        u.country.toLowerCase().includes(q)
      );
    });
  }, [users, userSearch, roleFilter]);

  const filteredOrders = useMemo(() => {
    return orders.filter((o) => statusFilter === 'all' || o.status === statusFilter);
  }, [orders, statusFilter]);

  const handleSaveOrder = async (orderId: string) => {
    setSavingOrderId(orderId);
    try {
      await apiRequest('/api/admin/orders', {
        method: 'PATCH',
        body: JSON.stringify({
          id: orderId,
          status: statusDraft[orderId],
          payment_status: paymentStatusDraft[orderId],
          admin_notes: notesDraft[orderId],
        }),
      });
      await loadAdminData();
    } finally {
      setSavingOrderId(null);
    }
  };

  const handleSaveQuote = async (quoteId: string) => {
    setSavingQuoteId(quoteId);
    try {
      await apiRequest('/api/admin/quotes', {
        method: 'PATCH',
        body: JSON.stringify({
          id: quoteId,
          status: quoteStatusDraft[quoteId],
          quoted_amount: quoteAmountDraft[quoteId],
          admin_response: quoteRespDraft[quoteId],
        }),
      });
      await loadAdminData();
    } finally {
      setSavingQuoteId(null);
    }
  };

  const handleUpdateReseller = async (appId: string, status: 'approved' | 'rejected') => {
    setSavingResellerId(appId);
    try {
      await apiRequest('/api/admin/resellers', {
        method: 'PATCH',
        body: JSON.stringify({
          id: appId,
          status,
          admin_note: resellerNoteDraft[appId] || '',
        }),
      });
      await loadAdminData();
    } finally {
      setSavingResellerId(null);
    }
  };

  const handleSaveTicket = async (ticketId: string) => {
    setSavingTicketId(ticketId);
    try {
      await apiRequest('/api/admin/tickets', {
        method: 'PATCH',
        body: JSON.stringify({
          id: ticketId,
          status: ticketStatusDraft[ticketId],
          admin_reply: ticketReplyDraft[ticketId],
        }),
      });
      await loadAdminData();
    } finally {
      setSavingTicketId(null);
    }
  };

  const handleSaveSettings = async () => {
    setSettingsSaved('');
    await apiRequest('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    });
    await refreshCatalog();
    setSettingsSaved('Panel stock & service prices updated live.');
  };

  if (loading || !user) {
    return (
      <section className="page-section">
        <div className="container-shell">
          <div className="bento-card" style={{ padding: '32px', textAlign: 'center' }}>
            Loading Admin Console...
          </div>
        </div>
      </section>
    );
  }

  if (user.role !== 'admin') {
    return (
      <section className="page-section">
        <div className="container-shell" style={{ maxWidth: '520px' }}>
          <div className="bento-card" style={{ padding: '28px', textAlign: 'center' }}>
            <h1 style={{ fontSize: '24px', marginBottom: '10px' }}>Admin Access Required</h1>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '18px' }}>
              You are currently logged in as <strong>{formatRoleLabel(user.role)}</strong>.
            </p>
            <Link to="/portal" className="btn-brand-pill">
              Go to Client Portal
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const nonAdminUsers = users.filter((u) => u.role !== 'admin');
  const resellerCount = nonAdminUsers.filter(
    (u) => u.role === 'reseller' || u.reseller_status === 'approved'
  ).length;
  const proofSubmittedCount = orders.filter((o) => o.payment_status === 'proof_submitted').length;
  const openQuotesCount = quotes.filter((q) => q.status === 'pending' || q.status === 'new' || q.status === 'reviewing').length;

  return (
    <section className="page-section">
      <div className="container-shell">
        {/* Header */}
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
            <span className="eyebrow-label">✦ ADMIN OPERATIONS CONSOLE</span>
            <h1 style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginTop: '6px' }}>
              Famous Media Technologies — Admin
            </h1>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              Inspect registered users/resellers (WhatsApp &amp; Telegram), verify manual payment
              proofs, respond to quotes, approve resellers, handle tickets, and toggle panel stock.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Link to="/portal" className="btn-glass">
              Client Portal
            </Link>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/');
              }}
              className="btn-glass"
            >
              <LogOut size={15} className="text-brand" /> Logout
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid-auto-220" style={{ marginBottom: '20px' }}>
          <div className="bento-card" style={{ padding: '18px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>REGISTERED ACCOUNTS</div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--accent-bright)' }}>
              {nonAdminUsers.length}
            </div>
          </div>
          <div className="bento-card" style={{ padding: '18px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>RESELLERS</div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--emerald)' }}>
              {resellerCount}
            </div>
          </div>
          <div className="bento-card" style={{ padding: '18px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>PROOFS TO VERIFY</div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--gold)' }}>
              {proofSubmittedCount}
            </div>
          </div>
          <div className="bento-card" style={{ padding: '18px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>OPEN QUOTES</div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--accent-bright)' }}>
              {openQuotesCount}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '20px' }}>
          <button
            type="button"
            onClick={() => setTab('users')}
            className={tab === 'users' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Users size={15} /> Users ({users.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={tab === 'orders' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Package size={15} /> Orders &amp; Proofs ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('quotes')}
            className={tab === 'quotes' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <FileText size={15} /> Quotes ({quotes.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('resellers')}
            className={tab === 'resellers' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <ClipboardCheck size={15} /> Reseller Apps ({resellers.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('tickets')}
            className={tab === 'tickets' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Ticket size={15} /> Tickets ({tickets.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('settings')}
            className={tab === 'settings' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Settings size={15} /> Panels &amp; Prices
          </button>
          <button
            type="button"
            onClick={() => setTab('audit')}
            className={tab === 'audit' ? 'btn-brand-pill' : 'btn-glass'}
          >
            Audit Log ({auditLogs.length})
          </button>
        </div>

        {/* Inspect User Drawer/Modal */}
        {inspectedUser && (
          <div
            className="bento-card"
            style={{
              padding: '24px',
              marginBottom: '20px',
              borderColor: 'rgba(56, 189, 248, 0.55)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div>
                <span className="eyebrow-label">✦ CLIENT / RESELLER DOSSIER</span>
                <h3 style={{ fontSize: '20px', marginTop: '4px' }}>
                  {inspectedUser.name} — {inspectedUser.email}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setInspectedUser(null)}
                className="btn-glass"
                style={{ padding: '6px 12px', fontSize: '12px' }}
              >
                <X size={14} /> Close
              </button>
            </div>
            <div className="grid-auto-220" style={{ gap: '12px', marginBottom: '14px', fontSize: '13px' }}>
              <div className="server-card" style={{ padding: '12px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '11.5px' }}>ROLE / PARTNER</div>
                <div style={{ fontWeight: 700, marginTop: '4px' }}>
                  {formatRoleLabel(inspectedUser.role)} (Reseller:{' '}
                  {inspectedUser.reseller_status || 'none'})
                </div>
              </div>
              <div className="server-card" style={{ padding: '12px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '11.5px' }}>WHATSAPP</div>
                <div style={{ fontWeight: 700, marginTop: '4px' }}>{inspectedUser.whatsapp || '—'}</div>
              </div>
              <div className="server-card" style={{ padding: '12px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '11.5px' }}>TELEGRAM</div>
                <div style={{ fontWeight: 700, marginTop: '4px' }}>{inspectedUser.telegram || '—'}</div>
              </div>
              <div className="server-card" style={{ padding: '12px' }}>
                <div style={{ color: 'var(--text-muted)', fontSize: '11.5px' }}>COUNTRY &amp; DEVICE</div>
                <div style={{ fontWeight: 700, marginTop: '4px' }}>
                  {inspectedUser.country || '—'} • {inspectedUser.device || '—'}
                </div>
              </div>
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
              <strong>Linked Activity:</strong>{' '}
              {orders.filter((o) => o.customer_email === inspectedUser.email).length} Order(s) •{' '}
              {quotes.filter((q) => q.customer_email === inspectedUser.email).length} Quote(s) •{' '}
              {tickets.filter((t) => t.customer_email === inspectedUser.email).length} Ticket(s)
            </div>
          </div>
        )}

        {/* Tab 1: Registered Users & Resellers Directory */}
        {tab === 'users' && (
          <div className="bento-card" style={{ padding: '24px' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                justifyContent: 'space-between',
                marginBottom: '18px',
              }}
            >
              <input
                type="text"
                value={userSearch}
                onChange={(e) => setUserSearch(e.target.value)}
                placeholder="Search by name, email, WhatsApp, Telegram, country..."
                className="portal-input"
                style={{ flex: '1 1 240px', maxWidth: '380px' }}
              />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="portal-input"
                style={{ width: 'auto', minWidth: '180px' }}
              >
                <option value="all">All Roles</option>
                <option value="user">Streaming Users</option>
                <option value="reseller">Resellers</option>
                <option value="app_client">App Brand Clients</option>
                <option value="academy_student">Academy Students</option>
              </select>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                  <tr
                    style={{
                      borderBottom: '1px solid rgba(148, 163, 184, 0.2)',
                      color: 'var(--accent-bright)',
                      textAlign: 'left',
                    }}
                  >
                    <th style={{ padding: '10px' }}>Name &amp; Email</th>
                    <th style={{ padding: '10px' }}>Role</th>
                    <th style={{ padding: '10px' }}>WhatsApp</th>
                    <th style={{ padding: '10px' }}>Telegram</th>
                    <th style={{ padding: '10px' }}>Country &amp; Device</th>
                    <th style={{ padding: '10px' }}>Orders</th>
                    <th style={{ padding: '10px' }}>Inspect</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((u) => {
                    const waUrl = buildWhatsAppHref(u.whatsapp);
                    const tgUrl = buildTelegramHref(u.telegram);
                    return (
                      <tr
                        key={u.id}
                        style={{ borderBottom: '1px solid rgba(148, 163, 184, 0.08)' }}
                      >
                        <td style={{ padding: '12px 10px' }}>
                          <div style={{ fontWeight: 700 }}>{u.name}</div>
                          <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>
                            {u.email}
                          </div>
                        </td>
                        <td style={{ padding: '12px 10px' }}>
                          <span className="pill-badge-brand">{formatRoleLabel(u.role)}</span>
                        </td>
                        <td style={{ padding: '12px 10px' }}>
                          {u.whatsapp ? (
                            waUrl ? (
                              <a
                                href={waUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  color: '#6EE7B7',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                }}
                              >
                                <MessageCircle size={13} /> {u.whatsapp}
                              </a>
                            ) : (
                              u.whatsapp
                            )
                          ) : (
                            <span style={{ color: 'var(--text-muted)' }}>—</span>
                          )}
                        </td>
                        <td style={{ padding: '12px 10px' }}>
                          {u.telegram ? (
                            tgUrl ? (
                              <a
                                href={tgUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  color: 'var(--accent-bright)',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '5px',
                                }}
                              >
                                <Send size={13} /> {u.telegram}
                              </a>
                            ) : (
                              u.telegram
                            )
                          ) : (
                            <span style={{ color: 'var(--text-muted)' }}>—</span>
                          )}
                        </td>
                        <td style={{ padding: '12px 10px', color: 'var(--text-secondary)' }}>
                          <div>{u.country || '—'}</div>
                          <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                            {u.device || '—'}
                          </div>
                        </td>
                        <td style={{ padding: '12px 10px', fontWeight: 700 }}>{u.order_count}</td>
                        <td style={{ padding: '12px 10px' }}>
                          <button
                            type="button"
                            onClick={() => setInspectedUser(u)}
                            className="btn-glass"
                            style={{ padding: '5px 10px', fontSize: '12px' }}
                          >
                            <Eye size={13} /> Inspect
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Orders, Payment Proofs & Rebrand Uploads */}
        {tab === 'orders' && (
          <div className="bento-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <h2 style={{ fontSize: '20px' }}>All Orders, Payment Proofs &amp; Rebrand Uploads</h2>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="portal-input"
                style={{ width: 'auto', minWidth: '190px' }}
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="pending_verification">Pending Verification</option>
                <option value="confirmed">Confirmed</option>
                <option value="paid">Paid</option>
                <option value="active">Active</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>

            {filteredOrders.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>No orders match this filter yet.</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {filteredOrders.map((ord) => (
                  <div key={ord.id} className="server-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '10px' }}>
                      <div>
                        <span style={{ fontWeight: 800, color: 'var(--accent-bright)' }}>{ord.id}</span>{' '}
                        • <strong>{ord.service_type}</strong> — {ord.plan_name} ({ord.amount_label})
                      </div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {new Date(ord.created_at).toLocaleString()}
                      </div>
                    </div>

                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      <strong>Customer:</strong> {ord.customer_name} ({formatRoleLabel(ord.customer_role)}) •{' '}
                      {ord.customer_email || 'No email'} • WhatsApp: {ord.customer_whatsapp || '—'} • Telegram:{' '}
                      {ord.customer_telegram || '—'}
                    </div>

                    {ord.message && (
                      <div style={{ fontSize: '13px', color: 'var(--text-body)' }}>
                        <strong>Message:</strong> {ord.message}
                      </div>
                    )}

                    {(ord.payment_reference || ord.payment_proof_data) && (
                      <div
                        style={{
                          padding: '12px',
                          borderRadius: '10px',
                          background: 'rgba(16, 185, 129, 0.08)',
                          border: '1px solid rgba(16, 185, 129, 0.25)',
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '12px',
                        }}
                      >
                        <div style={{ fontSize: '13px' }}>
                          <div>
                            <strong>Payment Method:</strong> {ord.payment_method || '—'} |{' '}
                            <strong>Ref:</strong> <code>{ord.payment_reference || '—'}</code>
                          </div>
                          <div>
                            <strong>Proof Status:</strong> {(ord.payment_status || 'unpaid').toUpperCase()}
                          </div>
                        </div>
                        {ord.payment_proof_data && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img
                              src={ord.payment_proof_data}
                              alt="Payment proof"
                              style={{ height: '56px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)' }}
                            />
                            <a
                              href={ord.payment_proof_data}
                              download={ord.payment_proof_name || `${ord.id}-proof.png`}
                              className="btn-glass"
                              style={{ padding: '7px 12px', fontSize: '12px' }}
                            >
                              <Download size={14} /> Proof
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    {ord.rebrand_brand_name && (
                      <div
                        style={{
                          padding: '12px',
                          borderRadius: '10px',
                          background: 'rgba(14, 165, 233, 0.08)',
                          border: '1px solid rgba(56, 189, 248, 0.25)',
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: '12px',
                        }}
                      >
                        <div style={{ fontSize: '13px' }}>
                          <div>
                            <strong>Brand Name:</strong> {ord.rebrand_brand_name} | <strong>Colours:</strong>{' '}
                            {ord.rebrand_colours || '—'}
                          </div>
                          <div>
                            <strong>App:</strong> {ord.rebrand_app} ({ord.rebrand_platform})
                          </div>
                        </div>
                        {ord.rebrand_logo_data && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <img
                              src={ord.rebrand_logo_data}
                              alt={ord.rebrand_brand_name}
                              style={{ height: '56px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)' }}
                            />
                            <a
                              href={ord.rebrand_logo_data}
                              download={ord.rebrand_logo_name || `${ord.id}-logo.png`}
                              className="btn-glass"
                              style={{ padding: '7px 12px', fontSize: '12px' }}
                            >
                              <Download size={14} /> Logo
                            </a>
                          </div>
                        )}
                      </div>
                    )}

                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(170px, 100%), 1fr))',
                        gap: '10px',
                        alignItems: 'center',
                      }}
                    >
                      <select
                        value={statusDraft[ord.id] || ord.status}
                        onChange={(e) =>
                          setStatusDraft((prev) => ({ ...prev, [ord.id]: e.target.value }))
                        }
                        className="portal-input"
                      >
                        <option value="pending">Order: Pending</option>
                        <option value="pending_verification">Order: Pending Verification</option>
                        <option value="confirmed">Order: Confirmed</option>
                        <option value="paid">Order: Paid</option>
                        <option value="active">Order: Active</option>
                        <option value="delivered">Order: Delivered</option>
                        <option value="cancelled">Order: Cancelled</option>
                      </select>

                      <select
                        value={paymentStatusDraft[ord.id] || ord.payment_status || 'unpaid'}
                        onChange={(e) =>
                          setPaymentStatusDraft((prev) => ({ ...prev, [ord.id]: e.target.value }))
                        }
                        className="portal-input"
                      >
                        <option value="unpaid">Payment: Unpaid</option>
                        <option value="proof_submitted">Payment: Proof Submitted</option>
                        <option value="verified">Payment: Verified</option>
                        <option value="rejected">Payment: Rejected</option>
                      </select>

                      <input
                        type="text"
                        value={notesDraft[ord.id] ?? ''}
                        onChange={(e) =>
                          setNotesDraft((prev) => ({ ...prev, [ord.id]: e.target.value }))
                        }
                        placeholder="Delivery credentials / note..."
                        className="portal-input"
                      />

                      <button
                        type="button"
                        disabled={savingOrderId === ord.id}
                        onClick={() => handleSaveOrder(ord.id)}
                        className="btn-brand-pill"
                        style={{ padding: '9px 16px', fontSize: '13px' }}
                      >
                        {savingOrderId === ord.id ? 'Saving...' : 'Update Order'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Quotes */}
        {tab === 'quotes' && (
          <div className="bento-card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Structured Quote Requests</h2>
            {quotes.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>No quote requests submitted yet.</p>
            ) : (
              <div style={{ display: 'grid', gap: '14px' }}>
                {quotes.map((q) => (
                  <div key={q.id} className="server-card" style={{ display: 'grid', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                      <div>
                        <strong style={{ color: 'var(--accent-bright)' }}>{q.id}</strong> —{' '}
                        <strong>{q.category}</strong>
                      </div>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {new Date(q.created_at).toLocaleString()}
                      </span>
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {q.customer_name} ({q.customer_email}) • Contact: {q.contact_handle || '—'} •
                      Budget: {q.budget || '—'} • Timeline: {q.timeline || '—'}
                    </div>
                    <div style={{ fontSize: '13px' }}>{q.requirements}</div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(170px, 100%), 1fr))',
                        gap: '10px',
                      }}
                    >
                      <select
                        className="portal-input"
                        value={quoteStatusDraft[q.id] || q.status}
                        onChange={(e) =>
                          setQuoteStatusDraft((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                      >
                        <option value="pending">Pending</option>
                        <option value="new">New</option>
                        <option value="reviewing">Reviewing</option>
                        <option value="quoted">Quoted</option>
                        <option value="accepted">Accepted</option>
                        <option value="closed">Closed</option>
                      </select>
                      <input
                        type="text"
                        className="portal-input"
                        placeholder="Quoted amount (e.g. $450)"
                        value={quoteAmountDraft[q.id] ?? ''}
                        onChange={(e) =>
                          setQuoteAmountDraft((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                      />
                      <input
                        type="text"
                        className="portal-input"
                        placeholder="Proposal response for client..."
                        value={quoteRespDraft[q.id] ?? ''}
                        onChange={(e) =>
                          setQuoteRespDraft((prev) => ({ ...prev, [q.id]: e.target.value }))
                        }
                      />
                      <button
                        type="button"
                        disabled={savingQuoteId === q.id}
                        onClick={() => handleSaveQuote(q.id)}
                        className="btn-brand-pill"
                        style={{ padding: '9px 14px', fontSize: '13px' }}
                      >
                        {savingQuoteId === q.id ? 'Saving...' : 'Send Quote Reply'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 4: Reseller Applications */}
        {tab === 'resellers' && (
          <div className="bento-card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Partner Reseller Applications</h2>
            {resellers.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>No reseller applications yet.</p>
            ) : (
              <div style={{ display: 'grid', gap: '14px' }}>
                {resellers.map((r) => (
                  <div key={r.id} className="server-card" style={{ display: 'grid', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                      <div>
                        <strong style={{ color: 'var(--accent-bright)' }}>{r.id}</strong> —{' '}
                        <strong>{r.applicant_name}</strong> ({r.applicant_email})
                      </div>
                      <span className={r.status === 'approved' ? 'pill-badge-emerald' : 'pill-badge-brand'}>
                        {r.status.toUpperCase()}
                      </span>
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      WhatsApp: {r.whatsapp || '—'} • Telegram: {r.telegram || '—'} • Country:{' '}
                      {r.country || '—'} • Expected Volume: {r.expected_volume} • Experience:{' '}
                      {r.experience}
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'center' }}>
                      <input
                        type="text"
                        className="portal-input"
                        style={{ flex: '1 1 220px' }}
                        placeholder="Admin note for partner..."
                        value={resellerNoteDraft[r.id] ?? ''}
                        onChange={(e) =>
                          setResellerNoteDraft((prev) => ({ ...prev, [r.id]: e.target.value }))
                        }
                      />
                      <button
                        type="button"
                        disabled={savingResellerId === r.id}
                        onClick={() => handleUpdateReseller(r.id, 'approved')}
                        className="btn-brand-pill"
                        style={{ padding: '8px 14px', fontSize: '12.5px' }}
                      >
                        Approve Reseller
                      </button>
                      <button
                        type="button"
                        disabled={savingResellerId === r.id}
                        onClick={() => handleUpdateReseller(r.id, 'rejected')}
                        className="btn-glass"
                        style={{ padding: '8px 14px', fontSize: '12.5px' }}
                      >
                        Reject
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 5: Support Tickets */}
        {tab === 'tickets' && (
          <div className="bento-card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Support Tickets</h2>
            {tickets.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>No support tickets submitted yet.</p>
            ) : (
              <div style={{ display: 'grid', gap: '14px' }}>
                {tickets.map((t) => (
                  <div key={t.id} className="server-card" style={{ display: 'grid', gap: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                      <div>
                        <strong style={{ color: 'var(--accent-bright)' }}>{t.id}</strong> —{' '}
                        <strong>{t.subject}</strong>
                      </div>
                      <span className="pill-badge-brand">{t.category || 'Technical Support'}</span>
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {t.customer_name} ({t.customer_email})
                    </div>
                    <div style={{ fontSize: '13px' }}>{t.message}</div>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(180px, 100%), 1fr))',
                        gap: '10px',
                      }}
                    >
                      <select
                        className="portal-input"
                        value={ticketStatusDraft[t.id] || t.status}
                        onChange={(e) =>
                          setTicketStatusDraft((prev) => ({ ...prev, [t.id]: e.target.value }))
                        }
                      >
                        <option value="open">Open</option>
                        <option value="in_progress">In Progress</option>
                        <option value="resolved">Resolved</option>
                        <option value="closed">Closed</option>
                      </select>
                      <input
                        type="text"
                        className="portal-input"
                        placeholder="Write support reply..."
                        value={ticketReplyDraft[t.id] ?? ''}
                        onChange={(e) =>
                          setTicketReplyDraft((prev) => ({ ...prev, [t.id]: e.target.value }))
                        }
                      />
                      <button
                        type="button"
                        disabled={savingTicketId === t.id}
                        onClick={() => handleSaveTicket(t.id)}
                        className="btn-brand-pill"
                        style={{ padding: '9px 14px', fontSize: '13px' }}
                      >
                        {savingTicketId === t.id ? 'Saving...' : 'Update Ticket'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 6: Panels Stock & Live Pricing */}
        {tab === 'settings' && (
          <div className="bento-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', marginBottom: '18px' }}>
              <div>
                <h2 style={{ fontSize: '20px' }}>Reseller Panel Stock &amp; Service Prices</h2>
                <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Changes update the public website immediately.
                </p>
              </div>
              <button type="button" onClick={handleSaveSettings} className="btn-brand-pill">
                Save Live Settings
              </button>
            </div>

            {settingsSaved && (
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
                {settingsSaved}
              </div>
            )}

            <h3 style={{ fontSize: '16px', marginBottom: '10px', color: 'var(--accent-bright)' }}>
              14 Reseller Panels Availability
            </h3>
            <div className="grid-auto-220" style={{ marginBottom: '24px' }}>
              {ALL_PANEL_ITEMS.map((panel) => {
                const current = settings.panel_availability[panel.name] || 'in_stock';
                return (
                  <div key={panel.name} className="server-card" style={{ padding: '12px' }}>
                    <div style={{ fontWeight: 700, marginBottom: '8px' }}>{panel.name}</div>
                    <select
                      value={current}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          panel_availability: {
                            ...prev.panel_availability,
                            [panel.name]: e.target.value as 'in_stock' | 'limited' | 'out_of_stock',
                          },
                        }))
                      }
                      className="portal-input"
                    >
                      <option value="in_stock">In Stock</option>
                      <option value="limited">Limited Stock</option>
                      <option value="out_of_stock">Out of Stock</option>
                    </select>
                  </div>
                );
              })}
            </div>

            <h3 style={{ fontSize: '16px', marginBottom: '10px', color: 'var(--accent-bright)' }}>
              Service Display Prices
            </h3>
            <div className="grid-auto-220">
              {Object.entries(settings.service_prices).map(([key, val]) => (
                <div key={key} className="server-card" style={{ padding: '12px' }}>
                  <div style={{ fontSize: '11.5px', color: 'var(--text-muted)', marginBottom: '6px' }}>
                    {key}
                  </div>
                  <input
                    type="text"
                    value={val}
                    onChange={(e) =>
                      setSettings((prev) => ({
                        ...prev,
                        service_prices: {
                          ...prev.service_prices,
                          [key]: e.target.value,
                        },
                      }))
                    }
                    className="portal-input"
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 7: Audit Log */}
        {tab === 'audit' && (
          <div className="bento-card" style={{ padding: '24px' }}>
            <h2 style={{ fontSize: '20px', marginBottom: '16px' }}>Admin Operations Audit Log</h2>
            {auditLogs.length === 0 ? (
              <p style={{ color: 'var(--text-secondary)' }}>No admin actions logged yet.</p>
            ) : (
              <div style={{ display: 'grid', gap: '8px' }}>
                {auditLogs.map((log) => (
                  <div
                    key={log.id}
                    className="server-card"
                    style={{
                      padding: '10px 14px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      flexWrap: 'wrap',
                      gap: '8px',
                      fontSize: '13px',
                    }}
                  >
                    <div>
                      <strong style={{ color: 'var(--accent-bright)' }}>{log.action}</strong> on{' '}
                      <code>{log.target_id}</code> by {log.actor_email}
                      {log.details ? ` — ${log.details}` : ''}
                    </div>
                    <div style={{ fontSize: '11.5px', color: 'var(--text-muted)' }}>
                      {new Date(log.created_at).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
