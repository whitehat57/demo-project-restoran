import { MenuCategory, MenuItem, TablePreset } from '../types/resto';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Semua',
  'Sarapan',
  'Makanan Utama',
  'Kopi & Minuman',
  'Dessert',
];

export const TABLE_PRESETS: TablePreset[] = [
  { code: 'Rooftop-01', zone: 'Zona Rooftop', shortNote: 'Lantai 3 · Teras Senja' },
  { code: 'Outdoor-03', zone: 'Zona Outdoor', shortNote: 'Taman Tengah' },
  { code: 'Indoor-05', zone: 'Zona Indoor', shortNote: 'Ruang AC Utama' },
  { code: 'Private Room-01', zone: 'Private Room', shortNote: 'Ruang Meeting VIP' },
];

export function detectZoneFromTable(tableCode: string): string {
  const preset = TABLE_PRESETS.find(
    (t) => t.code.toLowerCase() === tableCode.trim().toLowerCase()
  );
  if (preset) return preset.zone;

  const lower = tableCode.toLowerCase();
  if (lower.includes('rooftop')) return 'Zona Rooftop';
  if (lower.includes('outdoor') || lower.includes('taman')) return 'Zona Outdoor';
  if (lower.includes('private') || lower.includes('vip')) return 'Private Room';
  if (lower.includes('indoor')) return 'Zona Indoor';
  return 'Area Utama';
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'nasi-goreng-kampung',
    name: 'Nasi Goreng Kampung Selma',
    description:
      'Nasi goreng bumbu ulek tradisional dengan sate ayam, telur mata sapi renyah, dan kerupuk udang.',
    category: 'Makanan Utama',
    price: 35000,
    prepMinutes: 15,
    image: '/src/assets/images/nasi_goreng_kampung_1797221770873.jpg',
    isHighlight: true,
    variants: [
      { name: 'Level Pedas', options: ['Tidak Pedas', 'Sedang', 'Pedas Mantap'] },
    ],
  },
  {
    id: 'iga-bakar-madu',
    name: 'Iga Bakar Madu Banjar',
    description:
      'Iga sapi panggang olesan madu hutan & kecap manis, disajikan bersama nasi hangat dan sambal korek.',
    category: 'Makanan Utama',
    price: 68000,
    prepMinutes: 20,
    image: '/src/assets/images/iga_bakar_madu_1797221771075.jpg',
    isHighlight: true,
    variants: [
      { name: 'Sambal', options: ['Original', 'Pedas Sambal Korek'] },
    ],
  },
  {
    id: 'kopi-susu-aren',
    name: 'Kopi Susu Gula Aren Selma',
    description:
      'Espresso house blend Arabika-Robusta dipadu susu segar creamy dan gula aren organik Kota Banjar.',
    category: 'Kopi & Minuman',
    price: 24000,
    prepMinutes: 5,
    image: '/src/assets/images/kopi_susu_aren_1797221771245.jpg',
    isHighlight: true,
    variants: [
      { name: 'Penyajian', options: ['Ice', 'Hot'] },
      { name: 'Tingkat Manis', options: ['Normal', 'Less Sugar'] },
    ],
  },
  {
    id: 'roti-bakar-kaya',
    name: 'Roti Bakar Kaya & Telur Setengah Matang',
    description:
      'Roti brioche panggang mentega dengan selai srikaya pandan buatan rumah dan dua telur setengah matang.',
    category: 'Sarapan',
    price: 26000,
    prepMinutes: 10,
    image: '/src/assets/images/roti_bakar_kaya_1797221771963.jpg',
    variants: [
      { name: 'Pilihan Roti', options: ['Putih Tebal', 'Gandum'] },
    ],
  },
  {
    id: 'bubur-ayam-banjar',
    name: 'Bubur Ayam Spesial Selma',
    description:
      'Bubur gurih hangat dengan suwiran ayam kampung, cakwe renyah, kacang kedelai goreng, dan kuah kaldu kuning.',
    category: 'Sarapan',
    price: 25000,
    prepMinutes: 10,
    svgType: 'bubur',
    variants: [
      { name: 'Sambal & Kuah', options: ['Campur', 'Pisah'] },
    ],
  },
  {
    id: 'ayam-sambal-matah',
    name: 'Ayam Sambal Matah Rice Bowl',
    description:
      'Ayam crispy fillet disiram sambal matah kecombrang segar, nasi pulen hangat, dan kremesan gurih.',
    category: 'Makanan Utama',
    price: 38000,
    prepMinutes: 15,
    svgType: 'sambal-matah',
    isSoldOut: true,
    variants: [
      { name: 'Level Pedas', options: ['Sedang', 'Pedas'] },
    ],
  },
  {
    id: 'matcha-latte-uji',
    name: 'Matcha Latte Uji Premium',
    description:
      'Bubuk matcha Uji murni dikocok lembut bersama susu segar creamy tanpa perisa buatan.',
    category: 'Kopi & Minuman',
    price: 28000,
    prepMinutes: 6,
    image: '/src/assets/images/matcha_latte_uji_1797221773126.jpg',
    variants: [
      { name: 'Penyajian', options: ['Ice', 'Hot'] },
      { name: 'Tingkat Manis', options: ['Normal', 'Less Sugar'] },
    ],
  },
  {
    id: 'es-teh-leci',
    name: 'Es Teh Leci Mint Segar',
    description:
      'Seduhan teh melati pilihan berpadu sirup leci alami, buah leci utuh, dan daun mint segar.',
    category: 'Kopi & Minuman',
    price: 20000,
    prepMinutes: 4,
    svgType: 'es-leci',
    variants: [
      { name: 'Takaran Es', options: ['Normal Ice', 'Less Ice'] },
    ],
  },
  {
    id: 'pisang-goreng-karamel',
    name: 'Pisang Goreng Karamel Keju',
    description:
      'Pisang tanduk goreng renyah berbalut saus karamel gula aren dan taburan keju cheddar parut melimpah.',
    category: 'Dessert',
    price: 22000,
    prepMinutes: 10,
    image: '/src/assets/images/pisang_goreng_karamel_1797221773601.jpg',
    isHighlight: true,
    variants: [
      { name: 'Topping', options: ['Keju Karamel', 'Cokelat Keju'] },
    ],
  },
  {
    id: 'klepon-cake',
    name: 'Klepon Cake Gula Merah',
    description:
      'Sponge cake pandan lembut berlapis krim santan gurih, saus gula merah kental, dan kelapa parut panggang.',
    category: 'Dessert',
    price: 32000,
    prepMinutes: 5,
    svgType: 'klepon-cake',
    isSoldOut: true,
    variants: [
      { name: 'Saus Gula', options: ['Normal', 'Pisah'] },
    ],
  },
];

export const UPSELL_MENU_IDS = ['kopi-susu-aren', 'pisang-goreng-karamel'];
