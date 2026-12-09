import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Lock, Send, User } from 'lucide-react';
import { AccountRole, useAuth } from '../context/AuthContext';
import { SUPPORTED_DEVICES } from '../data/siteData';

export const AuthPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>(
    location.pathname === '/register' ? 'register' : 'login'
  );

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<Exclude<AccountRole, 'admin'>>('user');
  const [whatsapp, setWhatsapp] = useState('');
  const [telegram, setTelegram] = useState('');
  const [country, setCountry] = useState('');
  const [device, setDevice] = useState('Amazon Firestick');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setMode(location.pathname === '/register' ? 'register' : 'login');
  }, [location.pathname]);

  useEffect(() => {
    if (user) {
      navigate(user.role === 'admin' ? '/admin' : '/portal', { replace: true });
    }
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        const loggedIn = await login(email, password);
        navigate(loggedIn.role === 'admin' ? '/admin' : '/portal', { replace: true });
      } else {
        const created = await register({
          name,
          email,
          password,
          role,
          whatsapp,
          telegram,
          country,
          device,
        });
        navigate(created.role === 'admin' ? '/admin' : '/portal', { replace: true });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-section">
      <div className="container-shell" style={{ maxWidth: '580px' }}>
        <div className="bento-card" style={{ padding: '32px' }}>
          <div style={{ textAlign: 'center', marginBottom: '22px' }}>
            <img
              src="/images/fmt-logo.jpg"
              alt="Famous Media Technologies"
              className="logo-circle-nav"
              style={{ margin: '0 auto 12px', width: '64px', height: '64px' }}
            />
            <span className="eyebrow-label">✦ CLIENT &amp; RESELLER PORTAL</span>
            <h1 style={{ fontSize: '28px', fontWeight: 700, marginTop: '8px' }}>
              {mode === 'login' ? 'Sign In With Email' : 'Create Your Account'}
            </h1>
            <p style={{ fontSize: '13.5px', color: 'var(--text-secondary)', marginTop: '6px' }}>
              {mode === 'login'
                ? 'Access your orders, delivery credentials, profile, or admin dashboard.'
                : 'Register as a Streaming User, Reseller, App Brand Client, or Academy Student.'}
            </p>
          </div>

          {/* Mode Toggle */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: '8px',
              marginBottom: '22px',
              background: 'rgba(226, 232, 240, 0.04)',
              padding: '5px',
              borderRadius: '12px',
              border: '1px solid var(--border-default)',
            }}
          >
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError('');
              }}
              style={{
                padding: '10px',
                borderRadius: '9px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '13.5px',
                color: '#FFFFFF',
                background:
                  mode === 'login'
                    ? 'linear-gradient(135deg, var(--accent-deep) 0%, var(--accent) 100%)'
                    : 'transparent',
              }}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError('');
              }}
              style={{
                padding: '10px',
                borderRadius: '9px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 700,
                fontSize: '13.5px',
                color: '#FFFFFF',
                background:
                  mode === 'register'
                    ? 'linear-gradient(135deg, var(--accent-deep) 0%, var(--accent) 100%)'
                    : 'transparent',
              }}
            >
              Register
            </button>
          </div>

          {error && (
            <div
              style={{
                marginBottom: '16px',
                padding: '12px 14px',
                borderRadius: '10px',
                background: 'rgba(239, 68, 68, 0.14)',
                border: '1px solid rgba(239, 68, 68, 0.4)',
                color: '#FCA5A5',
                fontSize: '13px',
              }}
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {mode === 'register' && (
              <>
                <div>
                  <label style={labelStyle}>Full Name / Business Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe or StreamHub"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label style={labelStyle}>Account Type (Who are you joining as?) *</label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as Exclude<AccountRole, 'admin'>)}
                    style={{ ...inputStyle, background: '#0B111E' }}
                  >
                    <option value="user">Streaming User (Subscriptions)</option>
                    <option value="reseller">Reseller (Panels &amp; Restream)</option>
                    <option value="app_client">App Brand Client (Rebrand / Custom TV App)</option>
                    <option value="academy_student">Academy Student (Rebrand Course)</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label style={labelStyle}>Email Address *</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Password *</label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                style={inputStyle}
              />
            </div>

            {mode === 'register' && (
              <>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))',
                    gap: '12px',
                  }}
                >
                  <div>
                    <label style={labelStyle}>WhatsApp Number *</label>
                    <input
                      type="text"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+1 555 123 4567"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Telegram Username *</label>
                    <input
                      type="text"
                      value={telegram}
                      onChange={(e) => setTelegram(e.target.value)}
                      placeholder="@yourusername"
                      style={inputStyle}
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(210px, 100%), 1fr))',
                    gap: '12px',
                  }}
                >
                  <div>
                    <label style={labelStyle}>Country / Region</label>
                    <input
                      type="text"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                      placeholder="e.g. UK, USA, Nigeria"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Primary Device</label>
                    <select
                      value={device}
                      onChange={(e) => setDevice(e.target.value)}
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
                </div>
              </>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="btn-brand-pill"
              style={{ width: '100%', marginTop: '6px' }}
            >
              {mode === 'login' ? <Lock size={15} /> : <User size={15} />}
              <span>
                {submitting
                  ? 'Please wait...'
                  : mode === 'login'
                    ? 'Sign In to Portal'
                    : 'Create Account & Enter Portal'}
              </span>
            </button>
          </form>

          <div
            style={{
              marginTop: '18px',
              paddingTop: '14px',
              borderTop: '1px solid var(--border-subtle)',
              fontSize: '12px',
              color: 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
            }}
          >
            <Send size={13} className="text-brand" />
            <span>Need help? Message @Phamouxetv on Telegram or WhatsApp.</span>
          </div>
        </div>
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
