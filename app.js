// ==========================================
// 1. DATA KONSER (HARGA DALAM RUPIAH / IDR)
// ==========================================
const CONCERTS = [
  {
    id: 'tx-01',
    title: 'Aethelgard: Celestial Symphony Tour',
    artist: 'Aethelgard Philharmonic & Kaelen',
    date: '14 Agustus 2026 • 19:30 WIB',
    city: 'Jakarta',
    venue: 'Indonesia Arena, Gelora Bung Karno',
    genre: 'Orchestra',
    status: 'TERLARIS',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
    tiers: [
      { name: 'VVIP', label: 'VVIP Royal Lounge', price: 4850000, perk: 'Baris Depan + Soundcheck + Merchandise Eksklusif' },
      { name: 'VIP', label: 'VIP Gold Tribune', price: 3200000, perk: 'Jalur Masuk Prioritas + Lanyard Kolektor' },
      { name: 'CAT 1', label: 'CAT 1 Festival', price: 1850000, perk: 'Akses Area Utama Berdiri' },
      { name: 'CAT 2', label: 'CAT 2 Tribune', price: 1150000, perk: 'Kursi Bernomor Tribun Atas' }
    ]
  },
  {
    id: 'tx-02',
    title: 'NOVA: Eclipse World Stadium Tour',
    artist: 'NOVA',
    date: '05 September 2026 • 20:00 WIB',
    city: 'Jakarta',
    venue: 'Stadion Utama Gelora Bung Karno',
    genre: 'Pop',
    status: 'HAMPIR HABIS',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80',
    tiers: [
      { name: 'VVIP', label: 'VVIP Diamond Pit', price: 5500000, perk: 'Tepat di Depan Panggung + VIP Lounge' },
      { name: 'VIP', label: 'VIP Platinum', price: 3650000, perk: 'Kursi Bawah Tengah + Fast Track' },
      { name: 'CAT 1', label: 'CAT 1 Floor', price: 2250000, perk: 'Area Festival Tengah' },
      { name: 'CAT 2', label: 'CAT 2 Upper', price: 1350000, perk: 'Tribun Pandangan Penuh' }
    ]
  },
  {
    id: 'tx-03',
    title: 'Solstice Sunset Electronic Sanctuary',
    artist: 'Kiasmos, Rufus & Nala',
    date: '19 September 2026 • 16:00 WITA',
    city: 'Bali',
    venue: 'GWK Cultural Park, Ungasan',
    genre: 'Electronic',
    status: 'EKSKLUSIF',
    image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1000&q=80',
    tiers: [
      { name: 'VVIP', label: 'VVIP Cliff Cabana', price: 4200000, perk: 'Meja Privat + Welcome Drink' },
      { name: 'VIP', label: 'VIP Sunset Deck', price: 2450000, perk: 'Dek Pandang Tinggi + Bar Khusus' },
      { name: 'CAT 1', label: 'CAT 1 General Dance', price: 1250000, perk: 'Akses Penuh Area Festival' },
      { name: 'CAT 2', label: 'CAT 2 Early Entry', price: 890000, perk: 'Masuk Sebelum Pukul 17:30 WITA' }
    ]
  },
  {
    id: 'tx-04',
    title: 'Velvet Midnight: Intimate Soul Night',
    artist: 'Soraia & The Midnight Quartet',
    date: '10 Oktober 2026 • 20:00 WIB',
    city: 'Bandung',
    venue: 'Eldorado Dome, Setiabudi',
    genre: 'R&B',
    status: 'TERSEDIA',
    image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1000&q=80',
    tiers: [
      { name: 'VVIP', label: 'VVIP Velvet Sofa', price: 2950000, perk: 'Meet & Greet + Foto Bersama Artis' },
      { name: 'VIP', label: 'VIP Gold Seat', price: 1750000, perk: 'Kursi Depan Panggung' },
      { name: 'CAT 1', label: 'CAT 1 Silver', price: 1050000, perk: 'Kursi Tengah' },
      { name: 'CAT 2', label: 'CAT 2 Balcony', price: 680000, perk: 'Kursi Balkon' }
    ]
  },
  {
    id: 'tx-05',
    title: 'CHRONOS: Cybernetic Audio-Visual Show',
    artist: 'Vektor Live',
    date: '24 Oktober 2026 • 21:00 WIB',
    city: 'Surabaya',
    venue: 'Jatim Expo International Convention',
    genre: 'Electronic',
    status: 'BARU',
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=80',
    tiers: [
      { name: 'VVIP', label: 'VVIP Hologram Deck', price: 3100000, perk: 'Akses Backstage Lounge' },
      { name: 'VIP', label: 'VIP Front Stage', price: 1900000, perk: 'Jalur Masuk Kilat' },
      { name: 'CAT 1', label: 'CAT 1 Arena', price: 1100000, perk: 'Area Utama' },
      { name: 'CAT 2', label: 'CAT 2 Tribune', price: 750000, perk: 'Tribun Duduk' }
    ]
  },
  {
    id: 'tx-06',
    title: 'Aurelia: The Golden Strings Gala',
    artist: 'Aurelia Chamber Orchestra',
    date: '14 November 2026 • 19:30 WIB',
    city: 'Jakarta',
    venue: 'Aula Simfonia Jakarta',
    genre: 'Orchestra',
    status: 'TERBATAS',
    image: 'https://images.unsplash.com/photo-1507838153414-b4b713384a76?auto=format&fit=crop&w=1000&q=80',
    tiers: [
      { name: 'VVIP', label: 'VVIP Royal Box', price: 3900000, perk: 'Balkon Privat + Buku Program Bertanda Tangan' },
      { name: 'VIP', label: 'VIP Stalls', price: 2500000, perk: 'Akustik Terbaik Baris Tengah' },
      { name: 'CAT 1', label: 'CAT 1 Dress Circle', price: 1550000, perk: 'Lantai Utama' },
      { name: 'CAT 2', label: 'CAT 2 Gallery', price: 950000, perk: 'Lantai Atas' }
    ]
  }
];

// ==========================================
// 2. DUKUNGAN MULTIBAHASA DUNIA (BAHASA UTAMA: ID)
// ==========================================
const WORLD_LANGUAGES = [
  { code: 'id', name: '🇮🇩 Bahasa Indonesia (Utama)' },
  { code: 'en', name: '🇬🇧 English (Global)' },
  { code: 'ms', name: '🇲🇾 Bahasa Melayu' },
  { code: 'jv', name: '🇮🇩 Basa Jawa' },
  { code: 'su', name: '🇮🇩 Basa Sunda' },
  { code: 'ja', name: '🇯🇵 日本語 (Japanese)' },
  { code: 'ko', name: '🇰🇷 한국어 (Korean)' },
  { code: 'zh', name: '🇨🇳 中文 (Mandarin)' },
  { code: 'ar', name: '🇸🇦 العربية (Arabic)' },
  { code: 'fr', name: '🇫🇷 Français (French)' },
  { code: 'de', name: '🇩🇪 Deutsch (German)' },
  { code: 'es', name: '🇪🇸 Español (Spanish)' },
  { code: 'pt', name: '🇵🇹 Português (Portuguese)' },
  { code: 'it', name: '🇮🇹 Italiano (Italian)' },
  { code: 'nl', name: '🇳🇱 Nederlands (Dutch)' },
  { code: 'ru', name: '🇷🇺 Русский (Russian)' },
  { code: 'hi', name: '🇮🇳 हिन्दी (Hindi)' },
  { code: 'th', name: '🇹🇭 ไทย (Thai)' },
  { code: 'vi', name: '🇻🇳 Tiếng Việt (Vietnamese)' },
  { code: 'tl', name: '🇵🇭 Filipino (Tagalog)' },
  { code: 'tr', name: '🇹🇷 Türkçe (Turkish)' },
  { code: 'pl', name: '🇵🇱 Polski (Polish)' },
  { code: 'sv', name: '🇸🇪 Svenska (Swedish)' },
  { code: 'no', name: '🇳🇴 Norsk (Norwegian)' },
  { code: 'da', name: '🇩🇰 Dansk (Danish)' },
  { code: 'fi', name: '🇫🇮 Suomi (Finnish)' },
  { code: 'el', name: '🇬🇷 Ελληνικά (Greek)' },
  { code: 'he', name: '🇮🇱 עברית (Hebrew)' },
  { code: 'fa', name: '🇮🇷 فارسی (Persian)' },
  { code: 'uk', name: '🇺🇦 Українська (Ukrainian)' },
  { code: 'sw', name: '🇰🇪 Kiswahili (Swahili)' }
];

const TRANSLATIONS = {
  id: {
    nav_explore: 'Jelajahi Konser',
    nav_my_tickets: 'Tiket Saya',
    hero_badge: 'PENGALAMAN KONSER KELAS DUNIA',
    hero_title: 'Saksikan Momen Musik Paling Ikonik Secara Langsung',
    hero_subtitle: 'Akses resmi tiket VVIP, kursi prioritas, dan festival musik internasional dengan pembayaran instan Rupiah & E-Ticket QR terenkripsi.',
    filter_all_cities: 'Semua Kota',
    filter_all_genres: 'Semua Genre',
    section_eyebrow: 'KURASI EKSKLUSIF 2026',
    section_title: 'Konser Pilihan Utama',
    wallet_eyebrow: 'DOMPET DIGITAL TIXORA',
    wallet_title: 'E-Ticket & QR Code Saya',
    btn_back_explore: 'Cari Konser Lain',
    step_1: 'Pilih Kategori & Kursi',
    step_2: 'Data & Pembayaran',
    step_3: 'E-Ticket QR Code',
    stage_map_title: 'Denah Panggung Interaktif',
    stage_map_hint: 'Klik zona pada denah atau pilih kategori tiket di samping.',
    select_tier_title: 'Kategori Tiket (IDR)',
    ticket_qty: 'Jumlah Tiket',
    btn_apply: 'Terapkan',
    subtotal: 'Subtotal Tiket',
    service_fee: 'Biaya Layanan & Pajak (10%)',
    discount: 'Diskon Promo (10%)',
    total_payment: 'Total Pembayaran',
    btn_continue_pay: 'Lanjut ke Pembayaran',
    buyer_details: 'Data Pemegang Tiket',
    full_name: 'Nama Lengkap (Sesuai KTP/Paspor)',
    email_addr: 'Alamat Email (Pengiriman E-Ticket)',
    phone_num: 'Nomor WhatsApp',
    payment_method: 'Metode Pembayaran Online',
    btn_back: 'Kembali',
    btn_pay_now: 'Bayar Sekarang',
    payment_success: 'Pembayaran Berhasil & Tiket Terbit!',
    payment_success_desc: 'Tunjukkan QR Code di bawah ini pada gerbang masuk venue.',
    btn_print: 'Cetak / Simpan PDF',
    btn_view_wallet: 'Lihat di Tiket Saya',
    footer_desc: 'Platform tiket konser premium terpercaya dengan perlindungan anti-calo & validasi QR dinamis.',
    btn_buy_ticket: 'Beli Tiket',
    starting_from: 'Mulai dari'
  },
  en: {
    nav_explore: 'Explore Concerts',
    nav_my_tickets: 'My Tickets',
    hero_badge: 'WORLD-CLASS CONCERT EXPERIENCE',
    hero_title: 'Witness Iconic Live Music Moments Up Close',
    hero_subtitle: 'Official access to VVIP tickets, priority seating, and international festivals with instant Rupiah (IDR) payment & encrypted QR E-Tickets.',
    filter_all_cities: 'All Cities',
    filter_all_genres: 'All Genres',
    section_eyebrow: 'EXCLUSIVE CURATION 2026',
    section_title: 'Featured Concerts',
    wallet_eyebrow: 'TIXORA DIGITAL WALLET',
    wallet_title: 'My E-Tickets & QR Codes',
    btn_back_explore: 'Explore More Concerts',
    step_1: 'Select Tier & Stage Zone',
    step_2: 'Details & Payment',
    step_3: 'QR E-Ticket',
    stage_map_title: 'Interactive Stage Map',
    stage_map_hint: 'Click a zone on the stage map or select a ticket tier.',
    select_tier_title: 'Ticket Tiers (IDR)',
    ticket_qty: 'Ticket Quantity',
    btn_apply: 'Apply',
    subtotal: 'Ticket Subtotal',
    service_fee: 'Service Fee & Tax (10%)',
    discount: 'Promo Discount (10%)',
    total_payment: 'Total Payment',
    btn_continue_pay: 'Continue to Payment',
    buyer_details: 'Ticket Holder Details',
    full_name: 'Full Name (As per ID/Passport)',
    email_addr: 'Email Address (For E-Ticket Delivery)',
    phone_num: 'WhatsApp Number',
    payment_method: 'Online Payment Method',
    btn_back: 'Back',
    btn_pay_now: 'Pay Now',
    payment_success: 'Payment Successful & E-Ticket Issued!',
    payment_success_desc: 'Present the QR Code below at the venue entrance gate.',
    btn_print: 'Print / Save PDF',
    btn_view_wallet: 'View in My Tickets',
    footer_desc: 'Trusted premium concert ticketing platform with anti-scalper protection & dynamic QR validation.',
    btn_buy_ticket: 'Buy Tickets',
    starting_from: 'Starting from'
  },
  ja: {
    nav_explore: 'コンサートを探す',
    nav_my_tickets: 'マイチケット',
    hero_badge: 'ワールドクラスのコンサート体験',
    hero_title: '最も象徴的なライブ音楽の瞬間を体感しよう',
    hero_subtitle: 'VVIPチケットや優先席への公式アクセス。ルピア（IDR）即時決済と暗号化QR電子チケットに対応。',
    filter_all_cities: 'すべての都市',
    filter_all_genres: 'すべてのジャンル',
    section_eyebrow: '2026年厳選ラインナップ',
    section_title: '注目のコンサート',
    btn_buy_ticket: 'チケット購入',
    starting_from: '最低価格'
  },
  ko: {
    nav_explore: '콘서트 둘러보기',
    nav_my_tickets: '내 티켓',
    hero_badge: '월드클래스 콘서트 경험',
    hero_title: '가장 아이코닉한 라이브 음악의 순간을 직접 만나보세요',
    hero_subtitle: '루피아(IDR) 즉시 결제 및 암호화된 QR 전자 티켓으로 VVIP 및 우선 좌석을 공식 예매하세요.',
    filter_all_cities: '모든 도시',
    filter_all_genres: '모든 장르',
    section_eyebrow: '2026 익스클루시브 큐레이션',
    section_title: '주요 추천 콘서트',
    btn_buy_ticket: '티켓 예매',
    starting_from: '시작가'
  },
  zh: {
    nav_explore: '探索演唱会',
    nav_my_tickets: '我的门票',
    hero_badge: '世界级演唱会体验',
    hero_title: '亲临现场见证最具标志性的音乐时刻',
    hero_subtitle: '官方直售 VVIP 门票与优先席位，支持印尼盾 (IDR) 即时支付与加密二维码电子票。',
    filter_all_cities: '所有城市',
    filter_all_genres: '所有流派',
    section_eyebrow: '2026 独家精选',
    section_title: '热门演唱会',
    btn_buy_ticket: '立即购票',
    starting_from: '起价'
  },
  ar: {
    nav_explore: 'استكشف الحفلات',
    nav_my_tickets: 'تذاكري',
    hero_badge: 'تجربة حفلات عالمية المستوى',
    hero_title: 'عِش أروع لحظات الموسيقى الحية مباشرة',
    hero_subtitle: 'وصول رسمي لتذاكر كبار الشخصيات مع دفع فوري بالروبية الإندونيسية وتذاكر إلكترونية برمز QR.',
    btn_buy_ticket: 'شراء التذكرة',
    starting_from: 'تبدأ من'
  },
  fr: {
    nav_explore: 'Explorer les concerts',
    nav_my_tickets: 'Mes billets',
    hero_badge: 'EXPÉRIENCE DE CONCERT DE CLASSE MONDIALE',
    hero_title: 'Vivez les moments musicaux les plus emblématiques en direct',
    hero_subtitle: 'Accès officiel aux billets VVIP avec paiement instantané en Roupie (IDR) et e-billets QR sécurisés.',
    btn_buy_ticket: 'Acheter',
    starting_from: 'À partir de'
  },
  es: {
    nav_explore: 'Explorar conciertos',
    nav_my_tickets: 'Mis entradas',
    hero_badge: 'EXPERIENCIA DE CONCIERTO DE CLASE MUNDIAL',
    hero_title: 'Vive los momentos musicales más icónicos en vivo',
    hero_subtitle: 'Acceso oficial a entradas VVIP con pago instantáneo en Rupias (IDR) y entradas digitales con código QR.',
    btn_buy_ticket: 'Comprar',
    starting_from: 'Desde'
  }
};

// ==========================================
// 3. STATE APLIKASI
// ==========================================
let currentLang = 'id';
let selectedConcert = null;
let selectedTierName = 'VVIP';
let ticketQty = 1;
let promoApplied = false;
let selectedPaymentMethod = 'QRIS Instan';
let issuedTickets = JSON.parse(localStorage.getItem('tixora_tickets') || '[]');
let lastIssuedOrder = null;

// ==========================================
// 4. FORMAT MATA UANG RUPIAH (IDR)
// ==========================================
function formatIDR(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

// ==========================================
// 5. INISIALISASI & BAHASA
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initLanguageDropdown();
  renderConcerts(CONCERTS);
  updateTicketBadge();
  lucide.createIcons();
});

function initLanguageDropdown() {
  const select = document.getElementById('languageSelect');
  select.innerHTML = WORLD_LANGUAGES.map(
    (lang) => `<option value="${lang.code}" ${lang.code === 'id' ? 'selected' : ''}>${lang.name}</option>`
  ).join('');
}

function t(key) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  return dict[key] || TRANSLATIONS.id[key] || key;
}

function changeLanguage(langCode) {
  currentLang = langCode;
  document.documentElement.lang = langCode;
  document.documentElement.dir = ['ar', 'he', 'fa'].includes(langCode) ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });

  filterConcerts();
  if (!document.getElementById('view-tickets').classList.contains('hidden')) {
    renderMyTickets();
  }
}

// ==========================================
// 6. KATALOG & PENCARIAN KONSER
// ==========================================
function filterConcerts() {
  const keyword = document.getElementById('searchInput').value.toLowerCase().trim();
  const city = document.getElementById('cityFilter').value;
  const genre = document.getElementById('genreFilter').value;

  const filtered = CONCERTS.filter((c) => {
    const matchText =
      c.title.toLowerCase().includes(keyword) ||
      c.artist.toLowerCase().includes(keyword) ||
      c.venue.toLowerCase().includes(keyword);
    const matchCity = city === 'ALL' || c.city === city;
    const matchGenre = genre === 'ALL' || c.genre === genre;
    return matchText && matchCity && matchGenre;
  });

  renderConcerts(filtered);
}

function renderConcerts(list) {
  const grid = document.getElementById('concertGrid');
  const counter = document.getElementById('resultCounter');
  counter.textContent = `${list.length} konser tersedia • Mata Uang IDR`;

  if (list.length === 0) {
    grid.innerHTML = `<div class="empty-wallet" style="grid-column: 1/-1;">
      <h3>Konser tidak ditemukan</h3>
      <p class="muted-text">Coba ubah kata kunci pencarian atau filter kota/genre Anda.</p>
    </div>`;
    return;
  }

  grid.innerHTML = list
    .map((concert) => {
      const lowestPrice = Math.min(...concert.tiers.map((tier) => tier.price));
      return `
      <article class="concert-card">
        <div class="card-poster">
          <img src="${concert.image}" alt="${concert.title}" loading="lazy" />
          <div class="card-gradient"></div>
          <span class="card-genre">${concert.genre}</span>
          <span class="card-status">${concert.status}</span>
        </div>
        <div class="card-body">
          <div class="card-date">
            <i data-lucide="calendar" style="width:14px;height:14px;"></i>
            <span>${concert.date}</span>
          </div>
          <h3 class="card-title">${concert.title}</h3>
          <p class="card-artist">${concert.artist}</p>
          <div class="card-venue">
            <i data-lucide="map-pin" style="width:15px;height:15px;color:var(--gold-primary);"></i>
            <span>${concert.venue}, ${concert.city}</span>
          </div>
          <div class="card-footer">
            <div>
              <span class="price-label">${t('starting_from')}</span>
              <span class="price-value">${formatIDR(lowestPrice)}</span>
            </div>
            <button class="btn-primary" onclick="openBookingModal('${concert.id}')">
              <i data-lucide="ticket" style="width:16px;height:16px;"></i>
              <span>${t('btn_buy_ticket')}</span>
            </button>
          </div>
        </div>
      </article>
    `;
    })
    .join('');

  lucide.createIcons();
}

// ==========================================
// 7. MODAL PEMESANAN, DENAH KURSI & KALKULASI
// ==========================================
function openBookingModal(concertId) {
  selectedConcert = CONCERTS.find((c) => c.id === concertId);
  if (!selectedConcert) return;

  selectedTierName = selectedConcert.tiers[0].name;
  ticketQty = 1;
  promoApplied = false;
  document.getElementById('promoInput').value = '';
  document.getElementById('promoFeedback').textContent = '';

  document.getElementById('modalEventBanner').innerHTML = `
    <img src="${selectedConcert.image}" alt="${selectedConcert.title}" />
    <div>
      <span class="eyebrow">${selectedConcert.date}</span>
      <h3 style="font-size:1.2rem;">${selectedConcert.title}</h3>
      <p class="muted-text">${selectedConcert.artist} • ${selectedConcert.venue}, ${selectedConcert.city}</p>
    </div>
  `;

  renderTiers();
  syncStageHighlight();
  recalculateTotal();
  goToStep(1);

  document.getElementById('bookingModal').classList.remove('hidden');
  lucide.createIcons();
}

function closeBookingModal() {
  document.getElementById('bookingModal').classList.add('hidden');
}

function renderTiers() {
  const container = document.getElementById('tierList');
  container.innerHTML = selectedConcert.tiers
    .map(
      (tier) => `
      <div class="tier-item ${tier.name === selectedTierName ? 'selected' : ''}" onclick="selectTier('${tier.name}')">
        <div>
          <div class="tier-name">${tier.label}</div>
          <div class="tier-perk">${tier.perk}</div>
        </div>
        <div class="tier-price">${formatIDR(tier.price)}</div>
      </div>
    `
    )
    .join('');
}

function selectTier(tierName) {
  selectedTierName = tierName;
  renderTiers();
  syncStageHighlight();
  recalculateTotal();
}

function syncStageHighlight() {
  document.querySelectorAll('.zone-block').forEach((zone) => {
    zone.classList.toggle('selected', zone.getAttribute('data-zone') === selectedTierName);
  });
}

function updateQty(delta) {
  ticketQty = Math.min(8, Math.max(1, ticketQty + delta));
  document.getElementById('qtyDisplay').textContent = ticketQty;
  recalculateTotal();
}

function applyPromo() {
  const code = document.getElementById('promoInput').value.trim().toUpperCase();
  const feedback = document.getElementById('promoFeedback');
  if (code === 'TIXORA10') {
    promoApplied = true;
    feedback.textContent = 'Kode promo TIXORA10 berhasil diterapkan! Potongan 10%.';
  } else {
    promoApplied = false;
    feedback.textContent = 'Kode tidak valid. Gunakan kode: TIXORA10';
  }
  recalculateTotal();
}

function getPricingBreakdown() {
  const tierObj = selectedConcert.tiers.find((t) => t.name === selectedTierName);
  const subtotal = tierObj.price * ticketQty;
  const fee = Math.round(subtotal * 0.1);
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal + fee - discount;
  return { tierObj, subtotal, fee, discount, total };
}

function recalculateTotal() {
  const { subtotal, fee, discount, total } = getPricingBreakdown();
  document.getElementById('summarySubtotal').textContent = formatIDR(subtotal);
  document.getElementById('summaryFee').textContent = formatIDR(fee);

  const discountRow = document.getElementById('discountRow');
  if (promoApplied) {
    discountRow.classList.remove('hidden');
    document.getElementById('summaryDiscount').textContent = `- ${formatIDR(discount)}`;
  } else {
    discountRow.classList.add('hidden');
  }

  document.getElementById('summaryTotal').textContent = formatIDR(total);
  document.getElementById('step2Total').textContent = formatIDR(total);
}

function goToStep(stepNumber) {
  [1, 2, 3].forEach((num) => {
    document.getElementById(`bookingStep${num}`).classList.toggle('hidden', num !== stepNumber);
    document.getElementById(`step-ind-${num}`).classList.toggle('active', num <= stepNumber);
  });
}

// ==========================================
// 8. PEMBAYARAN & PENERBITAN E-TICKET QR
// ==========================================
function selectPayment(element, methodName) {
  selectedPaymentMethod = methodName;
  document.querySelectorAll('.pay-option').forEach((opt) => opt.classList.remove('selected'));
  element.classList.add('selected');
  element.querySelector('input').checked = true;
}

function processPayment() {
  const name = document.getElementById('buyerName').value.trim();
  const email = document.getElementById('buyerEmail').value.trim();
  const phone = document.getElementById('buyerPhone').value.trim();

  if (!name || !email || !phone) {
    alert('Mohon lengkapi Nama Lengkap, Email, dan Nomor WhatsApp pemegang tiket.');
    return;
  }

  const payBtn = document.getElementById('payNowBtn');
  payBtn.disabled = true;
  payBtn.innerHTML = '<span>Memverifikasi Pembayaran IDR...</span>';

  setTimeout(() => {
    const { tierObj, total } = getPricingBreakdown();
    const bookingCode = `TXR-${Date.now().toString(36).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`;

    const newTicket = {
      bookingCode,
      concertTitle: selectedConcert.title,
      artist: selectedConcert.artist,
      date: selectedConcert.date,
      venue: `${selectedConcert.venue}, ${selectedConcert.city}`,
      tierLabel: tierObj.label,
      qty: ticketQty,
      holderName: name,
      holderEmail: email,
      paymentMethod: selectedPaymentMethod,
      totalPaid: formatIDR(total),
      issuedAt: new Date().toLocaleDateString('id-ID')
    };

    issuedTickets.unshift(newTicket);
    localStorage.setItem('tixora_tickets', JSON.stringify(issuedTickets));
    lastIssuedOrder = newTicket;

    updateTicketBadge();
    document.getElementById('issuedTicketPreview').innerHTML = buildETicketHTML(newTicket);

    payBtn.disabled = false;
    payBtn.innerHTML = `<i data-lucide="shield-check"></i><span>${t('btn_pay_now')}</span>`;
    goToStep(3);
    lucide.createIcons();
  }, 900);
}

// ==========================================
// 9. GENERATOR QR CODE SVG DETERMINISTIK
// ==========================================
function generateQRCodeSVG(seedText, size = 140) {
  const cells = 21;
  let hash = 0;
  for (let i = 0; i < seedText.length; i++) {
    hash = (hash << 5) - hash + seedText.charCodeAt(i);
    hash |= 0;
  }

  const isFinder = (r, c) =>
    (r < 7 && c < 7) || (r < 7 && c >= cells - 7) || (r >= cells - 7 && c < 7);

  let rects = '';
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      let dark = false;
      if (isFinder(r, c)) {
        const lr = r >= cells - 7 ? r - (cells - 7) : r;
        const lc = c >= cells - 7 ? c - (cells - 7) : c;
        dark =
          lr === 0 || lr === 6 || lc === 0 || lc === 6 || (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4);
      } else {
        const val = Math.abs(Math.sin(hash + r * 31 + c * 17) * 10000);
        dark = Math.floor(val) % 2 === 0;
      }
      if (dark) {
        rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#090a0f"/>`;
      }
    }
  }

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${cells} ${cells}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">
    <rect width="${cells}" height="${cells}" fill="#ffffff"/>
    ${rects}
  </svg>`;
}

function buildETicketHTML(ticket) {
  return `
    <div class="eticket-card">
      <div class="eticket-main">
        <div class="eticket-top">
          <span class="brand-tag">TIXORA OFFICIAL E-TICKET</span>
          <span class="eticket-code">#${ticket.bookingCode}</span>
        </div>
        <h4 class="eticket-title">${ticket.concertTitle}</h4>
        <p class="muted-text">${ticket.artist}</p>

        <div class="eticket-grid">
          <div class="eticket-meta">
            <label>Tanggal & Waktu</label>
            <span>${ticket.date}</span>
          </div>
          <div class="eticket-meta">
            <label>Lokasi Venue</label>
            <span>${ticket.venue}</span>
          </div>
          <div class="eticket-meta">
            <label>Kategori & Jumlah</label>
            <span class="gold-text">${ticket.tierLabel} (${ticket.qty}x)</span>
          </div>
          <div class="eticket-meta">
            <label>Pemegang Tiket</label>
            <span>${ticket.holderName}</span>
          </div>
          <div class="eticket-meta">
            <label>Metode Pembayaran</label>
            <span>${ticket.paymentMethod}</span>
          </div>
          <div class="eticket-meta">
            <label>Total Lunas</label>
            <span>${ticket.totalPaid}</span>
          </div>
        </div>
      </div>

      <div class="eticket-qr-side">
        <div class="qr-frame">
          ${generateQRCodeSVG(ticket.bookingCode, 138)}
        </div>
        <strong style="font-size:0.8rem;letter-spacing:0.06em;">SCAN DI GERBANG MASUK</strong>
        <small class="muted-text" style="font-size:0.72rem;">Valid 1x Masuk • Anti-Duplikasi</small>
      </div>
    </div>
  `;
}

// ==========================================
// 10. NAVIGASI DOMPET TIKET & CETAK
// ==========================================
function updateTicketBadge() {
  document.getElementById('ticketCountBadge').textContent = issuedTickets.length;
}

function navigateTo(view) {
  const homeView = document.getElementById('view-home');
  const ticketsView = document.getElementById('view-tickets');

  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('data-nav') === view);
  });

  if (view === 'tickets') {
    homeView.classList.add('hidden');
    ticketsView.classList.remove('hidden');
    renderMyTickets();
  } else {
    ticketsView.classList.add('hidden');
    homeView.classList.remove('hidden');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderMyTickets() {
  const container = document.getElementById('myTicketsContainer');
  if (issuedTickets.length === 0) {
    container.innerHTML = `
      <div class="empty-wallet">
        <h3>Belum Ada E-Ticket Aktif</h3>
        <p class="muted-text" style="margin:8px 0 18px;">Tiket konser yang Anda beli akan otomatis tersimpan lengkap dengan QR Code di sini.</p>
        <button class="btn-primary" onclick="navigateTo('home')">Jelajahi Konser Sekarang</button>
      </div>
    `;
    return;
  }

  container.innerHTML = issuedTickets.map((ticket) => buildETicketHTML(ticket)).join('');
}

function finishAndViewWallet() {
  closeBookingModal();
  navigateTo('tickets');
}

function downloadTicketPrint() {
  window.print();
}