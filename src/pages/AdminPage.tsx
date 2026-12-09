import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Download, LogOut, MessageCircle, Package, Send, Settings, Users } from 'lucide-react';
import { AuthUser, CatalogSettings, formatRoleLabel, useAuth } from '../context/AuthContext';
import { OrderRecord } from './PortalPage';
import { ALL_PANEL_ITEMS } from '../data/siteData';

interface AdminUserRow extends AuthUser {
  order_count: number;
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

  const [tab, setTab] = useState<'users' | 'orders' | 'settings'>('users');
  const [users, setUsers] = useState<AdminUserRow[]>([]);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [settings, setSettings] = useState<CatalogSettings>({
    panel_availability: {},
    service_prices: {},
  });

  const [userSearch, setUserSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [savingOrderId, setSavingOrderId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [statusDraft, setStatusDraft] = useState<Record<string, string>>({});
  const [settingsSaved, setSettingsSaved] = useState('');

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login', { replace: true });
    }
  }, [loading, user, navigate]);

  const loadAdminData = useCallback(async () => {
    if (!user || user.role !== 'admin') return;
    const [uRes, oRes, sRes] = await Promise.all([
      apiRequest<{ users: AdminUserRow[] }>('/api/admin/users'),
      apiRequest<{ orders: OrderRecord[] }>('/api/admin/orders'),
      apiRequest<CatalogSettings>('/api/admin/settings'),
    ]);
    setUsers(uRes.users || []);
    setOrders(oRes.orders || []);
    setSettings(sRes);

    const nDraft: Record<string, string> = {};
    const sDraft: Record<string, string> = {};
    for (const o of oRes.orders || []) {
      nDraft[o.id] = o.admin_notes || '';
      sDraft[o.id] = o.status;
    }
    setNotesDraft(nDraft);
    setStatusDraft(sDraft);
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
          admin_notes: notesDraft[orderId],
        }),
      });
      await loadAdminData();
    } finally {
      setSavingOrderId(null);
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
  const resellerCount = nonAdminUsers.filter((u) => u.role === 'reseller').length;
  const pendingOrders = orders.filter((o) => o.status === 'pending').length;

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
            <span className="eyebrow-label">✦ ADMIN CONTROL PANEL</span>
            <h1 style={{ fontSize: 'clamp(24px, 3vw, 32px)', marginTop: '6px' }}>
              Famous Media Technologies — Admin
            </h1>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)' }}>
              View every registered user/reseller, inspect WhatsApp &amp; Telegram info, manage
              orders &amp; uploaded rebrand logos, and toggle panel stock.
            </p>
          </div>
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
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>TOTAL ORDERS</div>
            <div style={{ fontSize: '28px', fontWeight: 800 }}>{orders.length}</div>
          </div>
          <div className="bento-card" style={{ padding: '18px' }}>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>PENDING REVIEW</div>
            <div style={{ fontSize: '28px', fontWeight: 800, color: 'var(--gold)' }}>
              {pendingOrders}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '20px' }}>
          <button
            type="button"
            onClick={() => setTab('users')}
            className={tab === 'users' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Users size={15} /> Users &amp; Resellers ({users.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={tab === 'orders' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Package size={15} /> Orders &amp; Logos ({orders.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('settings')}
            className={tab === 'settings' ? 'btn-brand-pill' : 'btn-glass'}
          >
            <Settings size={15} /> Panels &amp; Prices
          </button>
        </div>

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
                style={{
                  flex: '1 1 240px',
                  maxWidth: '380px',
                  background: 'rgba(226, 232, 240, 0.05)',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  color: '#FFFFFF',
                  fontSize: '13.5px',
                }}
              />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                style={{
                  background: '#0B111E',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '10px',
                  padding: '10px 14px',
                  color: '#FFFFFF',
                  fontSize: '13.5px',
                }}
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
                          <span
                            style={{
                              padding: '3px 9px',
                              borderRadius: '999px',
                              background: 'rgba(14, 165, 233, 0.16)',
                              border: '1px solid rgba(56, 189, 248, 0.35)',
                              fontSize: '11.5px',
                              fontWeight: 600,
                              whiteSpace: 'nowrap',
                            }}
                          >
                            {formatRoleLabel(u.role)}
                          </span>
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
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Orders & Rebrand Uploads */}
        {tab === 'orders' && (
          <div className="bento-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <h2 style={{ fontSize: '20px' }}>All Orders, Enquiries &amp; Rebrand Uploads</h2>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                style={{
                  background: '#0B111E',
                  border: '1px solid rgba(148, 163, 184, 0.2)',
                  borderRadius: '10px',
                  padding: '8px 12px',
                  color: '#FFFFFF',
                  fontSize: '13px',
                }}
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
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
                        gridTemplateColumns: 'repeat(auto-fit, minmax(min(200px, 100%), 1fr))',
                        gap: '10px',
                        alignItems: 'center',
                      }}
                    >
                      <select
                        value={statusDraft[ord.id] || ord.status}
                        onChange={(e) =>
                          setStatusDraft((prev) => ({ ...prev, [ord.id]: e.target.value }))
                        }
                        style={{
                          background: '#0B111E',
                          border: '1px solid rgba(148, 163, 184, 0.2)',
                          borderRadius: '10px',
                          padding: '9px 12px',
                          color: '#FFFFFF',
                          fontSize: '13px',
                        }}
                      >
                        <option value="pending">Pending</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="paid">Paid</option>
                        <option value="active">Active</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>

                      <input
                        type="text"
                        value={notesDraft[ord.id] ?? ''}
                        onChange={(e) =>
                          setNotesDraft((prev) => ({ ...prev, [ord.id]: e.target.value }))
                        }
                        placeholder="Delivery credentials / admin note for customer..."
                        style={{
                          background: 'rgba(226, 232, 240, 0.05)',
                          border: '1px solid rgba(148, 163, 184, 0.2)',
                          borderRadius: '10px',
                          padding: '9px 12px',
                          color: '#FFFFFF',
                          fontSize: '13px',
                        }}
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

        {/* Tab 3: Panels Stock & Live Pricing */}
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
                const status = settings.panel_availability[panel.name] || 'in_stock';
                return (
                  <div
                    key={panel.name}
                    className="server-card"
                    style={{ padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}
                  >
                    <span style={{ fontWeight: 700, fontSize: '14px' }}>{panel.name}</span>
                    <select
                      value={status}
                      onChange={(e) =>
                        setSettings((prev) => ({
                          ...prev,
                          panel_availability: {
                            ...prev.panel_availability,
                            [panel.name]: e.target.value as 'in_stock' | 'limited' | 'out_of_stock',
                          },
                        }))
                      }
                      style={{
                        background: '#0B111E',
                        border: '1px solid rgba(148, 163, 184, 0.2)',
                        borderRadius: '8px',
                        padding: '6px 8px',
                        color: '#FFFFFF',
                        fontSize: '12px',
                      }}
                    >
                      <option value="in_stock">In Stock</option>
                      <option value="limited">Limited</option>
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
                    style={{
                      width: '100%',
                      background: 'rgba(226, 232, 240, 0.05)',
                      border: '1px solid rgba(148, 163, 184, 0.2)',
                      borderRadius: '8px',
                      padding: '8px 10px',
                      color: '#FFFFFF',
                      fontSize: '13.5px',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
