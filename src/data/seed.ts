// Seed data universal untuk demo portofolio KasirCuci (Laundry & Multi-Jasa Cuci).
import type { DeliveryOption, Service, ServiceCategory, Settings } from './types';

export const DEFAULT_DELIVERY_OPTIONS: DeliveryOption[] = [
  { key: 'dropoff', title: 'Diantar Sendiri (Drop-off)', sub: 'Antar & ambil langsung ke counter outlet', extraFee: 0 },
  { key: 'free_pickup_min2', title: 'Free Antar Jemput (Maks. 3KM)', sub: 'Gratis untuk minimal 2 item / transaksi Rp 50.000', extraFee: 0, minShoes: 2 },
  { key: 'pickup_10k', title: 'Antar Jemput (+Rp 10.000)', sub: 'Radius maksimal 3KM reguler', extraFee: 10000 },
  { key: 'pickup_20k', title: 'Antar Jemput (+Rp 20.000)', sub: 'Jarak di atas 3KM', extraFee: 20000 },
];

type SeedService = Omit<Service, 'id' | 'createdAt' | 'updatedAt' | 'sortOrder' | 'active'> & { active?: boolean };

function svc(
  category: ServiceCategory,
  name: string,
  priceMin: number,
  priceMax: number | null,
  description: string,
  opts: Partial<SeedService> = {},
): SeedService {
  return {
    name,
    category,
    description,
    terms: '',
    priceMin,
    priceMax,
    durationMinDays: 2,
    durationMaxDays: 2,
    workloadWeight: 1,
    expressHours: null,
    expressEligible: false,
    ...opts,
  };
}

export const SEED_SERVICES: SeedService[] = [
  // Main (Laundry Harian & Satuan)
  svc('main', 'Cuci Komplit Reguler (Kiloan)', 8000, null, 'Cuci, kering, setrika uap, dan lipat rapi per kg', {
    unit: 'kg',
    expressEligible: true,
    terms: 'Minimal 3 kg. Harga per kilogram.',
  }),
  svc('main', 'Cuci Kering Lipat (Kiloan)', 6000, null, 'Cuci bersih dan kering lipat siap pakai per kg', {
    unit: 'kg',
    expressEligible: true,
    workloadWeight: 0.75,
  }),
  svc('main', 'Setrika Saja (Kiloan)', 5000, null, 'Setrika uap rapi + pewangi pakaian per kg', {
    unit: 'kg',
    durationMinDays: 1,
    durationMaxDays: 2,
    workloadWeight: 0.5,
  }),
  svc('main', 'Cuci Satuan (Jas / Kebaya / Gaun)', 35000, 65000, 'Perawatan khusus pakaian formal & bahan sensitif', {
    durationMinDays: 2,
    durationMaxDays: 3,
    workloadWeight: 1.5,
    terms: 'Harga akhir disesuaikan dengan bahan dan detail pakaian.',
  }),
  svc('main', 'Bedcover & Selimut', 25000, 45000, 'Pencucian menyeluruh, pengeringan higienis, dan vakum rapi', {
    durationMinDays: 2,
    durationMaxDays: 3,
    workloadWeight: 1.75,
    terms: 'Harga bergantung ukuran (Single / Queen / King).',
  }),

  // Express
  svc('express', 'Express 6 Jam', 15000, null, 'Prioritas kilat selesai dalam 6 jam', {
    durationMinDays: 0,
    durationMaxDays: 0,
    workloadWeight: 0,
    expressHours: 6,
    terms: 'Tersedia untuk Cuci Komplit & Cuci Kering Lipat. Biaya ditambahkan ke layanan utama.',
  }),
  svc('express', 'Express 24 Jam', 10000, null, 'Selesai dalam 24 jam', {
    durationMinDays: 0,
    durationMaxDays: 0,
    workloadWeight: 0,
    expressHours: 24,
    terms: 'Berlaku untuk layanan utama bertanda Express.',
  }),
  svc('express', 'Express 48 Jam', 5000, null, 'Selesai dalam 48 jam', {
    durationMinDays: 0,
    durationMaxDays: 0,
    workloadWeight: 0,
    expressHours: 48,
    terms: 'Berlaku untuk layanan utama bertanda Express.',
  }),

  // Additional (Perawatan Khusus)
  svc('additional', 'Hilangkan Noda Membandel', 10000, 25000, 'Spotting khusus noda tinta, minyak, kopi, atau luntur', {
    durationMinDays: 0,
    durationMaxDays: 1,
    workloadWeight: 0.5,
  }),
  svc('additional', 'Anti-Bakteri & Disinfektan', 10000, null, 'Pembilasan higienis untuk pakaian anak, handuk, dan sprei', {
    durationMinDays: 0,
    durationMaxDays: 0,
    workloadWeight: 0.25,
  }),
  svc('additional', 'Pewangi Premium Extra', 8000, null, 'Tambahan parfum kain tahan lama pilihan aroma', {
    durationMinDays: 0,
    durationMaxDays: 0,
    workloadWeight: 0.25,
  }),
  svc('additional', 'Pemutih Pakaian Putih', 15000, null, 'Mencerahkan kembali warna pakaian putih yang kusam', {
    durationMinDays: 0,
    durationMaxDays: 1,
    workloadWeight: 0.5,
  }),

  // Other (Multi-Jasa Cuci Barang Lainnya)
  svc('other', 'Cuci Sepatu (Deep Clean)', 45000, null, 'Pembersihan upper, midsole, outsole, dan insole', {
    durationMinDays: 2,
    durationMaxDays: 3,
    workloadWeight: 1.5,
  }),
  svc('other', 'Cuci Tas / Ransel', 50000, 95000, 'Pembersihan dalam dan luar sesuai jenis bahan tas', {
    durationMinDays: 2,
    durationMaxDays: 4,
    workloadWeight: 2,
  }),
  svc('other', 'Cuci Helm', 35000, 55000, 'Pembersihan busa dalam, visor, dan shell + anti-bau', {
    durationMinDays: 2,
    durationMaxDays: 3,
    workloadWeight: 1.25,
  }),
  svc('other', 'Cuci Boneka', 25000, 60000, 'Cuci lembut & pengeringan total agar tetap mengembang', {
    durationMinDays: 2,
    durationMaxDays: 3,
    workloadWeight: 1,
  }),
  svc('other', 'Cuci Karpet / Gorden', 40000, 120000, 'Pencucian menyeluruh bebas debu, tungau, dan bau apek', {
    durationMinDays: 3,
    durationMaxDays: 5,
    workloadWeight: 2.5,
  }),
];

export function defaultSettings(now: string): Settings {
  return {
    businessName: 'KasirCuci',
    tagline: 'Sistem Kasir & Pelacakan Pesanan untuk Laundry, Cuci Sepatu, Tas, Helm & Karpet',
    address: 'Jl. Contoh Usaha No. 12, Jakarta Selatan',
    whatsappNumber: '6281200000000',
    instagramUrl: '',
    whatsappTemplate: 'Halo KasirCuci, saya ingin menanyakan status pesanan dengan kode {kode}.',
    dailyCapacity: 15,
    openTime: '08:00',
    closeTime: '20:00',
    publicHoursText: 'Senin - Minggu: 08.00 - 20.00 WIB (Contoh Jam Operasional)',
    closedWeekdays: [],
    holidays: [],
    estimateHorizonDays: 60,
    priceDisclaimer: 'Harga di atas adalah contoh katalog demo. Pemilik usaha dapat mengubah nama layanan, harga, durasi, dan jam operasional langsung dari dashboard.',
    deliveryTerms:
      '• Diantar Sendiri (Drop-off): Gratis langsung ke counter outlet\n• Free Antar Jemput (Maks. 3KM): Gratis untuk transaksi minimal Rp 50.000\n• Antar Jemput Reguler (Maks. 3KM): +Rp 10.000\n• Antar Jemput Jarak Jauh (> 3KM): +Rp 20.000',
    deliveryOptions: DEFAULT_DELIVERY_OPTIONS,
    trackingRequirePhoneSuffix: false,
    updatedAt: now,
  };
}
