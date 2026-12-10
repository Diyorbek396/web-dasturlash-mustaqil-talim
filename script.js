/* =========================================================
   TEXNOMART — internet do‘kon interaktiv qismi
   Mahsulotlar, filtrlar, savat, sevimlilar, modal oynalar
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));

  const esc = (value) => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const formatPrice = (value) => `${new Intl.NumberFormat('uz-UZ').format(value)} so‘m`;
  const discountOf = (product) => product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0;

  /* ---------- Mahsulotlar ---------- */
  const products = [
    { id: 1, name: 'MacBook Air M3 13" 8GB/256GB', brand: 'Apple', category: 'laptops', price: 12999000, oldPrice: 14499000, rating: 4.9, reviews: 128, badge: 'sale', art: 'laptop', color: '#5b78ff', color2: '#a8c8ff', specs: ['M3 chip', '8 GB RAM', '256 GB SSD'], desc: 'Yengil, jim va juda tez. Kundalik ish va ijod uchun ideal noutbuk.' },
    { id: 2, name: 'ASUS TUF Gaming A15 Ryzen 7', brand: 'ASUS', category: 'laptops', price: 15499000, rating: 4.8, reviews: 94, badge: 'top', art: 'laptop', color: '#ff7043', color2: '#ffb199', specs: ['RTX 4060', '16 GB RAM', '144 Hz'], desc: 'Mustahkam korpus va yuqori unumdorlik — uzoq o‘yin sessiyalari uchun tayyor.' },
    { id: 3, name: 'Lenovo IdeaPad Slim 5 14"', brand: 'Lenovo', category: 'laptops', price: 8899000, rating: 4.7, reviews: 76, badge: '', art: 'laptop', color: '#4f6fa8', color2: '#9ec5e8', specs: ['Core i5', '16 GB RAM', '512 GB SSD'], desc: 'Nazuk dizayn, keng ekran va kuchli batareya — har kuni ish uchun qulay hamkor.' },
    { id: 4, name: 'Custom Gaming PC RTX 4070 Super', brand: 'TexnoBuild', category: 'computers', price: 21999000, oldPrice: 23999000, rating: 5.0, reviews: 52, badge: 'new', art: 'desktop', color: '#7b5cff', color2: '#00e0ff', specs: ['RTX 4070 Super', '32 GB DDR5', '1 TB NVMe'], desc: 'Eng so‘nggi o‘yinlarni yuqori sozlamalarda ishga tushiradigan tayyor tizim.' },
    { id: 5, name: 'HP Pavilion 27" All-in-One', brand: 'HP', category: 'computers', price: 13200000, rating: 4.6, reviews: 41, badge: '', art: 'monitor', color: '#3b68f5', color2: '#8fb4ff', specs: ['Core i7', '16 GB RAM', '27" FHD'], desc: 'Ish stolida kam joy egallaydigan, kuchli va ko‘rinishidan zamonaviy qurilma.' },
    { id: 6, name: 'Dell OptiPlex 7010 Micro', brand: 'Dell', category: 'computers', price: 10450000, rating: 4.5, reviews: 38, badge: '', art: 'desktop', color: '#4a5a7a', color2: '#9fb0cf', specs: ['Core i5', '8 GB RAM', '256 GB SSD'], desc: 'Ofis ishlari uchun ishonchli, kam quvvat sarf qiladigan kompakt kompyuter.' },
    { id: 7, name: 'Samsung Odyssey G5 27" 165Hz', brand: 'Samsung', category: 'monitors', price: 4299000, oldPrice: 4899000, rating: 4.8, reviews: 112, badge: 'sale', art: 'monitor', color: '#00a8c4', color2: '#66f0ff', specs: ['QHD', '165 Hz', '1 ms'], desc: 'Egri ekran va yuqori yangilanish tezligi bilan o‘yin tasvirini jonli qiladi.' },
    { id: 8, name: 'LG UltraGear 24GN600 144Hz', brand: 'LG', category: 'monitors', price: 3150000, rating: 4.7, reviews: 89, badge: '', art: 'monitor', color: '#5656d8', color2: '#a0a0ff', specs: ['FHD', '144 Hz', 'IPS'], desc: 'Tez javob va aniq ranglar — raqobatbardosh o‘yin uchun yaxshi tanlov.' },
    { id: 9, name: 'Logitech MX Keys Mini', brand: 'Logitech', category: 'accessories', price: 1390000, rating: 4.9, reviews: 203, badge: 'top', art: 'keyboard', color: '#3b68f5', color2: '#00c8e0', specs: ['Simsiz', 'Bluetooth', 'Mini'], desc: 'Jim bosiladigan tugmalar va ixcham o‘lcham — ish stoli uchun ideal klaviatura.' },
    { id: 10, name: 'Keychron K8 Pro mexanik klaviatura', brand: 'Keychron', category: 'accessories', price: 1790000, rating: 4.8, reviews: 67, badge: 'new', art: 'keyboard', color: '#7b5cff', color2: '#ffa8d4', specs: ['Hot-swap', 'RGB', '87 tugma'], desc: 'Mexanik tuyg‘u, sozlanadigan tugmalar va chiroyli yoritish bir qurilmada.' },
    { id: 11, name: 'Razer DeathAdder V3 simsiz', brand: 'Razer', category: 'accessories', price: 999000, rating: 4.9, reviews: 156, badge: '', art: 'mouse', color: '#18a878', color2: '#75ffc8', specs: ['30K DPI', 'Simsiz', '59 g'], desc: 'Yengil va aniq sensor — har bir harakatni yuqori aniqlikda yetkazadi.' },
    { id: 12, name: 'Sony WH-1000XM5 naushnik', brand: 'Sony', category: 'accessories', price: 3890000, oldPrice: 4400000, rating: 4.9, reviews: 184, badge: 'sale', art: 'headset', color: '#3b68f5', color2: '#8fa8ff', specs: ['ANC', '30 soat', 'Bluetooth'], desc: 'Shovqinni o‘chiroladigan tizim va yuqori sifatli tovush — sayohat uchun ajoyib.' },
    { id: 13, name: 'HyperX Cloud III naushnik', brand: 'HyperX', category: 'accessories', price: 1250000, rating: 4.7, reviews: 98, badge: '', art: 'headset', color: '#ff6b35', color2: '#ffc4a3', specs: ['7.1 sound', 'Simli', 'Qulay'], desc: 'O‘yin uchun aniq tovush va uzoq vaqt kiyishda ham qulay dizayn.' },
    { id: 14, name: 'NVIDIA GeForce RTX 4070 Super', brand: 'NVIDIA', category: 'components', price: 9990000, rating: 4.9, reviews: 73, badge: 'new', art: 'gpu', color: '#15a878', color2: '#7dffcf', specs: ['12 GB GDDR6X', 'DLSS 3', '220 W'], desc: 'Yuqori kadr tezligi va ratsionerli nurlanish uchun kuchli grafik karta.' },
    { id: 15, name: 'Samsung 990 PRO 2TB NVMe SSD', brand: 'Samsung', category: 'components', price: 2150000, rating: 4.8, reviews: 141, badge: 'top', art: 'ssd', color: '#3b68f5', color2: '#66e4f2', specs: ['2 TB', '7450 MB/s', 'PCIe 4.0'], desc: 'Tizimni soniyalarda yuklaydigan juda tez va ishonchli xotira qurilmasi.' },
    { id: 16, name: 'Corsair Vengeance 32GB DDR5', brand: 'Corsair', category: 'components', price: 1480000, rating: 4.7, reviews: 64, badge: '', art: 'ram', color: '#ff6b35', color2: '#ffd08a', specs: ['32 GB', '6000 MHz', 'CL30'], desc: 'Ko‘p vazifalilik va o‘yin uchun yuqori tezlikdagi operativ xotira to‘plami.' },
    { id: 17, name: 'Logitech C920x Pro web-kamera', brand: 'Logitech', category: 'accessories', price: 799000, rating: 4.6, reviews: 88, badge: '', art: 'webcam', color: '#4a5a7a', color2: '#a8b8d8', specs: ['1080p', 'Avtofocus', 'Mikrofon'], desc: 'Aniq tasvir va yaxshi yorug‘lik sezuvchanligi — online uchrashuvlar uchun.' },
    { id: 18, name: 'Gaming stul DXRacer Formula', brand: 'DXRacer', category: 'accessories', price: 3650000, oldPrice: 4100000, rating: 4.7, reviews: 57, badge: 'sale', art: 'chair', color: '#7b5cff', color2: '#ff6b8b', specs: ['Ergonomik', 'Bosh yostiq', '180°'], desc: 'Uzoq o‘yin va ish vaqtida orqangizni qo‘llab-quvvatlaydigan ergonomik stul.' }
  ];

  const categories = [
    { id: 'all', label: 'Barchasi' },
    { id: 'laptops', label: 'Noutbuklar' },
    { id: 'computers', label: 'Kompyuterlar' },
    { id: 'monitors', label: 'Monitorlar' },
    { id: 'components', label: 'Komponentlar' },
    { id: 'accessories', label: 'Aksesuarlar' }
  ];

  /* ---------- Saqlash ---------- */
  const readStorage = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  };

  const storedCart = readStorage('texnomart_cart', {});
  const storedFavs = readStorage('texnomart_favorites', []);

  const state = {
    category: 'all',
    brands: new Set(),
    minPrice: null,
    maxPrice: null,
    search: '',
    sort: 'popular',
    favoritesOnly: false,
    visible: 8,
    cart: storedCart && typeof storedCart === 'object' && !Array.isArray(storedCart) ? storedCart : {},
    favorites: new Set(Array.isArray(storedFavs) ? storedFavs : [])
  };

  const saveCart = () => localStorage.setItem('texnomart_cart', JSON.stringify(state.cart));
  const saveFavorites = () => localStorage.setItem('texnomart_favorites', JSON.stringify([...state.favorites]));

  /* ---------- Mahsulot rasmi (SVG) ---------- */
  function productArt(product) {
    const uid = `art${product.id}`;
    const a = product.color;
    const b = product.color2;
    const defs = `
      <defs>
        <linearGradient id="${uid}-g" x1="0" y1="0" x2="1" y2="1">
          <stop stop-color="${b}"/><stop offset="1" stop-color="${a}"/>
        </linearGradient>
        <linearGradient id="${uid}-d" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#2b3a63"/><stop offset="1" stop-color="#121c36"/>
        </linearGradient>
      </defs>`;

    let art = '';
    switch (product.art) {
      case 'laptop':
        art = `
          <path d="M78 46h164a9 9 0 0 1 9 9v97H69V55a9 9 0 0 1 9-9Z" fill="#1b2744"/>
          <rect x="78" y="55" width="164" height="88" rx="4" fill="url(#${uid}-g)"/>
          <path d="M78 143h164" stroke="#0d1730" stroke-width="2"/>
          <path d="m96 122 28-32 24 23 22-35 32 44" fill="none" stroke="#fff" stroke-width="3" opacity=".55" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M53 152h214l15 25H38l15-25Z" fill="#b4c0d8"/>
          <path d="M137 152h46l7 11h-60l7-11Z" fill="#8a98b7"/>
          <path d="M38 177h244" stroke="#8794b0" stroke-width="3" stroke-linecap="round"/>`;
        break;
      case 'desktop':
        art = `
          <rect x="94" y="20" width="132" height="182" rx="13" fill="url(#${uid}-d)"/>
          <rect x="106" y="32" width="108" height="158" rx="9" fill="#0c1630" stroke="${b}" stroke-width="2" opacity=".95"/>
          <rect x="112" y="40" width="5" height="142" rx="3" fill="${b}" opacity=".9"/>
          <circle cx="163" cy="76" r="24" fill="#111d3b" stroke="${b}" stroke-width="3"/>
          <circle cx="163" cy="134" r="24" fill="#111d3b" stroke="${a}" stroke-width="3"/>
          <circle cx="163" cy="76" r="7" fill="${a}"/><circle cx="163" cy="134" r="7" fill="${b}"/>
          <path d="M163 52v48M139 76h48M163 110v48M139 134h48" stroke="#32446f" stroke-width="3"/>
          <rect x="226" y="46" width="4" height="130" rx="2" fill="${a}"/>`;
        break;
      case 'monitor':
        art = `
          <rect x="40" y="34" width="240" height="136" rx="11" fill="#1b2744"/>
          <rect x="49" y="43" width="222" height="118" rx="5" fill="url(#${uid}-g)"/>
          <path d="M49 130h222v31a5 5 0 0 1-5 5H54a5 5 0 0 1-5-5v-31Z" fill="#0d1730" opacity=".45"/>
          <circle cx="78" cy="68" r="5" fill="#fff" opacity=".5"/>
          <path d="m92 132 40-48 32 32 30-43 42 59" fill="none" stroke="#fff" stroke-width="3" opacity=".5" stroke-linejoin="round"/>
          <rect x="148" y="170" width="24" height="22" fill="#354463"/>
          <rect x="110" y="190" width="100" height="10" rx="5" fill="#273551"/>`;
        break;
      case 'keyboard':
        art = `
          <path d="M40 78h240l-15 88H55L40 78Z" fill="${a}"/>
          <path d="M55 90h210l-11 62H66L55 90Z" fill="#16223f"/>
          ${Array.from({ length: 4 }, (_, row) => Array.from({ length: 14 }, (_, col) => {
            const x = 61 + col * 14.4;
            const y = 96 + row * 14;
            const fill = (row === 3 && col > 3 && col < 10) ? b : '#465882';
            return `<rect x="${x.toFixed(1)}" y="${y}" width="11" height="9" rx="2" fill="${fill}"/>`;
          }).join('')).join('')}
          <rect x="126" y="158" width="68" height="6" rx="3" fill="${b}"/>`;
        break;
      case 'mouse':
        art = `
          <path d="M160 32c36 0 56 28 56 70v32c0 34-24 56-56 56s-56-22-56-56v-32c0-42 20-70 56-70Z" fill="url(#${uid}-d)"/>
          <path d="M160 42c28 0 44 24 44 60v30c0 26-18 44-44 44s-44-18-44-44v-30c0-36 16-60 44-60Z" fill="url(#${uid}-g)" opacity=".9"/>
          <path d="M160 42v62" stroke="#0d1730" stroke-width="2" opacity=".6"/>
          <rect x="156" y="52" width="8" height="22" rx="4" fill="#fff" opacity=".85"/>
          <path d="M160 190v12" stroke="#31426c" stroke-width="4" stroke-linecap="round"/>`;
        break;
      case 'headset':
        art = `
          <path d="M82 132v-34a78 78 0 0 1 156 0v34" fill="none" stroke="#16223f" stroke-width="20" stroke-linecap="round"/>
          <path d="M82 112v-14a78 78 0 0 1 156 0v14" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" opacity=".75"/>
          <rect x="58" y="112" width="50" height="80" rx="23" fill="url(#${uid}-d)"/>
          <rect x="212" y="112" width="50" height="80" rx="23" fill="url(#${uid}-d)"/>
          <rect x="70" y="124" width="26" height="56" rx="13" fill="${a}"/>
          <rect x="224" y="124" width="26" height="56" rx="13" fill="${a}"/>
          <path d="M108 182c12 18 92 18 104 0" fill="none" stroke="#16223f" stroke-width="5"/>`;
        break;
      case 'gpu':
        art = `
          <rect x="26" y="58" width="268" height="104" rx="11" fill="url(#${uid}-d)"/>
          <rect x="26" y="58" width="268" height="104" rx="11" fill="none" stroke="${b}" stroke-width="2" opacity=".65"/>
          <circle cx="98" cy="110" r="37" fill="#0b1530" stroke="${b}" stroke-width="3"/>
          <circle cx="204" cy="110" r="37" fill="#0b1530" stroke="${b}" stroke-width="3"/>
          ${[98, 204].map((cx) => `<circle cx="${cx}" cy="110" r="9" fill="${a}"/><path d="M${cx} 74v72M62 110h72M${cx - 25} 87l50 46M${cx + 25} 87l-50 46" stroke="#354a7a" stroke-width="4"/>`).join('')}
          <rect x="278" y="72" width="18" height="76" rx="3" fill="${a}"/>
          <rect x="26" y="158" width="190" height="6" rx="3" fill="${b}" opacity=".8"/>`;
        break;
      case 'ssd':
        art = `
          <rect x="58" y="80" width="204" height="70" rx="9" fill="#1b2744"/>
          <rect x="70" y="92" width="112" height="46" rx="4" fill="#0d1730"/>
          <path d="M80 100h92v30H80z" fill="#24345c"/>
          <rect x="192" y="92" width="58" height="46" rx="4" fill="url(#${uid}-g)"/>
          <path d="M58 150h204" stroke="${b}" stroke-width="4" stroke-linecap="round"/>
          <circle cx="246" cy="115" r="7" fill="#fff" opacity=".6"/>`;
        break;
      case 'ram':
        art = `
          <rect x="44" y="82" width="232" height="62" rx="7" fill="url(#${uid}-d)"/>
          <rect x="56" y="94" width="94" height="38" rx="5" fill="${a}" opacity=".9"/>
          <rect x="170" y="94" width="94" height="38" rx="5" fill="${a}" opacity=".9"/>
          <path d="M70 144v14M90 144v14M110 144v14M130 144v14M190 144v14M210 144v14M230 144v14M250 144v14" stroke="${b}" stroke-width="5" stroke-linecap="round"/>
          <path d="M56 101h94M170 101h94" stroke="#fff" stroke-width="2" opacity=".25"/>`;
        break;
      case 'webcam':
        art = `
          <path d="M112 66 96 44h128l-16 22" fill="#2a3a62"/>
          <rect x="108" y="62" width="104" height="84" rx="24" fill="url(#${uid}-d)"/>
          <circle cx="160" cy="104" r="31" fill="#0b1530" stroke="${b}" stroke-width="3"/>
          <circle cx="160" cy="104" r="16" fill="url(#${uid}-g)"/>
          <circle cx="154" cy="98" r="5" fill="#fff" opacity=".6"/>
          <circle cx="190" cy="76" r="4" fill="${a}"/>
          <path d="M132 146v22h56v-22" fill="#2a3a62"/>
          <path d="M116 168h88" stroke="#3b4d7c" stroke-width="6" stroke-linecap="round"/>`;
        break;
      case 'chair':
        art = `
          <path d="M113 26h94a17 17 0 0 1 17 17v99H96V43a17 17 0 0 1 17-17Z" fill="url(#${uid}-d)"/>
          <path d="M114 44h92v82h-92z" fill="${a}" opacity=".8"/>
          <path d="M132 46v78M188 46v78" stroke="${b}" stroke-width="4" opacity=".6"/>
          <rect x="82" y="142" width="156" height="26" rx="13" fill="#1b2744"/>
          <rect x="96" y="148" width="128" height="14" rx="7" fill="${a}" opacity=".7"/>
          <path d="M160 168v20M160 188l-34 20M160 188l34 20M160 188v14" stroke="#2a3a62" stroke-width="7" stroke-linecap="round"/>`;
        break;
      default:
        art = `<rect x="70" y="60" width="180" height="110" rx="14" fill="url(#${uid}-g)"/>`;
    }

    return `<svg class="product-art-svg" viewBox="0 0 320 220" role="img" aria-label="${esc(product.name)}">${defs}<ellipse cx="160" cy="202" rx="116" ry="9" fill="#0b1b3a" opacity=".09"/>${art}</svg>`;
  }

  const findProduct = (id) => products.find((product) => product.id === Number(id));

  /* ---------- Toast ---------- */
  const toastContainer = $('#toastContainer');
  function toast(message, type = 'success') {
    const icon = type === 'error' ? 'i-close' : type === 'heart' ? 'i-heart' : 'i-check';
    const node = document.createElement('div');
    node.className = `toast ${type === 'error' ? 'is-error' : ''} ${type === 'heart' ? 'is-success' : ''}`;
    node.innerHTML = `<svg class="icon"><use href="#${icon}"></use></svg><span>${esc(message)}</span>`;
    toastContainer.appendChild(node);
    setTimeout(() => {
      node.classList.add('is-out');
      setTimeout(() => node.remove(), 250);
    }, 2800);
  }

  /* ---------- Savat ---------- */
  const cartDrawer = $('#cartDrawer');
  const drawerOverlay = $('#drawerOverlay');
  const cartItems = $('#cartItems');
  const cartTotal = $('#cartTotal');
  const savedRow = $('#savedRow');
  const checkoutBtn = $('#checkoutBtn');
  const checkoutContent = $('#checkoutContent');
  const checkoutHTML = checkoutContent.innerHTML;

  const cartEntries = () => Object.keys(state.cart)
    .map((id) => ({ product: findProduct(id), qty: Number(state.cart[id]) || 0 }))
    .filter((entry) => entry.product && entry.qty > 0);

  const cartCount = () => cartEntries().reduce((sum, entry) => sum + entry.qty, 0);

  function addButtonHTML(product) {
    const inCart = Boolean(state.cart[product.id]);
    return `<svg class="icon"><use href="#${inCart ? 'i-check' : 'i-cart'}"></use></svg>${inCart ? 'Savatda bor' : 'Savatga qo‘shish'}`;
  }

  function renderCart() {
    const entries = cartEntries();
    const total = entries.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0);
    const saved = entries.reduce((sum, entry) => {
      const old = entry.product.oldPrice || entry.product.price;
      return sum + (old - entry.product.price) * entry.qty;
    }, 0);

    if (entries.length) {
      cartItems.innerHTML = entries.map(({ product, qty }) => `
        <div class="cart-item" data-id="${product.id}">
          <div class="cart-item-media">${productArt(product)}</div>
          <div>
            <div class="cart-item-top">
              <span class="cart-item-name">${esc(product.name)}</span>
              <button type="button" class="cart-remove" data-action="cart-remove" data-id="${product.id}" aria-label="O‘chirish"><svg class="icon"><use href="#i-trash"></use></svg></button>
            </div>
            <div class="cart-item-price">${formatPrice(product.price)}</div>
            <div class="cart-item-bottom">
              <div class="qty-stepper">
                <button type="button" data-cart-step="-1" data-id="${product.id}" aria-label="Sonini kamaytirish"><svg class="icon"><use href="#i-minus"></use></svg></button>
                <span>${qty}</span>
                <button type="button" data-cart-step="1" data-id="${product.id}" aria-label="Sonini ko‘paytirish"><svg class="icon"><use href="#i-plus"></use></svg></button>
              </div>
              <span class="cart-item-subtotal">${formatPrice(product.price * qty)}</span>
            </div>
          </div>
        </div>`).join('');
    } else {
      cartItems.innerHTML = `
        <div class="cart-empty">
          <span class="empty-icon"><svg class="icon"><use href="#i-cart"></use></svg></span>
          <h3>Savat bo‘sh</h3>
          <p>Katalogdan o‘zingizga yoqqan mahsulotlarni qo‘shing.</p>
          <a href="#catalog" class="btn btn-primary" data-close-cart>Katalogga o‘tish</a>
        </div>`;
    }

    cartTotal.textContent = formatPrice(total);
    savedRow.hidden = saved <= 0;
    savedRow.textContent = `Tejashingiz: ${formatPrice(saved)}`;
    checkoutBtn.disabled = entries.length === 0;
    $('#drawerSubtitle').textContent = `${entries.length} ta mahsulot tanlangan`;
    updateCounts();
    syncAddButtons();
  }

  function updateCounts() {
    const count = cartCount();
    const cartCountEl = $('#cartCount');
    cartCountEl.textContent = count > 99 ? '99+' : count;
    cartCountEl.classList.toggle('is-hidden', count === 0);
    const favCountEl = $('#favCount');
    favCountEl.textContent = state.favorites.size;
    favCountEl.classList.toggle('is-hidden', state.favorites.size === 0);
  }

  function syncAddButtons() {
    $$('.add-to-cart').forEach((button) => {
      const product = findProduct(button.closest('.product-card')?.dataset.id);
      if (!product) return;
      button.classList.toggle('is-added', Boolean(state.cart[product.id]));
      button.innerHTML = addButtonHTML(product);
    });
  }

  function addToCart(id, qty = 1, showToast = true) {
    const product = findProduct(id);
    if (!product) return;
    state.cart[id] = (Number(state.cart[id]) || 0) + qty;
    saveCart();
    renderCart();
    if (showToast) toast(`${product.name} savatga qo‘shildi`);
  }

  function updateBodyLock() {
    const anyModal = $('.modal.is-open');
    const locked = Boolean(anyModal) || cartDrawer.classList.contains('is-open') || $('#mainNav').classList.contains('is-open');
    document.body.classList.toggle('no-scroll', locked);
  }

  function openCart() {
    drawerOverlay.hidden = false;
    cartDrawer.classList.add('is-open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    updateBodyLock();
  }

  function closeCart() {
    cartDrawer.classList.remove('is-open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    drawerOverlay.hidden = true;
    updateBodyLock();
  }

  /* ---------- Modal oynalar ---------- */
  let lastFocused = null;
  function openModal(modal) {
    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    updateBodyLock();
    setTimeout(() => modal.querySelector('.modal-close')?.focus(), 0);
  }

  function closeModal(modal) {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    updateBodyLock();
    if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
  }

  function openQuickView(id) {
    const product = findProduct(id);
    if (!product) return;
    const badge = product.badge
      ? `<span class="quick-badge ${product.badge === 'new' ? 'badge-new' : product.badge === 'top' ? 'badge-top' : ''}">${product.badge === 'sale' ? `-${discountOf(product)}%` : product.badge === 'new' ? 'YANGI' : 'TOP'}</span>`
      : '';

    $('#quickContent').innerHTML = `
      <div class="quick-layout">
        <div class="quick-media">${productArt(product)}</div>
        <div class="quick-info">
          <span class="product-brand">${esc(product.brand)} · ${esc(categories.find((c) => c.id === product.category)?.label || '')}</span>
          <h2 id="quickTitle">${esc(product.name)}</h2>
          <div class="quick-rating"><svg class="icon"><use href="#i-star"></use></svg><strong>${product.rating}</strong><span>${product.reviews} ta sharh</span></div>
          <div class="quick-price">${formatPrice(product.price)} ${badge}</div>
          ${product.oldPrice ? `<span class="quick-old">${formatPrice(product.oldPrice)}</span>` : ''}
          <p class="quick-desc">${esc(product.desc)}</p>
          <div class="quick-specs">${product.specs.map((spec) => `<div><svg class="icon"><use href="#i-check"></use></svg>${esc(spec)}</div>`).join('')}</div>
          <div class="quick-actions">
            <div class="qty-stepper">
              <button type="button" data-quick-step="-1" aria-label="Sonini kamaytirish"><svg class="icon"><use href="#i-minus"></use></svg></button>
              <span id="quickQty">1</span>
              <button type="button" data-quick-step="1" aria-label="Sonini ko‘paytirish"><svg class="icon"><use href="#i-plus"></use></svg></button>
            </div>
            <button type="button" class="btn btn-primary" data-action="quick-add" data-id="${product.id}"><svg class="icon"><use href="#i-cart"></use></svg> Savatga qo‘shish</button>
            <button type="button" class="icon-btn ${state.favorites.has(product.id) ? 'is-active' : ''}" data-action="fav" data-id="${product.id}" title="Sevimlilarga qo‘shish" aria-label="Sevimlilarga qo‘shish" style="border:1px solid var(--line)"><svg class="icon"><use href="#i-heart"></use></svg></button>
          </div>
        </div>
      </div>`;
    openModal($('#quickView'));
  }

  function openCheckout() {
    const entries = cartEntries();
    if (!entries.length) return;
    checkoutContent.innerHTML = checkoutHTML;
    const total = entries.reduce((sum, entry) => sum + entry.product.price * entry.qty, 0);
    $('#checkoutSummary', checkoutContent).innerHTML = `<span>${entries.length} ta mahsulot</span><strong>${formatPrice(total)}</strong>`;
    closeCart();
    openModal($('#checkoutModal'));
  }

  /* ---------- Filtrlar va katalog ---------- */
  const categoryFilters = $('#categoryFilters');
  const brandFilters = $('#brandFilters');
  const productGrid = $('#productGrid');
  const loadMore = $('#loadMore');
  const activeFilters = $('#activeFilters');
  const resultCount = $('#resultCount');

  const brandList = [...new Set(products.map((product) => product.brand))].sort((a, b) => a.localeCompare(b, 'uz'));

  function renderFilterOptions() {
    categoryFilters.innerHTML = categories.map((category) => {
      const count = category.id === 'all' ? products.length : products.filter((product) => product.category === category.id).length;
      return `<label><input type="radio" name="product-category" value="${category.id}" ${state.category === category.id ? 'checked' : ''}><span>${category.label}</span><span class="opt-count">${count}</span></label>`;
    }).join('');

    brandFilters.innerHTML = brandList.map((brand) => {
      const count = products.filter((product) => product.brand === brand).length;
      return `<label><input type="checkbox" value="${esc(brand)}" ${state.brands.has(brand) ? 'checked' : ''}><span>${esc(brand)}</span><span class="opt-count">${count}</span></label>`;
    }).join('');
  }

  function filteredProducts() {
    const query = state.search.trim().toLowerCase();
    const list = products.filter((product) => {
      if (state.category !== 'all' && product.category !== state.category) return false;
      if (state.brands.size && !state.brands.has(product.brand)) return false;
      if (state.minPrice !== null && product.price < state.minPrice) return false;
      if (state.maxPrice !== null && product.price > state.maxPrice) return false;
      if (state.favoritesOnly && !state.favorites.has(product.id)) return false;
      if (query) {
        const haystack = `${product.name} ${product.brand} ${product.category} ${product.specs.join(' ')}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    switch (state.sort) {
      case 'price-asc': return list.sort((a, b) => a.price - b.price);
      case 'price-desc': return list.sort((a, b) => b.price - a.price);
      case 'rating': return list.sort((a, b) => b.rating - a.rating || b.reviews - a.reviews);
      case 'discount': return list.sort((a, b) => discountOf(b) - discountOf(a));
      default: return list.sort((a, b) => b.reviews - a.reviews);
    }
  }

  function renderActiveFilters() {
    const chips = [];
    if (state.category !== 'all') {
      chips.push({ key: 'category', text: categories.find((c) => c.id === state.category)?.label || state.category });
    }
    state.brands.forEach((brand) => chips.push({ key: `brand:${brand}`, text: brand }));
    if (state.minPrice !== null || state.maxPrice !== null) {
      const min = state.minPrice === null ? '0' : new Intl.NumberFormat('uz-UZ').format(state.minPrice);
      const max = state.maxPrice === null ? '∞' : new Intl.NumberFormat('uz-UZ').format(state.maxPrice);
      chips.push({ key: 'price', text: `${min} – ${max} so‘m` });
    }
    if (state.search) chips.push({ key: 'search', text: `Qidiruv: ${state.search}` });
    if (state.favoritesOnly) chips.push({ key: 'favorites', text: 'Sevimlilar' });

    activeFilters.innerHTML = chips.map((chip) => `
      <span class="filter-chip">${esc(chip.text)}<button type="button" data-chip="${esc(chip.key)}" aria-label="Filtrni o‘chirish"><svg class="icon"><use href="#i-close"></use></svg></button></span>
    `).join('');
  }

  function renderProducts() {
    const list = filteredProducts();
    const shown = list.slice(0, state.visible);

    resultCount.innerHTML = `<strong>${list.length}</strong> ta mahsulot topildi`;
    loadMore.hidden = list.length <= state.visible;
    renderActiveFilters();

    if (!list.length) {
      productGrid.innerHTML = `
        <div class="empty-state">
          <svg class="icon"><use href="#i-search"></use></svg>
          <h3>Hech narsa topilmadi</h3>
          <p>Filtrlarni o‘zgartirib yoki boshqa so‘z bilan qidirib ko‘ring.</p>
          <button type="button" class="btn btn-primary" data-action="reset">Filtrlarni tiriklash</button>
        </div>`;
      return;
    }

    productGrid.innerHTML = shown.map((product) => {
      const badgeText = product.badge === 'sale' ? `-${discountOf(product)}%` : product.badge === 'new' ? 'YANGI' : 'TOP';
      const badgeClass = product.badge === 'new' ? 'badge-new' : product.badge === 'top' ? 'badge-top' : '';
      return `
        <article class="product-card ${state.favorites.has(product.id) ? 'is-fav' : ''}" data-id="${product.id}">
          <div class="product-media">
            ${product.badge ? `<span class="product-badge ${badgeClass}">${badgeText}</span>` : ''}
            <button type="button" class="fav-btn" data-action="fav" data-id="${product.id}" aria-label="Sevimlilarga qo‘shish" title="Sevimlilarga qo‘shish"><svg class="icon"><use href="#i-heart"></use></svg></button>
            ${productArt(product)}
          </div>
          <div class="product-info">
            <span class="product-brand">${esc(product.brand)}</span>
            <h3 class="product-name">${esc(product.name)}</h3>
            <div class="product-rating"><svg class="icon"><use href="#i-star"></use></svg><strong>${product.rating}</strong><span>(${product.reviews} sharh)</span></div>
            <div class="product-specs">${product.specs.map((spec) => `<span>${esc(spec)}</span>`).join('')}</div>
            <div class="price-row">
              <div><div class="price">${formatPrice(product.price)}</div>${product.oldPrice ? `<div class="old-price">${formatPrice(product.oldPrice)}</div>` : ''}</div>
            </div>
            <button type="button" class="add-to-cart ${state.cart[product.id] ? 'is-added' : ''}" data-action="add" data-id="${product.id}">${addButtonHTML(product)}</button>
            <button type="button" class="link-btn quick-btn" data-action="quick" data-id="${product.id}" style="align-self:flex-start;padding:2px 0">Batafsil ko‘rish →</button>
          </div>
        </article>`;
    }).join('');

    syncAddButtons();
    $$('.nav-link[data-category]').forEach((link) => link.classList.toggle('active', link.dataset.category === state.category));
  }

  function render() {
    renderFilterOptions();
    renderProducts();
    renderCart();
  }

  function resetFilters() {
    state.category = 'all';
    state.brands.clear();
    state.minPrice = null;
    state.maxPrice = null;
    state.search = '';
    state.sort = 'popular';
    state.favoritesOnly = false;
    state.visible = 8;
    $('#searchInput').value = '';
    $('#minPrice').value = '';
    $('#maxPrice').value = '';
    $('#sortSelect').value = 'popular';
    $('#favoritesBtn').classList.remove('is-active');
    render();
  }

  function setCategory(category) {
    state.category = category;
    state.visible = 8;
    render();
    $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ---------- Hodisalar ---------- */
  // Kategoriya bo‘yicha havolalar va kartochkalar
  document.addEventListener('click', (event) => {
    const categoryEl = event.target.closest('[data-category]');
    if (categoryEl) {
      event.preventDefault();
      closeMenu();
      setCategory(categoryEl.dataset.category);
      return;
    }
    if (event.target.closest('[data-close-cart]')) closeCart();
  });

  // Mahsulot kartochkalari ichidagi harakatlar
  document.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;
    const action = actionEl.dataset.action;
    const id = actionEl.dataset.id;

    if (action === 'add') {
      addToCart(id);
      actionEl.classList.add('is-added');
    } else if (action === 'quick-add') {
      const qty = Number($('#quickQty')?.textContent) || 1;
      addToCart(id, qty);
      closeModal($('#quickView'));
      openCart();
    } else if (action === 'quick') {
      openQuickView(id);
    } else if (action === 'fav') {
      const product = findProduct(id);
      if (!product) return;
      if (state.favorites.has(product.id)) {
        state.favorites.delete(product.id);
        toast(`${product.name} sevimlilardan o‘chirildi`, 'heart');
      } else {
        state.favorites.add(product.id);
        toast(`${product.name} sevimlilarga qo‘shildi`, 'heart');
      }
      saveFavorites();
      updateCounts();
      $$(`[data-action="fav"][data-id="${product.id}"]`).forEach((button) => {
        button.classList.toggle('is-active', state.favorites.has(product.id));
      });
      renderProducts();
      if (state.favoritesOnly) renderProducts();
    } else if (action === 'cart-remove') {
      delete state.cart[id];
      saveCart();
      renderCart();
      toast('Mahsulot savatdan o‘chirildi', 'error');
    } else if (action === 'reset') {
      resetFilters();
    }
  });

  // Miqdor tugmalari
  document.addEventListener('click', (event) => {
    const cartStep = event.target.closest('[data-cart-step]');
    if (cartStep) {
      const id = cartStep.dataset.id;
      const step = Number(cartStep.dataset.cartStep);
      const next = (Number(state.cart[id]) || 0) + step;
      if (next <= 0) delete state.cart[id];
      else state.cart[id] = next;
      saveCart();
      renderCart();
      return;
    }

    const quickStep = event.target.closest('[data-quick-step]');
    if (quickStep) {
      const valueEl = $('#quickQty');
      const next = (Number(valueEl.textContent) || 1) + Number(quickStep.dataset.quickStep);
      valueEl.textContent = Math.min(Math.max(next, 1), 20);
    }
  });

  // Filtr chipini o‘chirish
  activeFilters.addEventListener('click', (event) => {
    const chip = event.target.closest('[data-chip]');
    if (!chip) return;
    const key = chip.dataset.chip;
    if (key === 'category') state.category = 'all';
    else if (key.startsWith('brand:')) state.brands.delete(key.slice(6));
    else if (key === 'price') {
      state.minPrice = null;
      state.maxPrice = null;
      $('#minPrice').value = '';
      $('#maxPrice').value = '';
    } else if (key === 'search') {
      state.search = '';
      $('#searchInput').value = '';
    } else if (key === 'favorites') {
      state.favoritesOnly = false;
      $('#favoritesBtn').classList.remove('is-active');
    }
    state.visible = 8;
    renderProducts();
  });

  categoryFilters.addEventListener('change', (event) => {
    if (event.target.name !== 'product-category') return;
    state.category = event.target.value;
    state.visible = 8;
    renderProducts();
  });

  brandFilters.addEventListener('change', (event) => {
    const input = event.target.closest('input[type="checkbox"]');
    if (!input) return;
    if (input.checked) state.brands.add(input.value);
    else state.brands.delete(input.value);
    state.visible = 8;
    renderProducts();
  });

  $('#minPrice').addEventListener('input', (event) => {
    state.minPrice = event.target.value === '' ? null : Number(event.target.value);
    state.visible = 8;
    renderProducts();
  });

  $('#maxPrice').addEventListener('input', (event) => {
    state.maxPrice = event.target.value === '' ? null : Number(event.target.value);
    state.visible = 8;
    renderProducts();
  });

  $('#sortSelect').addEventListener('change', (event) => {
    state.sort = event.target.value;
    renderProducts();
  });

  $('#searchInput').addEventListener('input', (event) => {
    state.search = event.target.value.trim();
    state.visible = 8;
    renderProducts();
  });

  $('#searchForm').addEventListener('submit', (event) => {
    event.preventDefault();
    $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  loadMore.addEventListener('click', () => {
    state.visible += 8;
    renderProducts();
  });

  $('#resetFilters').addEventListener('click', resetFilters);

  $('#favoritesBtn').addEventListener('click', () => {
    state.favoritesOnly = !state.favoritesOnly;
    $('#favoritesBtn').classList.toggle('is-active', state.favoritesOnly);
    state.visible = 8;
    renderProducts();
    $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (!state.favorites.size) toast('Hali sevimli mahsulot qo‘shilmagan', 'error');
  });

  // Savat
  $('#cartBtn').addEventListener('click', openCart);
  $('#closeCart').addEventListener('click', closeCart);
  drawerOverlay.addEventListener('click', closeCart);
  $('#continueShopping').addEventListener('click', () => {
    closeCart();
    $('#catalog').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  checkoutBtn.addEventListener('click', openCheckout);

  // Modal yopish
  $$('[data-close-modal]').forEach((button) => {
    button.addEventListener('click', () => closeModal($(`#${button.dataset.closeModal}`)));
  });

  // Buyurtma formasi
  $('#checkoutModal').addEventListener('submit', (event) => {
    if (event.target.id !== 'checkoutForm') return;
    event.preventDefault();
    const name = new FormData(event.target).get('name');
    state.cart = {};
    saveCart();
    renderCart();
    checkoutContent.innerHTML = `
      <div class="checkout-success">
        <span class="success-icon"><svg class="icon"><use href="#i-check"></use></svg></span>
        <h2>Buyurtma qabul qilindi!</h2>
        <p>Rahmat, ${esc(name)}. Buyurtma raqami <strong>#TM-${Math.floor(100000 + Math.random() * 900000)}</strong>. Tez orada sizga aloqaga chiqamiz.</p>
        <button type="button" class="btn btn-primary" data-action="close-success">Yaxshi</button>
      </div>`;
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('[data-action="close-success"]')) return;
    closeModal($('#checkoutModal'));
  });

  // Yangiliklar
  $('#newsletterForm').addEventListener('submit', (event) => {
    event.preventDefault();
    const input = $('#newsletterEmail');
    toast(`${input.value} manzili obuna qilindi`);
    input.value = '';
  });

  // Mobil menyu
  const menuToggle = $('#menuToggle');
  const mainNav = $('#mainNav');
  function closeMenu() {
    mainNav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    updateBodyLock();
  }
  menuToggle.addEventListener('click', () => {
    const open = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    updateBodyLock();
  });

  // Header holati
  const header = $('#header');
  const handleScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Escape tugmasi
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    $$('.modal.is-open').forEach(closeModal);
    closeCart();
    closeMenu();
  });

  // Klaviatura tugmalarini to‘ldirish (hero)
  $$('.keys').forEach((keyboard) => {
    keyboard.innerHTML = Array.from({ length: 28 }, () => '<i></i>').join('');
  });

  /* ---------- Boshlang‘ich render ---------- */
  render();
});
