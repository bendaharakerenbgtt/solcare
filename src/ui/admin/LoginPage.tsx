import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { ArrowLeftIcon, ArrowRightIcon } from '../common/Icons';
import { useAuth } from '../../auth/AuthContext';
import { repo } from '../../data';
import {
  BRAND_LOGO,
  BRAND_NAME,
  DEMO_ADMIN_EMAIL,
  DEMO_ADMIN_PASS,
  IS_DEMO_MODE,
  getSalesWhatsappUrl,
} from '../../lib/demoConfig';

export const LoginPage: React.FC = () => {
  const { user, needsSetup, signIn, setupFirstAdmin } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (needsSetup) {
        await setupFirstAdmin({ name, email, password });
      } else {
        await signIn(email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Login gagal');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = async () => {
    setDemoLoading(true);
    setError(null);
    try {
      if (repo.quickDemoLogin) {
        await repo.quickDemoLogin();
        window.location.reload();
        return;
      }
      await signIn(DEMO_ADMIN_EMAIL, DEMO_ADMIN_PASS);
    } catch {
      try {
        await setupFirstAdmin({
          name: 'Admin Demo KasirCuci',
          email: DEMO_ADMIN_EMAIL,
          password: DEMO_ADMIN_PASS,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Login cepat demo gagal');
      }
    } finally {
      setDemoLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="card auth-card">
        <div style={{ textAlign: 'center', marginBottom: '18px' }}>
          <div className="brand-mark" style={{ margin: '0 auto 12px', width: '56px', height: '56px', borderRadius: '14px', overflow: 'hidden' }}>
            <img src={BRAND_LOGO} alt={`Logo ${BRAND_NAME}`} />
          </div>
          <h2 style={{ fontSize: '1.55rem', marginBottom: '4px' }}>
            {needsSetup ? 'Inisialisasi Akun Admin' : IS_DEMO_MODE ? `Demo Kasir ${BRAND_NAME}` : 'Login Admin'}
          </h2>
          <p className="small muted" style={{ margin: 0 }}>
            {needsSetup
              ? 'Belum ada akun terdaftar. Daftarkan akun Administrator pertama Anda.'
              : IS_DEMO_MODE
                ? 'Masuk untuk mencoba dashboard kasir, antrean, kalender & laporan bisnis.'
                : 'Masuk untuk mengelola pesanan, antrean, dan laporan usaha.'}
          </p>
        </div>

        {IS_DEMO_MODE && (
          <div
            style={{
              marginBottom: '18px',
              padding: '12px',
              borderRadius: '12px',
              background: '#f8fafc',
              border: '1px solid #cbd5e1',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.76rem', fontWeight: 700, color: '#001b3a', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Coba Langsung Tanpa Daftar
              </span>
              <span style={{ fontSize: '0.72rem', background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: '12px', fontWeight: 700 }}>
                1-Klik Akses
              </span>
            </div>

            <button
              type="button"
              onClick={handleQuickDemo}
              disabled={loading || demoLoading}
              style={{
                width: '100%',
                height: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                background: '#001b3a',
                color: '#ffffff',
                border: 'none',
                borderRadius: '8px',
                fontSize: '0.92rem',
                fontWeight: 700,
                cursor: loading || demoLoading ? 'not-allowed' : 'pointer',
                boxShadow: '0 2px 6px rgba(0, 27, 58, 0.2)',
              }}
            >
              {demoLoading ? (
                'Menyiapkan Sesi Demo…'
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                  </svg>
                  <span>Masuk Demo Kasir (1-Klik)</span>
                </>
              )}
            </button>
            <p className="small muted" style={{ fontSize: '0.73rem', textAlign: 'center', marginTop: '6px', marginBottom: 0 }}>
              Langsung masuk sebagai Admin Demo ({DEMO_ADMIN_EMAIL}).
            </p>
          </div>
        )}

        {error && (
          <div className="alert error" style={{ marginBottom: '16px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="stack">
          {needsSetup && (
            <label className="field">
              <span>Nama Lengkap *</span>
              <input
                type="text"
                placeholder="Misal: Budi Santoso"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </label>
          )}

          <label className="field">
            <span>Email / Username *</span>
            <input
              type="text"
              name="email"
              autoComplete="username"
              spellCheck={false}
              placeholder={IS_DEMO_MODE ? DEMO_ADMIN_EMAIL : 'admin@toko.id'}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>

          <label className="field">
            <span>Password *</span>
            <input
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="Minimal 8 karakter"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <button type="submit" className={IS_DEMO_MODE ? 'btn secondary' : 'btn primary'} disabled={loading || demoLoading} style={{ marginTop: '4px', height: '42px', fontSize: '0.92rem' }}>
            {loading ? 'Memproses…' : needsSetup ? 'Buat Akun Administrator' : IS_DEMO_MODE ? 'Masuk Manual' : 'Masuk'}
          </button>
        </form>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginTop: '18px', paddingTop: '12px', borderTop: '1px solid var(--line)' }}>
          <Link
            to="/"
            className="small muted"
            style={{
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '6px 12px',
              borderRadius: '9px',
              background: '#f8fafc',
              border: '1px solid #e2e8f0',
              color: '#001b3a',
              fontWeight: 700,
            }}
          >
            <ArrowLeftIcon size={14} color="#001b3a" />
            <span>Website Pelanggan</span>
          </Link>
          {IS_DEMO_MODE && (
            <a
              href={getSalesWhatsappUrl('login')}
              target="_blank"
              rel="noopener noreferrer"
              className="small"
              style={{
                color: '#15803d',
                fontWeight: 700,
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px 12px',
                borderRadius: '9px',
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
              }}
            >
              <span>Order via WhatsApp</span>
              <ArrowRightIcon size={13} color="#15803d" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
};
