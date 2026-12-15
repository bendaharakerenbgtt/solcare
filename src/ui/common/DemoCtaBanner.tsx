import React from 'react';
import { IS_DEMO_MODE, getSalesWhatsappUrl, resetDemoStorage } from '../../lib/demoConfig';
import { WhatsAppIcon } from './Icons';

interface DemoCtaBannerProps {
  variant?: 'public' | 'sidebar' | 'mobile-admin';
}

export const DemoCtaBanner: React.FC<DemoCtaBannerProps> = ({ variant = 'public' }) => {
  if (!IS_DEMO_MODE) return null;

  const handleReset = () => {
    if (window.confirm('Reset seluruh data demo kembali ke kondisi awal?')) {
      resetDemoStorage();
    }
  };

  if (variant === 'sidebar') {
    return (
      <div
        style={{
          marginTop: '12px',
          padding: '12px',
          borderRadius: '12px',
          background: 'linear-gradient(135deg, #001b3a 0%, #0f2f57 100%)',
          color: '#ffffff',
          border: '1px solid rgba(255,255,255,0.12)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '6px' }}>
          <span
            style={{
              fontSize: '0.66rem',
              fontWeight: 800,
              letterSpacing: '0.06em',
              background: '#bf2f3b',
              color: '#ffffff',
              padding: '2px 7px',
              borderRadius: '999px',
            }}
          >
            MODE DEMO
          </span>
          <button
            type="button"
            onClick={handleReset}
            style={{
              background: 'transparent',
              border: 'none',
              color: '#cbd5e1',
              fontSize: '0.72rem',
              textDecoration: 'underline',
              cursor: 'pointer',
              padding: 0,
            }}
          >
            Reset Demo
          </button>
        </div>
        <p style={{ margin: '0 0 10px', fontSize: '0.78rem', lineHeight: 1.4, color: '#e2e8f0' }}>
          Bayar sekali, pakai selamanya tanpa biaya bulanan. Data masuk Google Sheets Anda sendiri.
        </p>
        <a
          href={getSalesWhatsappUrl('dashboard')}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px',
            width: '100%',
            padding: '8px 10px',
            borderRadius: '8px',
            background: '#16a34a',
            color: '#ffffff',
            fontWeight: 700,
            fontSize: '0.8rem',
            textDecoration: 'none',
          }}
        >
          <WhatsAppIcon size={15} color="#ffffff" />
          Order via WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div
      style={{
        background: '#001b3a',
        color: '#ffffff',
        borderBottom: '1px solid rgba(255,255,255,0.12)',
        padding: '7px 14px',
        fontSize: '0.8rem',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '10px',
          flexWrap: 'wrap',
          padding: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <span
            style={{
              background: '#bf2f3b',
              color: '#ffffff',
              fontSize: '0.68rem',
              fontWeight: 800,
              padding: '2px 8px',
              borderRadius: '999px',
              letterSpacing: '0.05em',
            }}
          >
            MODE DEMO
          </span>
          <span style={{ color: '#e2e8f0' }}>
            Bayar sekali (tanpa biaya bulanan) · Data 100% di Google Sheets Anda sendiri
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            onClick={handleReset}
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#e2e8f0',
              fontSize: '0.75rem',
              fontWeight: 600,
              padding: '4px 10px',
              borderRadius: '999px',
              cursor: 'pointer',
            }}
          >
            Reset Demo
          </button>
          <a
            href={getSalesWhatsappUrl(variant === 'mobile-admin' ? 'dashboard' : 'public')}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
              background: '#16a34a',
              color: '#ffffff',
              fontSize: '0.76rem',
              fontWeight: 700,
              padding: '5px 12px',
              borderRadius: '999px',
              textDecoration: 'none',
            }}
          >
            <WhatsAppIcon size={14} color="#ffffff" />
            Order via WA
          </a>
        </div>
      </div>
    </div>
  );
};
