// ===========================================================
// OBSID — shop logic: products, categories, cart, modal, checkout
// ===========================================================

// ---------- TELEGRAM CONFIG ----------
// Замени ці два значення, щоб замовлення приходили тобі в Telegram.
// 1) Створи бота через @BotFather в Telegram -> отримаєш TELEGRAM_BOT_TOKEN
// 2) Напиши боту /start, потім відкрий https://api.telegram.org/bot<ТВІЙ_ТОКЕН>/getUpdates
//    і знайди "chat":{"id":ЧИСЛО} -- це твій TELEGRAM_CHAT_ID
const TELEGRAM_BOT_TOKEN = "ВСТАВЬ_ТОКЕН_БОТА_СЮДА";
const TELEGRAM_CHAT_ID   = "ВСТАВЬ_СВОЙ_CHAT_ID_СЮДА";

// ---------- CATEGORIES ----------
const CATEGORIES = [
  { key: "all",       label: { uk: "Усі", en: "All" } },
  { key: "hoodies",   label: { uk: "Худі та світшоти", en: "Hoodies & sweatshirts" } },
  { key: "tshirts",   label: { uk: "Футболки", en: "T-shirts" } },
  { key: "outerwear", label: { uk: "Куртки та овершоти", en: "Jackets & overshirts" } },
  { key: "knitwear",  label: { uk: "Трикотаж", en: "Knitwear" } },
  { key: "shorts",    label: { uk: "Шорти", en: "Shorts" } },
  { key: "beachwear", label: { uk: "Пляжне", en: "Beachwear" } },
  { key: "caps",      label: { uk: "Кепки", en: "Caps" } }
];

// ---------- SIZE CHARTS (per category, in cm) ----------
// Стандартні таблиці заміру по типу виробу — використовуються на сторінці
// size-guide.html та підказкою в картці товару.
const SIZE_CHARTS = {
  tshirts: {
    title: { uk: "Футболки", en: "T-Shirts" },
    cols: ["S","M","L","XL"],
    rows: [
      { label: { uk: "Ширина грудей, см", en: "Chest width, cm" }, values: [49,52,55,58] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [68,70,72,74] }
    ]
  },
  hoodies: {
    title: { uk: "Худі та світшоти", en: "Hoodies & Sweatshirts" },
    cols: ["S","M","L","XL"],
    rows: [
      { label: { uk: "Ширина грудей, см", en: "Chest width, cm" }, values: [54,57,60,63] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [70,72,74,76] },
      { label: { uk: "Довжина рукава, см", en: "Sleeve length, cm" }, values: [63,65,67,69] }
    ]
  },
  outerwear: {
    title: { uk: "Куртки та овершоти", en: "Jackets & Overshirts" },
    cols: ["S","M","L","XL"],
    rows: [
      { label: { uk: "Ширина грудей, см", en: "Chest width, cm" }, values: [56,59,62,65] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [72,74,76,78] }
    ]
  },
  knitwear: {
    title: { uk: "Трикотаж", en: "Knitwear" },
    cols: ["S","M","L","XL"],
    rows: [
      { label: { uk: "Ширина грудей, см", en: "Chest width, cm" }, values: [52,55,58,61] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [66,68,70,72] }
    ]
  },
  shorts: {
    title: { uk: "Шорти", en: "Shorts" },
    cols: ["28","29","30","S","M","L"],
    rows: [
      { label: { uk: "Обхват талії, см", en: "Waist, cm" }, values: [72,74,76,80,84,88] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [48,49,50,51,52,53] }
    ]
  },
  beachwear: {
    title: { uk: "Пляжне", en: "Beachwear" },
    cols: ["S","M","L"],
    rows: [
      { label: { uk: "Обхват талії, см", en: "Waist, cm" }, values: [78,84,90] },
      { label: { uk: "Довжина, см", en: "Length, cm" }, values: [44,46,48] }
    ]
  },
  caps: {
    title: { uk: "Кепки", en: "Caps" },
    cols: ["One size"],
    rows: [
      { label: { uk: "Обхват голови, см", en: "Head circumference, cm" }, values: ["54–60 (регулюється)"] }
    ]
  }
};

// ---------- PRODUCT CATALOG ----------
// Поле `stock` — залишок по кожному розміру. Якщо stock === 1 для розміру —
// на сайті покажеться позначка "Останній розмір".
const PRODUCTS = [
  { id:"cp-zip-hoodie-grey", brand:"C.P. Company", brandKey:"cp", category:"hoodies", sku:"20CMSS081A-002246G", color:"Grey 888", title:"Zip Hoodie, сіре", price:11160, img:"product-1.jpg", desc:"Худі на блискавці із щільного флісу. Прямий крій, кишеня-кенгуру, фірмова лінза на капюшоні.", stock:{ "M":1 } },
  { id:"cp-sweatshirt-mgreen", brand:"C.P. Company", brandKey:"cp", category:"hoodies", sku:"20CMSS711A-002246G", color:"M.Green 610", title:"Sweatshirt, оливкове", price:8990, img:"product-2.jpg", desc:"Базовий світшот щільної бавовни. М'який начіс, прямий крій без зайвого декору.", stock:{ "S":1,"M":1,"L":1 } },
  { id:"cp-tshirt-black", brand:"C.P. Company", brandKey:"cp", category:"tshirts", sku:"20CMTS084A-005100W", color:"Black 809", title:"T-Shirt, чорна", price:5390, img:"product-3.jpg", desc:"Базова футболка щільної бавовни 220г. Чистий крій без зайвих деталей.", stock:{ "S":1,"M":1 } },
  { id:"cp-tshirt-grey", brand:"C.P. Company", brandKey:"cp", category:"tshirts", sku:"20CMTS120A-110580W", color:"Grey 888", title:"T-Shirt, сіра", price:6890, img:"product-4.jpg", desc:"Футболка з фірмовою деталізацією. Щільна бавовна, зручна посадка.", stock:{ "S":1 } },
  { id:"cp-tshirt-navy", brand:"C.P. Company", brandKey:"cp", category:"tshirts", sku:"20CMTS723A-005100W", color:"Navy 668", title:"T-Shirt, синя", price:5500, img:"product-5.jpg", desc:"Футболка темно-синього кольору. Бавовна 100%, базовий крій на щодень.", stock:{ "S":1,"M":1 } },
  { id:"si-overshirt-black-a23", brand:"Stone Island", brandKey:"si", category:"outerwear", sku:"L1S151200002-S0A23", color:"Black V0029", title:"Overshirt, чорна", price:30899, img:"product-6.jpg", desc:"Технічна сорочка-куртка щільного плетіння. Носиться як легка куртка або оверсайз-сорочка.", stock:{ "M":1 } },
  { id:"si-overshirt-black-298", brand:"Stone Island", brandKey:"si", category:"outerwear", sku:"L1S151200005-S0298", color:"Black V0029", title:"Overshirt, чорна", price:25690, img:"product-7.jpg", desc:"Овершот з фірмової технологічної тканини. Прямий крій, кнопки по всій довжині.", stock:{ "M":1,"L":1 } },
  { id:"si-tshirt-white", brand:"Stone Island", brandKey:"si", category:"tshirts", sku:"L1S152100001-S0362", color:"White V0001", title:"T-Shirt, біла", price:11500, img:"product-8.jpg", desc:"Базова футболка з нашивкою-компасом на рукаві. Щільна бавовна, чистий крій.", stock:{ "S":1,"M":1,"L":1 } },
  { id:"si-tshirt-navy", brand:"Stone Island", brandKey:"si", category:"tshirts", sku:"L1S152100001-S0362", color:"Navy V0020", title:"T-Shirt, синя", price:11500, img:"product-9.jpg", desc:"Базова футболка з нашивкою-компасом на рукаві. Темно-синій колір, щільна бавовна.", stock:{ "S":1,"M":1,"L":1 } },
  { id:"si-tshirt-mgreen", brand:"Stone Island", brandKey:"si", category:"tshirts", sku:"L1S152100001-S0E14", color:"M.Green V002D", title:"T-Shirt, оливкова", price:11500, img:"product-10.jpg", desc:"Базова футболка з нашивкою-компасом на рукаві. Оливковий колір, щільна бавовна.", stock:{ "S":1,"M":1,"L":1 } },
  { id:"si-knitwear-black", brand:"Stone Island", brandKey:"si", category:"knitwear", sku:"L1S155100074-S00FC", color:"Black V0029", title:"Knitwear, чорний", price:17990, img:"product-11.jpg", desc:"Трикотажний светр щільного плетіння. Тепла фактура, лаконічний силует.", stock:{ "S":1,"M":1,"L":1 } },
  { id:"si-sweatshirt-navy-410", brand:"Stone Island", brandKey:"si", category:"hoodies", sku:"L1S156100019-S0410", color:"Navy V0020", title:"Sweatshirt, синій", price:14890, img:"product-12.jpg", desc:"Світшот фірмового крою. Щільний флис, прихована фурнітура.", stock:{ "M":1,"L":1 } },
  { id:"si-sweatshirt-black-051", brand:"Stone Island", brandKey:"si", category:"hoodies", sku:"L1S156100060-S0051", color:"Black V0029", title:"Sweatshirt Ghost, чорний", price:12890, img:"product-13.jpg", desc:"Світшот із серії Ghost — приглушений колір без фірмового патчу зовні, для тих, хто знає.", stock:{ "S":1,"M":1,"XL":1 } },
  { id:"si-sweatshirt-grey", brand:"Stone Island", brandKey:"si", category:"hoodies", sku:"L1S156100062-S0051", color:"Grey V0024", title:"Sweatshirt, графіт", price:14690, img:"product-14.jpg", desc:"Світшот графітового кольору. Щільний флис, прямий крій.", stock:{ "M":1 } },
  { id:"si-sweatshirt-black-2", brand:"Stone Island", brandKey:"si", category:"hoodies", sku:"L1S156100062-S0051", color:"Black V0029", title:"Sweatshirt, чорний", price:14690, img:"product-15.jpg", desc:"Світшот чорного кольору. Щільний флис, прямий крій.", stock:{ "S":1,"M":1 } },
  { id:"si-sweatshirt-black-f3", brand:"Stone Island", brandKey:"si", category:"hoodies", sku:"L1S156100064-S00F3", color:"Black V0029", title:"Sweatshirt, чорний", price:21000, img:"product-16.jpg", desc:"Світшот щільного крою з технологічної тканини. Чорний колір.", stock:{ "XL":1 } },
  { id:"si-shorts-black", brand:"Stone Island", brandKey:"si", category:"shorts", sku:"L1S156200011-S0051", color:"Black V0029", title:"Shorts, чорні", price:12500, img:"product-17.jpg", desc:"Шорти прямого крою з еластичним поясом. Бічні кишені на блискавці.", stock:{ "S":1,"M":1 } },
  { id:"si-shorts-sage", brand:"Stone Island", brandKey:"si", category:"shorts", sku:"L1S156200011-S0051", color:"Sage Green V005G", title:"Shorts, хакі", price:12500, img:"product-18.jpg", desc:"Шорти прямого крою кольору хакі. Еластичний пояс, бічні кишені на блискавці.", stock:{ "M":1 } },
  { id:"si-cap-black-076", brand:"Stone Island", brandKey:"si", category:"caps", sku:"L1S159100011-S0076", color:"Black V0029", title:"Baseball Cap, чорна", price:7460, img:"product-19.jpg", desc:"Кепка з фірмовою деталізацією. Регульований розмір, щільна тканина.", stock:{ "uni":2 } },
  { id:"si-cap-black-248", brand:"Stone Island", brandKey:"si", category:"caps", sku:"L1S159100013-S0248", color:"Black V0029", title:"Baseball Cap Goggle, чорна", price:7500, img:"product-20.jpg", desc:"Кепка з фірмовою лінзою-гоглом на козирку. Регульований розмір.", stock:{ "uni":2 } },
  { id:"si-cap-sand", brand:"Stone Island", brandKey:"si", category:"caps", sku:"L1S159100013-S0248", color:"Sand V0093", title:"Baseball Cap Goggle, бежева", price:7500, img:"product-21.jpg", desc:"Кепка з фірмовою лінзою-гоглом на козирку, бежевий колір. Регульований розмір.", stock:{ "uni":1 } },
  { id:"si-beachwear-navy", brand:"Stone Island", brandKey:"si", category:"beachwear", sku:"L1S15B100004-S0043", color:"Navy V0020", title:"Beachwear шорти, сині", price:9390, img:"product-22.jpg", desc:"Пляжні шорти швидкого сушіння. Легка тканина, фірмова деталізація.", stock:{ "M":1 } },
  { id:"si-beachwear-black", brand:"Stone Island", brandKey:"si", category:"beachwear", sku:"L1S15B100004-S0043", color:"Black V0029", title:"Beachwear шорти, чорні", price:9390, img:"product-23.jpg", desc:"Пляжні шорти швидкого сушіння. Легка тканина, чорний колір.", stock:{ "M":1 } },
  { id:"si-shorts-icegrey", brand:"Stone Island", brandKey:"si", category:"shorts", sku:"L1S15L100019-S00WA", color:"Ice Grey V0129", title:"Shorts, світло-сірі", price:14990, img:"product-24.jpg", desc:"Шорти прямого крою світло-сірого кольору. Європейські розміри.", stock:{ "28":1,"29":2,"30":1 } },
  { id:"cp-bermuda-black", brand:"C.P. Company", brandKey:"cp", category:"shorts", sku:"RCCMSB704A-002246G", color:"Black 999", title:"Jogging Bermuda, чорні", price:8800, img:"product-25.jpg", desc:"Спортивні бермуди прямого крою. М'яка тканина, еластичний пояс.", stock:{ "M":1 } },
  { id:"cp-tshirt-grey-2", brand:"C.P. Company", brandKey:"cp", category:"tshirts", sku:"RCCMTS723A-005100W", color:"Grey 888", title:"T-Shirt, сіра", price:5500, img:"product-26.jpg", desc:"Базова футболка сірого кольору. Бавовна 100%, зручна посадка.", stock:{ "M":1 } }
];

function money(n){ return n.toLocaleString("uk-UA") + " ₴"; }

// ---------- SALE markup ----------
// Позначаємо кілька позицій як розпродаж (стара ціна + знижка),
// решта товарів лишаються full-price.
const SALE_IDS = ["cp-tshirt-grey", "si-sweatshirt-black-f3", "si-cap-sand", "cp-bermuda-black"];
PRODUCTS.forEach(p => {
  if (SALE_IDS.includes(p.id)){
    p.oldPrice = Math.round(p.price * 1.18 / 10) * 10;
    p.onSale = true;
  } else {
    p.onSale = false;
  }
});

// ---------- DEMO REVIEWS ----------
// Стартовий набір відгуків, щоб розділ не був порожнім. Видали чи заміни
// на реальні, коли з'являться справжні відгуки покупців.
const DEMO_REVIEWS = {
  "cp-tshirt-black": [
    { name: "Олексій", rating: 5, text: { uk: "Все співпало з описом, розмір М як по таблиці. Прийшло за 2 дні.", en: "Everything matched the description, size M as per the chart. Arrived in 2 days." } }
  ],
  "si-tshirt-white": [
    { name: "Дмитро", rating: 5, text: { uk: "Перевірив бирки і шви — все ок, компас на місці.", en: "Checked the tags and seams — all good, the compass patch is there." } },
    { name: "Андрій", rating: 4, text: { uk: "Якісна річ, трохи довго чекав відповідь в директ.", en: "Quality piece, had to wait a bit for a reply in DMs." } }
  ],
  "si-overshirt-black-298": [
    { name: "Максим", rating: 5, text: { uk: "Топова куртка, носиться як легка верхня. Рекомендую.", en: "Great jacket, wears like light outerwear. Recommend." } }
  ]
};
function reviewsOf(productId){ return DEMO_REVIEWS[productId] || []; }
function avgRating(productId){
  const rv = reviewsOf(productId);
  if (!rv.length) return null;
  return rv.reduce((s,r)=>s+r.rating,0) / rv.length;
}

function findProduct(id){ return PRODUCTS.find(p => p.id === id); }
function cartKey(productId, size){ return productId + "::" + size; }
function totalStock(product){ return Object.values(product.stock).reduce((a,b)=>a+b,0); }
function sizesOf(product){ return Object.keys(product.stock); }
function stockOf(product, size){ return product.stock[size] || 0; }
function isLastUnit(product, size){ return stockOf(product, size) === 1; }
function categoryLabel(key){
  const c = CATEGORIES.find(c => c.key === key);
  return c ? c.label[currentLang()] : key;
}

// ---------- LANGUAGE (uk / en) ----------
const LANG_STORAGE_KEY = "obsid_lang_v1";
const UI_TEXT = {
  nav_home:        { uk: "Головна", en: "Home" },
  nav_catalog:     { uk: "Каталог", en: "Catalog" },
  nav_about:       { uk: "Про нас", en: "About" },
  nav_contacts:    { uk: "Контакти", en: "Contacts" },
  nav_sale:        { uk: "Розпродаж", en: "Sale" },
  search_placeholder: { uk: "Пошук товару…", en: "Search products…" },
  sort_label:      { uk: "Сортувати:", en: "Sort:" },
  sort_default:    { uk: "За замовчуванням", en: "Default" },
  sort_price_asc:  { uk: "Дешевші спочатку", en: "Price: low to high" },
  sort_price_desc: { uk: "Дорожчі спочатку", en: "Price: high to low" },
  sort_new:        { uk: "Новинки спочатку", en: "Newest first" },
  details_link:    { uk: "Деталі →", en: "Details →" },
  add_to_cart:     { uk: "Додати в кошик", en: "Add to cart" },
  out_of_stock:    { uk: "Немає в наявності", en: "Out of stock" },
  last_size:       { uk: "Останній розмір", en: "Last one left" },
  wishlist_empty:  { uk: "Список бажань порожній.", en: "Your wishlist is empty." },
  reviews_title:   { uk: "Відгуки", en: "Reviews" },
  no_reviews:      { uk: "Поки немає відгуків.", en: "No reviews yet." }
};

function currentLang(){
  return localStorage.getItem(LANG_STORAGE_KEY) || "uk";
}
function setLang(lang){
  localStorage.setItem(LANG_STORAGE_KEY, lang);
  location.reload();
}
function t(key){
  const entry = UI_TEXT[key];
  if (!entry) return key;
  return entry[currentLang()] || entry.uk;
}

// ---------- CART STATE (persisted in localStorage) ----------
const CART_STORAGE_KEY = "obsid_cart_v1";

function loadCart(){
  try{
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // keep only lines whose product still exists (defends against catalog changes)
    return parsed.filter(l => findProduct(l.productId));
  } catch(e){
    return [];
  }
}

function saveCart(){
  try{
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(CART));
  } catch(e){
    // storage unavailable (private mode, quota) — fail silently, cart still works in-memory
  }
}

let CART = loadCart();

// ---------- WISHLIST (persisted in localStorage) ----------
const WISHLIST_STORAGE_KEY = "obsid_wishlist_v1";

function loadWishlist(){
  try{
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(id => findProduct(id)) : [];
  } catch(e){ return []; }
}
function saveWishlist(){
  try{ localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(WISHLIST)); }
  catch(e){ /* private mode or quota — fail silently */ }
}
let WISHLIST = loadWishlist();

function isWishlisted(productId){ return WISHLIST.includes(productId); }
function toggleWishlist(productId){
  if (isWishlisted(productId)){
    WISHLIST = WISHLIST.filter(id => id !== productId);
  } else {
    WISHLIST.push(productId);
  }
  saveWishlist();
  renderWishlistCount();
  document.querySelectorAll(`[data-wish-btn][data-product-id="${productId}"]`).forEach(btn => {
    btn.classList.toggle('active', isWishlisted(productId));
  });
}
function renderWishlistCount(){
  const el = document.querySelector(".wishlist-count");
  if (!el) return;
  el.textContent = WISHLIST.length;
  el.style.display = WISHLIST.length > 0 ? "flex" : "none";
}

function addToCart(productId, size){
  const product = findProduct(productId);
  if (!product) return;
  const available = stockOf(product, size);
  const key = cartKey(productId, size);
  const existing = CART.find(l => l.key === key);
  const currentQty = existing ? existing.qty : 0;

  if (currentQty + 1 > available){
    showToast("Більше немає в наявності цього розміру");
    return;
  }
  if (existing){ existing.qty += 1; }
  else { CART.push({ key, productId, size, qty: 1 }); }
  saveCart();
  renderCartCount();
  renderCartDrawer();
  const sizeLabel = size === "uni" ? "" : ", " + size;
  showToast(`Додано: ${product.title}${sizeLabel}`);
}

function removeFromCart(key){
  CART = CART.filter(l => l.key !== key);
  saveCart();
  renderCartCount();
  renderCartDrawer();
}

function changeQty(key, delta){
  const line = CART.find(l => l.key === key);
  if (!line) return;
  if (delta > 0){
    const product = findProduct(line.productId);
    const available = stockOf(product, line.size);
    if (line.qty + 1 > available){
      showToast("Більше немає в наявності цього розміру");
      return;
    }
  }
  line.qty += delta;
  if (line.qty <= 0){ removeFromCart(key); return; }
  saveCart();
  renderCartCount();
  renderCartDrawer();
}

function cartTotal(){
  return CART.reduce((sum, l) => { const p = findProduct(l.productId); return sum + (p ? p.price * l.qty : 0); }, 0);
}
function cartCountTotal(){ return CART.reduce((sum, l) => sum + l.qty, 0); }

function renderCartCount(){
  const el = document.querySelector(".cart-count");
  if (!el) return;
  const count = cartCountTotal();
  el.textContent = count;
  el.style.display = count > 0 ? "flex" : "none";
}

function renderCartDrawer(){
  const itemsEl = document.querySelector(".cart-items");
  const subtotalEl = document.querySelector(".cart-subtotal span:last-child");
  const totalEl = document.querySelector(".cart-total span:last-child");
  const checkoutBtn = document.querySelector(".cart-checkout-btn");
  if (!itemsEl) return;

  if (CART.length === 0){
    itemsEl.innerHTML = `
      <div class="cart-empty">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L4 3H2"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
        Кошик порожній.<br>Додай щось з каталогу.
      </div>`;
  } else {
    itemsEl.innerHTML = CART.map(line => {
      const p = findProduct(line.productId);
      if (!p) return "";
      return `
        <div class="cart-line" data-key="${line.key}">
          <img src="${p.img}" alt="${p.title}">
          <div class="cart-line-body">
            <div class="cart-line-top">
              <div>
                <div class="cart-line-title">${p.title}</div>
                <div class="cart-line-meta">${p.brand}${line.size && line.size !== "uni" ? " · " + line.size : ""}</div>
              </div>
              <div class="cart-line-price">${money(p.price * line.qty)}</div>
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; margin-top:10px;">
              <div class="qty-stepper">
                <button data-action="dec" aria-label="Менше">−</button>
                <span>${line.qty}</span>
                <button data-action="inc" aria-label="Більше">+</button>
              </div>
              <button class="cart-line-remove" data-action="remove">Видалити</button>
            </div>
          </div>
        </div>`;
    }).join("");
  }

  if (subtotalEl) subtotalEl.textContent = money(cartTotal());
  if (totalEl) totalEl.textContent = money(cartTotal());
  if (checkoutBtn) checkoutBtn.disabled = CART.length === 0;
}

function showToast(msg){
  let toast = document.querySelector(".toast");
  if (!toast){
    toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg><span></span>`;
    document.body.appendChild(toast);
  }
  toast.querySelector("span").textContent = msg;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// ---------- MODAL (quick view) ----------
let modalSelectedSize = null;

function openModal(productId){
  const product = findProduct(productId);
  if (!product) return;
  const sizes = sizesOf(product);
  modalSelectedSize = sizes[0];

  const backdrop = document.querySelector(".modal-backdrop");
  if (!backdrop) return;

  backdrop.querySelector(".modal-media img").src = product.img;
  backdrop.querySelector(".modal-media img").alt = product.title;
  backdrop.querySelector(".modal-brand").textContent = `${product.brand} · ${product.color || ""}`;
  backdrop.querySelector(".modal-title").textContent = product.title;
  backdrop.querySelector(".modal-price").textContent = money(product.price);
  backdrop.querySelector(".modal-desc").textContent = product.desc;

  const sizeRow = backdrop.querySelector(".size-row");
  sizeRow.innerHTML = sizes.map((s, i) => {
    const label = s === "uni" ? "ONE SIZE" : s;
    const last = isLastUnit(product, s);
    return `<button data-size="${s}" class="${i === 0 ? "active" : ""}">${label}${last ? ' <span class="last-dot" title="Останній розмір"></span>' : ""}</button>`;
  }).join("");

  updateModalStockNote(product, modalSelectedSize);
  backdrop.querySelector(".modal-add-btn").dataset.productId = product.id;

  const reviewsEl = backdrop.querySelector(".review-list");
  if (reviewsEl){
    const reviews = reviewsOf(product.id);
    if (reviews.length === 0){
      reviewsEl.innerHTML = `<p style="color:var(--paper-dim); font-size:13px;">${t('no_reviews')}</p>`;
    } else {
      reviewsEl.innerHTML = reviews.map(r => `
        <div class="review-item">
          <div class="review-head">
            <strong>${r.name}</strong>
            <span class="stars">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</span>
          </div>
          <p>${r.text[currentLang()] || r.text.uk}</p>
        </div>
      `).join("");
    }
  }

  backdrop.classList.add("open");
  document.body.classList.add("lock");
}

function updateModalStockNote(product, size){
  const noteEl = document.querySelector(".modal-stock-note");
  const addBtn = document.querySelector(".modal-add-btn");
  if (!noteEl) return;
  const qty = stockOf(product, size);
  if (qty <= 0){
    noteEl.textContent = "Немає в наявності";
    noteEl.className = "modal-stock-note out";
    if (addBtn) addBtn.disabled = true;
  } else if (qty === 1){
    noteEl.textContent = "Залишився останній розмір";
    noteEl.className = "modal-stock-note last";
    if (addBtn) addBtn.disabled = false;
  } else {
    noteEl.textContent = `В наявності: ${qty} шт.`;
    noteEl.className = "modal-stock-note ok";
    if (addBtn) addBtn.disabled = false;
  }
}

function closeModal(){
  document.querySelector(".modal-backdrop")?.classList.remove("open");
  document.body.classList.remove("lock");
}

function openCart(){
  document.querySelector(".cart-backdrop")?.classList.add("open");
  document.querySelector(".cart-drawer")?.classList.add("open");
  document.body.classList.add("lock");
}
function closeCart(){
  document.querySelector(".cart-backdrop")?.classList.remove("open");
  document.querySelector(".cart-drawer")?.classList.remove("open");
  document.body.classList.remove("lock");
}

// ---------- card markup builder (shared by grid + slider) ----------
function productCardHTML(p, i){
  const total = totalStock(p);
  const sizes = sizesOf(p);
  const onlyOneSizeLeft = sizes.length === 1 && stockOf(p, sizes[0]) === 1;
  const badge = total === 0
    ? `<span class="tag tag-out">${t('out_of_stock')}</span>`
    : p.onSale
      ? `<span class="tag tag-sale">${currentLang() === 'en' ? 'Sale' : 'Розпродаж'}</span>`
      : onlyOneSizeLeft
        ? `<span class="tag tag-last">${t('last_size')}</span>`
        : `<span class="tag">${p.brand}</span>`;

  const priceHTML = p.onSale
    ? `<span class="card-price sale"><span class="old">${money(p.oldPrice)}</span> ${money(p.price)}</span>`
    : `<span class="card-price">${money(p.price)}</span>`;

  const rating = avgRating(p.id);
  const ratingHTML = rating
    ? `<span class="card-rating">★ ${rating.toFixed(1)}</span>`
    : "";

  return `
    <div class="card reveal" data-brand="${p.brandKey}" data-category="${p.category}" data-product-id="${p.id}" data-price="${p.price}" style="--i:${i % 6}">
      <div class="card-media">
        <img src="${p.img}" alt="${p.title}" loading="lazy">
        ${badge}
        <button class="wish-btn ${isWishlisted(p.id) ? 'active' : ''}" data-wish-btn data-product-id="${p.id}" aria-label="Додати в обране">
          <svg viewBox="0 0 24 24" fill="${isWishlisted(p.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></svg>
        </button>
        <button class="quickadd" data-action="quickadd" data-product-id="${p.id}" aria-label="Швидко додати в кошик">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6L4 3H2"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
        </button>
      </div>
      <div class="card-body">
        <span class="card-brand">${p.brand} · ${p.color || ""}</span>
        <span class="card-title">${p.title}</span>
        ${ratingHTML}
        <div class="card-meta">
          ${priceHTML}
          <span class="card-cta">${t('details_link')}</span>
        </div>
      </div>
    </div>`;
}

// ---------- RENDER: static grid (catalog / sale / wishlist pages) ----------
function renderProductGrid(){
  const grid = document.querySelector(".grid[data-products]");
  if (!grid) return;
  const mode = grid.dataset.mode || "all"; // all | sale | wishlist
  let list = PRODUCTS;
  if (mode === "sale") list = PRODUCTS.filter(p => p.onSale);
  if (mode === "wishlist") list = PRODUCTS.filter(p => isWishlisted(p.id));

  const limit = grid.dataset.limit ? parseInt(grid.dataset.limit, 10) : list.length;
  list = list.slice(0, limit);

  if (mode === "wishlist" && list.length === 0){
    grid.innerHTML = `<p style="color:var(--paper-dim); padding:40px 0;">${t('wishlist_empty')}</p>`;
    grid.style.display = "block";
    return;
  }
  grid.innerHTML = list.map((p, i) => productCardHTML(p, i)).join("");
}

// ---------- RENDER: horizontal slider (home page) ----------
function renderProductSlider(){
  const track = document.querySelector(".slider-track[data-products-slider]");
  if (!track) return;
  track.innerHTML = PRODUCTS.map((p, i) => productCardHTML(p, i)).join("");
}

// ---------- RENDER: size charts page ----------
function renderSizeCharts(){
  const container = document.querySelector("#size-charts-container");
  if (!container) return;
  const lang = currentLang();
  container.innerHTML = Object.values(SIZE_CHARTS).map(chart => `
    <table class="size-chart-table reveal">
      <caption>${chart.title[lang]}</caption>
      <thead>
        <tr><th></th>${chart.cols.map(c => `<th>${c}</th>`).join("")}</tr>
      </thead>
      <tbody>
        ${chart.rows.map(row => `
          <tr><td>${row.label[lang]}</td>${row.values.map(v => `<td>${v}</td>`).join("")}</tr>
        `).join("")}
      </tbody>
    </table>
  `).join("");
}
// ---------- RENDER: category pills ----------
function renderCategoryPills(container){
  if (!container) return;
  container.innerHTML = CATEGORIES.map((c, i) =>
    `<button class="${i === 0 ? "active" : ""}" data-filter-cat="${c.key}">${c.label[currentLang()]}</button>`
  ).join("");
}

// ---------- CHECKOUT ----------
function buildOrderMessage(form){
  const lines = CART.map(l => {
    const p = findProduct(l.productId);
    return `• ${p.title} (${p.brand}) — розмір ${l.size}, ${l.qty} шт. — ${money(p.price * l.qty)}`;
  }).join("\n");

  return (
    `🆕 Нове замовлення OBSID\n\n` +
    `Ім'я: ${form.name}\n` +
    `Телефон: ${form.phone}\n` +
    `Місто: ${form.city}\n` +
    `Спосіб доставки: ${form.delivery}\n` +
    `Відділення/адреса: ${form.np}\n` +
    (form.comment ? `Комент: ${form.comment}\n` : "") +
    `\nТовари:\n${lines}\n\n` +
    `Разом: ${money(cartTotal())}`
  );
}

async function sendOrderToTelegram(message){
  if (TELEGRAM_BOT_TOKEN.includes("ВСТАВЬ") || TELEGRAM_CHAT_ID.includes("ВСТАВЬ")){
    console.warn("Telegram не налаштований — заповни TELEGRAM_BOT_TOKEN і TELEGRAM_CHAT_ID у файлі main.js");
    return { ok: false, reason: "not_configured" };
  }
  try{
    const res = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message })
    });
    const data = await res.json();
    return { ok: data.ok === true };
  } catch(e){
    return { ok: false, reason: "network" };
  }
}

function renderOrderSummary(){
  const el = document.querySelector(".order-summary-lines");
  if (!el) return;
  if (CART.length === 0){
    el.innerHTML = `<p style="color:var(--paper-dim); font-size:14px;">Кошик порожній.</p>`;
    return;
  }
  el.innerHTML = CART.map(l => {
    const p = findProduct(l.productId);
    return `<div class="order-line"><span>${p.title} · ${l.size} × ${l.qty}</span><strong>${money(p.price * l.qty)}</strong></div>`;
  }).join("") + `<div class="order-line" style="border-bottom:none; padding-top:14px;"><span>Разом</span><strong style="font-family:var(--display); font-size:16px;">${money(cartTotal())}</strong></div>`;
}

// ===========================================================
// INIT
// ===========================================================
document.addEventListener('DOMContentLoaded', () => {

  renderProductGrid();
  renderProductSlider();
  renderCategoryPills(document.querySelector(".filterbar[data-categories]"));
  renderSizeCharts();
  renderCartCount();
  renderCartDrawer();
  renderOrderSummary();
  renderWishlistCount();

  // language switcher
  document.querySelectorAll('[data-lang-btn]').forEach(btn => {
    if (btn.dataset.langBtn === currentLang()) btn.classList.add('active');
    btn.addEventListener('click', () => setLang(btn.dataset.langBtn));
  });

  // cookie consent banner
  const COOKIE_CONSENT_KEY = "obsid_cookie_consent_v1";
  const cookieBanner = document.querySelector(".cookie-banner");
  if (cookieBanner && !localStorage.getItem(COOKIE_CONSENT_KEY)){
    setTimeout(() => cookieBanner.classList.add('show'), 600);
  }
  document.querySelector(".cookie-accept")?.addEventListener('click', () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    cookieBanner?.classList.remove('show');
  });
  document.querySelector(".cookie-decline")?.addEventListener('click', () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "declined");
    cookieBanner?.classList.remove('show');
  });

  // drop countdown timer
  const countdownEl = document.querySelector(".countdown-timer");
  if (countdownEl){
    // Дата наступного дропу — зміни на потрібну тобі дату.
    const target = new Date(countdownEl.dataset.target || "2026-07-15T00:00:00");
    function tick(){
      const now = new Date();
      let diff = Math.max(0, target - now);
      const d = Math.floor(diff / 86400000); diff -= d*86400000;
      const h = Math.floor(diff / 3600000); diff -= h*3600000;
      const m = Math.floor(diff / 60000); diff -= m*60000;
      const s = Math.floor(diff / 1000);
      const set = (cls, val) => { const el = countdownEl.querySelector(cls); if (el) el.textContent = String(val).padStart(2,'0'); };
      set('.cd-days', d); set('.cd-hours', h); set('.cd-mins', m); set('.cd-secs', s);
    }
    tick();
    setInterval(tick, 1000);
  }

  // mobile nav
  const burger = document.querySelector('.burger');
  const nav = document.querySelector('.nav');
  if (burger && nav){
    burger.addEventListener('click', () => {
      nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', nav.classList.contains('open'));
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // catalog filters: brand + category + search + sort, combined
  let activeBrand = "all";
  let activeCat = "all";
  let searchQuery = "";
  let sortMode = "default";

  function applyFilters(){
    const grid = document.querySelector('.grid[data-products]');
    document.querySelectorAll('.card[data-product-id]').forEach(card => {
      const matchBrand = activeBrand === "all" || card.dataset.brand === activeBrand;
      const matchCat = activeCat === "all" || card.dataset.category === activeCat;
      const haystack = (card.querySelector('.card-title')?.textContent + " " +
                         card.querySelector('.card-brand')?.textContent).toLowerCase();
      const matchSearch = searchQuery === "" || haystack.includes(searchQuery);
      card.style.display = (matchBrand && matchCat && matchSearch) ? "" : "none";
    });
    applySort(grid);
  }

  function applySort(grid){
    if (!grid || sortMode === "default") return;
    const cards = Array.from(grid.querySelectorAll('.card[data-product-id]'));
    cards.sort((a, b) => {
      if (sortMode === "price-asc") return parseInt(a.dataset.price) - parseInt(b.dataset.price);
      if (sortMode === "price-desc") return parseInt(b.dataset.price) - parseInt(a.dataset.price);
      if (sortMode === "new") return 0; // PRODUCTS order already newest-aware; placeholder for future date field
      return 0;
    });
    cards.forEach(c => grid.appendChild(c));
  }

  document.querySelectorAll('.filterbar[data-brands] button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filterbar[data-brands] button').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeBrand = btn.dataset.filter;
      applyFilters();
    });
  });

  document.body.addEventListener('click', (e) => {
    const catBtn = e.target.closest('[data-filter-cat]');
    if (catBtn){
      document.querySelectorAll('[data-filter-cat]').forEach(b => b.classList.remove('active'));
      catBtn.classList.add('active');
      activeCat = catBtn.dataset.filterCat;
      applyFilters();
    }
  });

  // search input
  const searchInput = document.querySelector('.search-input');
  if (searchInput){
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value.trim().toLowerCase();
      applyFilters();
    });
  }

  // sort select
  const sortSelect = document.querySelector('.sort-select');
  if (sortSelect){
    sortSelect.addEventListener('change', () => {
      sortMode = sortSelect.value;
      applyFilters();
    });
  }

  // wishlist heart toggle (delegated)
  document.body.addEventListener('click', (e) => {
    const wishBtn = e.target.closest('[data-wish-btn]');
    if (wishBtn){
      e.stopPropagation();
      toggleWishlist(wishBtn.dataset.productId);
      if (document.querySelector('.grid[data-products]')?.dataset.mode === 'wishlist'){
        renderProductGrid();
      }
    }
  });

  // delegate clicks: open modal on card click, quick-add on quickadd button
  document.body.addEventListener('click', (e) => {
    const quickadd = e.target.closest('[data-action="quickadd"]');
    if (quickadd){
      e.stopPropagation();
      const product = findProduct(quickadd.dataset.productId);
      if (!product || totalStock(product) === 0){
        showToast("Цього товару немає в наявності");
        return;
      }
      addToCart(quickadd.dataset.productId, sizesOf(product)[0]);
      return;
    }
    const card = e.target.closest('.card[data-product-id]');
    if (card){
      openModal(card.dataset.productId);
      return;
    }
  });

  // modal close
  document.querySelector('.modal-close')?.addEventListener('click', closeModal);
  document.querySelector('.modal-backdrop')?.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-backdrop')) closeModal();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape'){ closeModal(); closeCart(); } });

  // modal size select
  document.querySelector('.size-row')?.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-size]');
    if (!btn) return;
    document.querySelectorAll('.size-row button').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    modalSelectedSize = btn.dataset.size;
    const productId = document.querySelector('.modal-add-btn').dataset.productId;
    const product = findProduct(productId);
    if (product) updateModalStockNote(product, modalSelectedSize);
  });

  // modal add to cart
  document.querySelector('.modal-add-btn')?.addEventListener('click', (e) => {
    addToCart(e.target.dataset.productId, modalSelectedSize);
    closeModal();
    openCart();
  });

  // cart open/close
  document.querySelector('.cart-trigger')?.addEventListener('click', openCart);
  document.querySelector('.cart-close')?.addEventListener('click', closeCart);
  document.querySelector('.cart-backdrop')?.addEventListener('click', closeCart);

  // cart line actions
  document.querySelector('.cart-items')?.addEventListener('click', (e) => {
    const line = e.target.closest('.cart-line');
    if (!line) return;
    const key = line.dataset.key;
    if (e.target.closest('[data-action="inc"]')) changeQty(key, 1);
    if (e.target.closest('[data-action="dec"]')) changeQty(key, -1);
    if (e.target.closest('[data-action="remove"]')) removeFromCart(key);
  });

  // slider arrows
  document.querySelectorAll('.slider-arrow').forEach(btn => {
    btn.addEventListener('click', () => {
      const track = document.querySelector('.slider-track');
      if (!track) return;
      const card = track.querySelector('.card');
      const step = card ? card.getBoundingClientRect().width + 16 : 300;
      track.scrollBy({ left: btn.classList.contains('next') ? step : -step, behavior: 'smooth' });
    });
  });

  // checkout form
  const checkoutForm = document.querySelector('.checkout-form');
  if (checkoutForm){
    checkoutForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (CART.length === 0){
        showStatus('err', 'Кошик порожній — додай товари перед оформленням.');
        return;
      }
      const deliveryEl = checkoutForm.querySelector('[name="delivery"]:checked');
      const form = {
        name: checkoutForm.querySelector('[name="name"]').value.trim(),
        phone: checkoutForm.querySelector('[name="phone"]').value.trim(),
        city: checkoutForm.querySelector('[name="city"]').value.trim(),
        np: checkoutForm.querySelector('[name="np"]').value.trim(),
        delivery: deliveryEl ? deliveryEl.value : "Нова Пошта",
        comment: checkoutForm.querySelector('[name="comment"]').value.trim()
      };
      if (!form.name || !form.phone || !form.city || !form.np){
        showStatus('err', 'Заповни всі обовʼязкові поля.');
        return;
      }
      const phoneDigits = form.phone.replace(/[^\d+]/g, "");
      const phoneOk = /^(\+?380\d{9}|0\d{9})$/.test(phoneDigits);
      if (!phoneOk){
        showStatus('err', 'Перевір номер телефону — формат +380 ХХ ХХХ ХХ ХХ.');
        return;
      }
      const submitBtn = checkoutForm.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Надсилаємо…';

      const message = buildOrderMessage(form);
      const result = await sendOrderToTelegram(message);

      if (result.ok){
        showStatus('ok', 'Замовлення надіслано! Ми звʼяжемось з тобою найближчим часом.');
        CART = [];
        saveCart();
        renderCartCount(); renderCartDrawer(); renderOrderSummary();
        checkoutForm.reset();
      } else if (result.reason === 'not_configured'){
        showStatus('err', 'Telegram ще не підключено. Власник магазину: додай TELEGRAM_BOT_TOKEN і TELEGRAM_CHAT_ID у файл main.js.');
      } else {
        showStatus('err', 'Не вдалося надіслати замовлення. Спробуй ще раз або напиши нам напряму в Instagram.');
      }
      submitBtn.disabled = false;
      submitBtn.textContent = 'Підтвердити замовлення';
    });
  }

  function showStatus(type, msg){
    const el = document.querySelector('.checkout-status');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('ok', 'err');
    el.classList.add(type, 'show');
  }

  // scroll reveal + hero parallax
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion){
    const io = new IntersectionObserver((entries) => {
      entries.forEach(en => { if (en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el, i) => { el.style.setProperty('--i', i % 6); io.observe(el); });
    setTimeout(() => { document.querySelectorAll('.grid .reveal, .slider-track .reveal').forEach(el => io.observe(el)); }, 50);

    const heroMedia = document.querySelector('.hero-media img');
    if (heroMedia){
      window.addEventListener('scroll', () => {
        const y = Math.min(window.scrollY * 0.06, 30);
        heroMedia.style.transform = `translateY(${y}px) scale(1.04)`;
      }, { passive: true });
    }
    const heroBlock = document.querySelector('.hero-media');
    if (heroBlock){
      heroBlock.addEventListener('mousemove', (e) => {
        const r = heroBlock.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        heroBlock.style.transform = `rotate3d(${-py*1.2}, ${px*1.2}, 0, 4deg)`;
      });
      heroBlock.addEventListener('mouseleave', () => { heroBlock.style.transform = ''; });
    }
  }
});
