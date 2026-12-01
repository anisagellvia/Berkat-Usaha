export type PageView = 'beranda' | 'produk' | 'detail' | 'tentang' | 'kontak' | 'keranjang' | 'checkout';

export type ProductCategory = 'semua' | 'Camilan' | 'Bumbu';

export interface ProductItem {
  id: number;
  nama: string;
  kategori: Exclude<ProductCategory, 'semua'>;
  harga: number | null;
  ringkas: string;
  deskripsi: string;
  gambar: string;
  galeri: string[];
  ukuran: string;
  komposisi: string;
  ketahanan: string;
}

export const WA_NOMOR = '6281268124747';
export const WA_TAMPIL = '081268124747';
export const TIKTOK_HANDLE = '@berkatusahakelapasangrai';
export const TIKTOK_URL = 'https://www.tiktok.com/@berkatusahakelapasangrai';
export const MAPS_EMBED_URL = 'https://www.google.com/maps?q=-0.9303776,100.4308452&z=17&output=embed';
export const MAPS_LINK_URL = 'https://maps.app.goo.gl/Rzock9fwjJGFEPo28';

export const ASSET_LOGO = '/assets/aistudio/logo-berkat-usaha_6398b2db.png';
export const ASSET_HERO = '/assets/aistudio/hero-berkat-usaha_7a04bc90.jpg';
export const ASSET_STORY = '/assets/aistudio/cerita-keluarga_ce667167.jpeg';

export function linkWhatsApp(pesan: string): string {
  return `https://wa.me/${WA_NOMOR}?text=${encodeURIComponent(pesan)}`;
}

export function formatRupiah(angka: number | null): string {
  return angka === null ? 'Hubungi kami' : 'Rp' + angka.toLocaleString('id-ID');
}

export const HARGA_SEMENTARA = 15000;

export const PRODUK_LIST: ProductItem[] = [
  {
    id: 1,
    nama: 'Serundeng Kerupuk Kulit',
    kategori: 'Camilan',
    harga: HARGA_SEMENTARA,
    ringkas: 'Gurih, renyah, dan penuh serundeng.',
    deskripsi:
      'Kerupuk kulit renyah dengan taburan serundeng kelapa sangrai. Gurih, renyah, dan alami, pas untuk teman santai maupun buah tangan.',
    gambar: '/assets/aistudio/serundeng-kerupuk-kulit_794c5a00.jpg',
    galeri: [
      '/assets/aistudio/serundeng-kerupuk-kulit-2_1d34ed24.jpg',
      '/assets/aistudio/campuran-ubi-serundeng_ee33c0fd.jpg',
    ],
    ukuran: '',
    komposisi: '',
    ketahanan: '',
  },
  {
    id: 2,
    nama: 'Kerupuk Ubi Kentang',
    kategori: 'Camilan',
    harga: HARGA_SEMENTARA,
    ringkas: 'Tipis, renyah, bumbunya terasa.',
    deskripsi:
      'Kerupuk ubi kentang yang tipis dan renyah dengan bumbu gurih. Camilan yang pas dinikmati kapan saja bersama keluarga.',
    gambar: '/assets/aistudio/kerupuk-ubi-kentang_a71ef272.jpg',
    galeri: [
      '/assets/aistudio/kerupuk-ubi-kentang-2_f9614ebb.jpg',
      '/assets/aistudio/campuran-ubi-serundeng_ee33c0fd.jpg',
    ],
    ukuran: '',
    komposisi: '',
    ketahanan: '',
  },
  {
    id: 3,
    nama: 'Bumbu Kelapa Sangrai',
    kategori: 'Bumbu',
    harga: HARGA_SEMENTARA,
    ringkas: 'Olahan kelapa sangrai dalam toples.',
    deskripsi:
      'Bumbu olahan kelapa sangrai dalam toples praktis, untuk melengkapi berbagai hidangan dengan rasa yang gurih dan alami.',
    gambar: '/assets/aistudio/bumbu-kelapa-sangrai_4dc7165a.jpg',
    galeri: ['/assets/aistudio/bumbu-kelapa-sangrai-2_630ba4c0.jpg'],
    ukuran: '',
    komposisi: '',
    ketahanan: '',
  },
  {
    id: 4,
    nama: 'Potato Kelapa Sangrai',
    kategori: 'Camilan',
    harga: HARGA_SEMENTARA,
    ringkas: 'Kentang tipis berbalut kelapa sangrai.',
    deskripsi:
      'Keripik kentang tipis dengan balutan kelapa sangrai yang gurih. Renyah di setiap gigitan dan cocok dibagikan bersama.',
    gambar: '/assets/aistudio/potato-kelapa-sangrai_6806b2c7.jpg',
    galeri: ['/assets/aistudio/potato-kelapa-sangrai-2_171f744f.jpg'],
    ukuran: '',
    komposisi: '',
    ketahanan: '',
  },
  {
    id: 5,
    nama: 'Rakik Maco',
    kategori: 'Camilan',
    harga: HARGA_SEMENTARA,
    ringkas: 'Camilan khas Minang yang renyah.',
    deskripsi:
      'Rakik maco khas Minang yang gurih dan renyah, camilan untuk menemani hari maupun oleh-oleh untuk orang tersayang.',
    gambar: '/assets/aistudio/rakik-maco_ba3766b1.jpg',
    galeri: [],
    ukuran: '',
    komposisi: '',
    ketahanan: '',
  },
];

export const VALUES_LIST = [
  {
    id: 'tradisi',
    symbol: '✳',
    title: 'Terinspirasi Tradisi',
    description: 'Menghadirkan produk yang dekat dengan kekayaan kuliner Minangkabau.',
  },
  {
    id: 'keluarga',
    symbol: '♡',
    title: 'Berawal dari Keluarga',
    description: 'Dibangun dari semangat usaha keluarga yang terus berkembang.',
  },
  {
    id: 'berbagi',
    symbol: '✦',
    title: 'Cocok untuk Berbagi',
    description: 'Pilihan camilan dan buah tangan untuk berbagai momen kebersamaan.',
  },
];
