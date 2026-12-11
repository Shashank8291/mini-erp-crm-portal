'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { authApi } from '@/lib/api-client';
import LogoIcon from '@/components/ui/LogoIcon';
import StudioBackdrop from '@/components/visuals/StudioBackdrop';
import {
  WaxEnvelopeIcon,
  BrassPadlockIcon,
  ArrowTicketIcon,
  RubberStampIcon,
  AlertBeaconIcon,
  SpinnerGaugeIcon,
  BlueprintDeskIcon,
  CrateStampIcon,
  InvoiceClipboardIcon,
} from '@/components/icons/BespokeIcons';

export default function LoginView() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await authApi.login(email, password);
      if (res.data.success) {
        login(res.data.data.token, res.data.data.user);
        router.push('/dashboard');
      }
    } catch (err: any) {
      const msg =
        err.response?.data?.message ||
        (err.response?.status
          ? `Server Error (${err.response.status}). Please try again.`
          : err.message || 'Login failed. Please check network connection.');
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const testCredentials = [
    { role: 'Admin', email: 'admin@erp.com', password: 'Admin@123', badgeColor: 'badge-confirmed' },
    { role: 'Sales', email: 'sales@erp.com', password: 'Sales@123', badgeColor: 'badge-lead' },
    { role: 'Warehouse', email: 'warehouse@erp.com', password: 'Warehouse@123', badgeColor: 'badge-distributor' },
    { role: 'Accounts', email: 'accounts@erp.com', password: 'Accounts@123', badgeColor: 'badge-retail' },
  ];

  return (
    <>
      <StudioBackdrop />
      <div className="login-page">
        <div className="login-studio-frame">
          {/* Left Architectural Brand Panel */}
          <div className="login-brand-panel">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <LogoIcon size={44} inverted />
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
                    NexusERP
                  </div>
                  <div style={{ fontSize: '0.72rem', opacity: 0.72, letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    Operations Studio
                  </div>
                </div>
              </div>

              <h2>Precision control for wholesale &amp; distribution teams.</h2>
              <p>
                Unified client CRM, live SKU warehouse ledger, and transactional order fulfillment built around role clarity.
              </p>

              <div className="login-feature-list">
                <div className="login-feature-item">
                  <BlueprintDeskIcon size={18} />
                  <span>Executive KPI &amp; fulfillment overview</span>
                </div>
                <div className="login-feature-item">
                  <CrateStampIcon size={18} />
                  <span>Atomic stock ledger &amp; reorder alerts</span>
                </div>
                <div className="login-feature-item">
                  <InvoiceClipboardIcon size={18} />
                  <span>Point-in-time price snapshot invoicing</span>
                </div>
              </div>
            </div>

            <div style={{ fontSize: '0.75rem', opacity: 0.65, marginTop: 32 }}>
              65 B2B Accounts • 80 Catalog SKUs • 150 Sales Orders
            </div>
          </div>

          {/* Right Sign-In Form Surface */}
          <div className="login-card">
            <div className="login-header">
              <h1>Sign in to workspace</h1>
              <p>Enter your credentials or select a pre-configured role profile below.</p>
            </div>

            {error && (
              <div className="login-error">
                <AlertBeaconIcon size={18} style={{ flexShrink: 0 }} />
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="login-email">
                  Email Address
                </label>
                <div className="search-input-wrapper" style={{ minWidth: 'unset' }}>
                  <span className="search-icon">
                    <WaxEnvelopeIcon size={17} />
                  </span>
                  <input
                    id="login-email"
                    type="email"
                    className="form-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    required
                    autoFocus
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="login-password">
                  Password
                </label>
                <div className="search-input-wrapper" style={{ minWidth: 'unset' }}>
                  <span className="search-icon">
                    <BrassPadlockIcon size={17} />
                  </span>
                  <input
                    id="login-password"
                    type="password"
                    className="form-input"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn btn-primary login-btn"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <SpinnerGaugeIcon size={16} className="spinner" style={{ border: 'none' }} />
                    Signing in...
                  </>
                ) : (
                  <>
                    Enter Workspace <ArrowTicketIcon size={16} />
                  </>
                )}
              </button>
            </form>

            <div className="test-accounts-section">
              <div className="test-accounts-title">
                <RubberStampIcon size={15} />
                <span>One-Click Role Profiles</span>
              </div>
              <div className="test-accounts-grid">
                {testCredentials.map((cred) => (
                  <button
                    key={cred.role}
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ justifyContent: 'space-between', padding: '9px 12px', borderRadius: '12px' }}
                    onClick={() => {
                      setEmail(cred.email);
                      setPassword(cred.password);
                    }}
                  >
                    <span>{cred.role}</span>
                    <span className={`badge ${cred.badgeColor}`} style={{ padding: '2px 8px', fontSize: '0.68rem' }}>
                      Demo
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
