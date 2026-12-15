export const BRAND_NAME = 'KasirCuci';
export const BRAND_SHORT = 'KasirCuci';
export const BRAND_SUBTITLE = 'Sistem Kasir & Lacak Pesanan Usaha Cuci';
export const BRAND_TAGLINE =
  'Sistem Kasir & Pelacakan Pesanan untuk Laundry, Cuci Sepatu, Tas, Helm & Karpet';
export const BRAND_SLOGAN_LEFT = 'KELOLA USAHA CUCI LEBIH';
export const BRAND_SLOGAN_STRIKE = 'RIBET';
export const BRAND_SLOGAN_ACCENT = 'RAPI';

export const BRAND_LOGO = `${import.meta.env.BASE_URL}kasircuci-logo.svg`;

const rawDemoMode = (import.meta.env.VITE_DEMO_MODE || '').trim().toLowerCase();
const hasGoogleScript = Boolean((import.meta.env.VITE_GOOGLE_SCRIPT_URL || '').trim());
const isForcedLocal = (import.meta.env.VITE_DATA_MODE || '').trim().toLowerCase() === 'local';

export const IS_DEMO_MODE =
  rawDemoMode === 'true'
    ? true
    : rawDemoMode === 'false'
      ? false
      : isForcedLocal || !hasGoogleScript;

export const DEMO_ADMIN_EMAIL = 'demo@kasircuci.id';
export const DEMO_ADMIN_PASS = 'demo12345';

export const SALES_WHATSAPP = import.meta.env.VITE_SALES_WHATSAPP || '6285972535329';

export const DEMO_TRACK_CODES: Array<{ code: string; label: string }> = [
  { code: '7K3QX9MPRA', label: 'Proses Cuci' },
  { code: '5MDPE73KZ6', label: 'Siap Ambil' },
  { code: '8N4RY2WVCB', label: 'Antrian' },
];

export function getSalesWhatsappUrl(context: 'public' | 'dashboard' | 'track' | 'login' = 'public'): string {
  const normalized = SALES_WHATSAPP.replace(/\D/g, '');
  const phone = normalized.startsWith('0') ? `62${normalized.slice(1)}` : normalized;
  const contextLabel =
    context === 'dashboard'
      ? 'dashboard kasir KasirCuci'
      : context === 'track'
        ? 'fitur lacak pesanan KasirCuci'
        : context === 'login'
          ? 'demo admin KasirCuci'
          : 'demo KasirCuci';
  const text = `Halo, saya sudah mencoba ${contextLabel} dan tertarik pasang sistem ini untuk usaha cuci saya. Bisa info detailnya?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function resetDemoStorage(): void {
  const keysToRemove: string[] = [];
  for (let i = 0; i < window.localStorage.length; i++) {
    const key = window.localStorage.key(i);
    if (key && (key.startsWith('kasircuci:') || key.startsWith('soleful:'))) {
      keysToRemove.push(key);
    }
  }
  for (const key of keysToRemove) {
    window.localStorage.removeItem(key);
  }
  window.location.reload();
}
