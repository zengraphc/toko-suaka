/* ============================================================
   TOKO Suaka — data katalog
   Semua konten toko & produk ada di file ini.
   Ganti nomor WhatsApp, alamat, dan URL Shopee sebelum publikasi.
   ============================================================ */

const STORE = {
  name: 'SUAKA',
  fullName: 'TOKO Suaka',
  since: 1998,
  tagline: 'Sepatu kulit, dibuat tangan di Cibaduyut.',
  address: 'Jl. Cibaduyut Raya No. 124, Cibaduyut, Bojongloa Kidul, Kota Bandung, Jawa Barat 40236',
  shortAddress: 'Jl. Cibaduyut Raya No. 124, Bandung',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cibaduyut+Raya+Bandung',
  // Ganti dengan nomor WhatsApp toko (format internasional tanpa + / spasi).
  whatsapp: '6281234567890',
  phoneDisplay: '+62 812-3456-7890',
  shopeeUrl: 'https://shopee.co.id/search?keyword=sepatu%20kulit%20cibaduyut',
  shopeeLabel: 'shopee.co.id/toko.suaka',
  instagramUrl: 'https://www.instagram.com/',
  instagramLabel: '@toko.suaka',
  tiktokUrl: 'https://www.tiktok.com/',
  email: 'halo@tokosuaka.id',
  // Promo early bird berakhir 31 Desember 2026, 23.59 WIB (16.59 UTC).
  promoEndsAt: '2026-12-31T16:59:59.000Z',
  // Jam buka dalam menit dari tengah malam, per hari (0 = Minggu).
  hours: {
    0: [600, 1020],   // Minggu 10.00–17.00
    1: [540, 1200],   // Senin 09.00–20.00
    2: [540, 1200],
    3: [540, 1200],
    4: [540, 1200],
    5: [540, 1200],
    6: [540, 1200]
  }
};

const CATEGORIES = [
  { id: 'all', label: 'Semua' },
  { id: 'pria', label: 'Pria' },
  { id: 'wanita', label: 'Wanita' },
  { id: 'formal', label: 'Formal' },
  { id: 'santai', label: 'Santai' },
  { id: 'promo', label: 'Promo aktif' }
];

/*
  promo.type:
    - 'earlybird'  → aktif otomatis sampai STORE.promoEndsAt
    - 'clearance'  → aktif selama stok sisa ukuran tersedia
  Diskon tidak ditumpuk. Satu produk memakai satu promo.
*/
const PRODUCTS = [
  {
    id: 'priangan-slipon',
    code: 'TP-001',
    name: 'Priangan Slip-On',
    type: 'Slip-on',
    categories: ['pria', 'wanita', 'santai'],
    price: 529000,
    promo: { type: 'earlybird', percent: 20, label: 'Early Bird' },
    badge: 'Best seller',
    color: 'Black / Gum',
    colorHex: '#2B2A28',
    sizes: [39, 40, 41, 42, 43, 44, 45],
    soldOutSizes: [],
    height: 'Low',
    material: 'Kulit sapi full-grain',
    lining: 'Kulit domba',
    sole: 'Karet gum bergelombang',
    care: 'Lap dengan kain lembap, keringkan di tempat teduh, dan simpan dengan shoe tree.',
    desc: 'Slip-on hitam dengan panel elastis di kedua sisi dan sol gum yang tebal. Tanpa tali, mudah dilepas-pakai, dan tetap rapi untuk kerja maupun harian. Hitam yang netral cocok dipadukan dengan celana kain atau denim.',
    keywords: 'slip on hitam kasual harian unisex kuliah kerja elastis sol gum',
    img: 'assets/products/priangan-slipon.jpg',
    alt: 'Foto sepatu slip-on kulit hitam Priangan dengan sol gum di atas dudukan kayu'
  },
  {
    id: 'lodaya-sandal',
    code: 'TP-002',
    name: 'Lodaya Sandal Tertutup',
    type: 'Sandal tertutup',
    categories: ['wanita', 'santai'],
    price: 649000,
    promo: null,
    badge: '',
    color: 'Tan / Camel',
    colorHex: '#C9974F',
    sizes: [36, 37, 38, 39, 40, 41],
    soldOutSizes: [],
    height: 'Low',
    material: 'Kulit sapi nubuk',
    lining: 'Kulit sapi',
    sole: 'Karet gum + list tali kuning-hitam',
    care: 'Sikat lembut saat kering, hindari rendaman air, simpan di tempat berventilasi.',
    desc: 'Sandal tertutup berwarna tan dengan strap velcro yang bisa diatur dan perforasi di seluruh bagian depan, jadi sirkulasi udaranya baik. Sol karet gum dihiasi list tali kuning-hitam di tepinya. Pas untuk cuaca hangat dan aktivitas santai seharian.',
    keywords: 'sandal tertutup tan camel wanita santai velcro perforasi adem harian',
    img: 'assets/products/lodaya-sandal.jpg',
    alt: 'Foto sandal tertutup kulit tan Lodaya dengan strap velcro dan perforasi'
  },
  {
    id: 'cikapundung-loafer',
    code: 'TP-003',
    name: 'Cikapundung Loafer',
    type: 'Loafer',
    categories: ['pria', 'formal'],
    price: 689000,
    promo: { type: 'earlybird', percent: 20, label: 'Early Bird' },
    badge: '',
    color: 'Cognac',
    colorHex: '#B5622F',
    sizes: [39, 40, 41, 42, 43, 44],
    soldOutSizes: [44],
    height: 'Low',
    material: 'Kulit sapi emboss motif bunga',
    lining: 'Kulit sapi',
    sole: 'Karet tipis dengan tumit rendah',
    care: 'Lap dengan kain microfiber, gunakan shoe cream netral, simpan di tempat kering.',
    desc: 'Loafer cognac dengan motif bunga timbul di seluruh permukaan kulit dan jahitan moccasin di bagian depan. Tanpa tali, panel elastis di sisi, dan emblem logam kecil sebagai aksen. Tampil rapi untuk kerja atau acara semi-formal.',
    keywords: 'loafer cognac cokelat emboss motif bunga formal pria tanpa tali kantor moccasin',
    img: 'assets/products/cikapundung-loafer.jpg',
    alt: 'Foto loafer kulit cognac Cikapundung dengan motif bunga timbul'
  },
  {
    id: 'sariater-slipon',
    code: 'TP-005',
    name: 'Sari Ater Slip-On',
    type: 'Slip-on',
    categories: ['wanita', 'formal', 'santai'],
    price: 389000,
    promo: null,
    badge: '',
    color: 'Beige glossy',
    colorHex: '#C9AE8B',
    sizes: [36, 37, 38, 39, 40, 41],
    soldOutSizes: [36],
    height: 'Low',
    material: 'Kulit sapi finishing glossy',
    lining: 'Kain katun',
    sole: 'Karet lug cokelat',
    care: 'Lap dengan kain lembap lembut, jangan digosok kasar, simpan jauh dari panas langsung.',
    desc: 'Slip-on beige dengan kilau glossy, strap lebar di bagian depan, dan panel elastis di sisi. Sol lug cokelat membuat langkah lebih mantap. Rapi untuk kerja atau kuliah, dan warna netralnya mudah dipadukan.',
    keywords: 'slip on loafer beige nude glossy mengilap wanita kerja kuliah elastis',
    img: 'assets/products/sariater-slipon.jpg',
    alt: 'Foto sepatu slip-on kulit beige glossy Sari Ater dengan strap dan sol lug cokelat'
  },
  {
    id: 'braga-mule',
    code: 'TP-006',
    name: 'Braga Mule',
    type: 'Mule',
    categories: ['wanita', 'santai'],
    price: 749000,
    promo: null,
    badge: '',
    color: 'Burgundy',
    colorHex: '#6E2F35',
    sizes: [36, 37, 38, 39, 40, 41],
    soldOutSizes: [],
    height: 'Low',
    material: 'Kulit sapi tekstur pebbled',
    lining: 'Kulit sapi',
    sole: 'Karet hitam ringan',
    care: 'Gunakan shoe cream burgundy, sikat ringan, istirahatkan sepatu sehari setelah dipakai.',
    desc: 'Mule tanpa tumit dari kulit burgundy bertekstur pebbled, dengan jahitan moccasin krem dan perforasi motif tetes di bagian depan. Insole merah dan sol karet hitam yang ringan. Gampang dipakai, tetap terlihat berkelas.',
    keywords: 'mule burgundy maroon wanita santai tanpa tumit moccasin perforasi',
    img: 'assets/products/braga-mule.jpg',
    alt: 'Foto mule kulit burgundy Braga dengan jahitan moccasin dan perforasi'
  },
  {
    id: 'dago-maryjane',
    code: 'TP-007',
    name: 'Dago Mary Jane',
    type: 'Mary Jane',
    categories: ['wanita', 'santai'],
    price: 559000,
    promo: { type: 'earlybird', percent: 20, label: 'Early Bird' },
    badge: 'Baru',
    color: 'Tan / Camel',
    colorHex: '#B8763B',
    sizes: [36, 37, 38, 39, 40, 41],
    soldOutSizes: [],
    height: 'Low',
    material: 'Kulit sapi full-grain',
    lining: 'Kulit domba',
    sole: 'Karet lug tebal + jahitan welt kontras',
    care: 'Lap lembut, gunakan shoe cream, simpan dengan bantalan agar bentuk tetap.',
    desc: 'Mary Jane tan dengan dua strap bergesper kuningan dan detail perforasi brogue di bagian ujung. Sol lug tebal dengan jahitan kontras memberi kesan tegas, tetap nyaman untuk berjalan jauh seharian.',
    keywords: 'mary jane tan camel wanita strap gesper kuningan brogue sol tebal',
    img: 'assets/products/dago-maryjane.jpg',
    alt: 'Foto Mary Jane kulit tan Dago dengan dua strap gesper kuningan dan sol lug tebal'
  }
];
