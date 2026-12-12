/* ==========================================================================
   MIXDOR 独立站交互脚本
   六语言切换（含 RTL）、产品目录、商品详情、询盘表单与 SEO 元信息
   内容来自 content.js
   ========================================================================== */
(function () {
  'use strict';

  var SITE = window.SITE || {};
  var I18N = window.I18N || {};
  var LANGS = [
    { code: 'zh', label: '中文' }, { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية' }, { code: 'fa', label: 'فارسی' },
    { code: 'fr', label: 'Français' }, { code: 'es', label: 'Español' }
  ];
  var RTL = { ar: true, fa: true };
  var lang = localStorage.getItem('mixdor-lang') || 'en';
  if (!I18N[lang]) lang = 'en';

  function tr(v) { if (typeof v === 'string') return v; if (!v) return ''; return v[lang] || v.en || ''; }
  function t(k) { return (I18N[lang] && I18N[lang][k] != null) ? I18N[lang][k] : ((I18N.en && I18N.en[k]) || k); }

  var SUBCATEGORY_NAMES = {
    'Air Fryers': {zh:'空气炸锅',en:'Air Fryers',ar:'قلايات هوائية',fa:'سرخ‌کن‌های هوایی',fr:'Friteuses sans huile',es:'Freidoras de aire'},
    'Food Processor': {zh:'食物料理机',en:'Food Processor',ar:'محضرة طعام',fa:'غذاساز',fr:'Robot culinaire',es:'Procesador de alimentos'},
    'Mini Chopper': {zh:'迷你绞碎机',en:'Mini Chopper',ar:'مفرمة صغيرة',fa:'خردکن کوچک',fr:'Mini-hachoir',es:'Mini picadora'},
    'Kettles': {zh:'电水壶',en:'Kettles',ar:'غلايات',fa:'کتری‌ها',fr:'Bouilloires',es:'Hervidores'},
    'Electric Irons': {zh:'电熨斗',en:'Electric Irons',ar:'مكاوي كهربائية',fa:'اتوهای برقی',fr:'Fers électriques',es:'Planchas eléctricas'},
    'Electric Oven': {zh:'电烤箱',en:'Electric Oven',ar:'فرن كهربائي',fa:'فر برقی',fr:'Four électrique',es:'Horno eléctrico'},
    'Ice Makers': {zh:'制冰机',en:'Ice Makers',ar:'صانعات الثلج',fa:'یخ‌سازها',fr:'Machines à glaçons',es:'Fabricadoras de hielo'},
    'Powder Crusher': {zh:'粉碎机',en:'Powder Crusher',ar:'مطحنة مسحوق',fa:'آسیاب پودر',fr:'Broyeur à poudre',es:'Trituradora de polvo'},
    'Blenders': {zh:'搅拌机',en:'Blenders',ar:'خلاطات',fa:'مخلوط‌کن‌ها',fr:'Blenders',es:'Licuadoras'},
    'Juicers': {zh:'榨汁机',en:'Juicers',ar:'عصارات',fa:'آبمیوه‌گیری‌ها',fr:'Extracteurs de jus',es:'Exprimidores'},
    'Electric Cookers': {zh:'电饭煲',en:'Electric Cookers',ar:'طباخات كهربائية',fa:'پلوپزهای برقی',fr:'Cuiseurs électriques',es:'Ollas eléctricas'},
    'Coffee Grinders': {zh:'咖啡研磨机',en:'Coffee Grinders',ar:'مطاحن قهوة',fa:'آسیاب‌های قهوه',fr:'Moulins à café',es:'Molinos de café'},
    'Hand Mixers': {zh:'手持搅拌器',en:'Hand Mixers',ar:'خلاطات يدوية',fa:'همزن‌های دستی',fr:'Batteurs à main',es:'Batidoras de mano'},
    'Breakfast Machines': {zh:'早餐机',en:'Breakfast Machines',ar:'أجهزة الإفطار',fa:'دستگاه‌های صبحانه',fr:'Appareils à petit-déjeuner',es:'Máquinas de desayuno'},
    'Stoves & Hot Plates': {zh:'电炉',en:'Stoves & Hot Plates',ar:'مواقد وألواح تسخين',fa:'اجاق و صفحه برقی',fr:'Plaques de cuisson',es:'Placas de cocina'},
    'Floral Tea Barrels': {zh:'茶水桶',en:'Hot Water Boilers',ar:'غلايات ماء ساخن',fa:'سماورهای برقی',fr:'Chauffe-eau',es:'Calentadores de agua'},
    'Meat Grinders': {zh:'绞肉机',en:'Meat Grinders',ar:'مفارم لحم',fa:'چرخ گوشت‌ها',fr:'Hachoirs à viande',es:'Picadoras de carne'},
    'Heaters': {zh:'取暖器',en:'Heaters',ar:'مدافئ',fa:'بخاری‌ها',fr:'Chauffages',es:'Calefactores'},
    'Other Kitchenwares': {zh:'其他厨房用品',en:'Other Kitchenwares',ar:'أدوات مطبخ أخرى',fa:'سایر لوازم آشپزخانه',fr:'Autres ustensiles de cuisine',es:'Otros utensilios de cocina'},
    'Hair Driers': {zh:'吹风机',en:'Hair Dryers',ar:'مجففات شعر',fa:'سشوارها',fr:'Sèche-cheveux',es:'Secadores de pelo'},
    'Hair curlers': {zh:'卷发器',en:'Hair Curlers',ar:'أجهزة تجعيد الشعر',fa:'فرکننده‌های مو',fr:'Fers à boucler',es:'Rizadores de pelo'},
    'Straightening Boards': {zh:'直发板',en:'Hair Straighteners',ar:'مملسات شعر',fa:'اتوهای مو',fr:'Lisseurs',es:'Planchas para el cabello'}
  };
  function subcategoryName(sub) { return tr(SUBCATEGORY_NAMES[sub] || sub); }
  function displayModel(p) {
    if (lang === 'zh') return p.item_no;
    var model = String(p.item_no || '').replace(/（/g, '(').replace(/）/g, ')')
      .replace(/^(\d+)型$/, 'Type $1').replace(/型/g, ' Type').replace(/直发板/g, '')
      .replace(/\s+/g, ' ').trim();
    return model || tr(p.name);
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function page() { return document.body.getAttribute('data-page') || 'home'; }
  function waLink(text) { return 'https://wa.me/' + (SITE.contact.whatsapp || '') + '?text=' + encodeURIComponent(text); }
  var inquiryIds = [];
  try { inquiryIds = JSON.parse(localStorage.getItem('mixdor-inquiry') || '[]'); } catch (e) { inquiryIds = []; }
  if (!Array.isArray(inquiryIds)) inquiryIds = [];
  function saveInquiry() { localStorage.setItem('mixdor-inquiry', JSON.stringify(inquiryIds)); }
  function inquiryProducts() {
    return inquiryIds.map(function (id) {
      return (SITE.products || []).filter(function (p) { return p.id === id; })[0];
    }).filter(Boolean);
  }
  function inquiryMessage() {
    var lines = inquiryProducts().map(function (p, i) {
      return (i + 1) + '. ' + displayModel(p) + ' - ' + tr(p.name) + (p.pcs_per_ctn ? ' (' + p.pcs_per_ctn + ' pcs/ctn)' : '');
    });
    return 'Hello MIXDOR, please send me quotations for these models:\n\n' + lines.join('\n') + '\n\nQuantity: ___\nDestination: ___\nOEM/private label: ___';
  }
  function renderInquiryUI() {
    var drawer = $('#inquiryDrawer');
    if (!drawer) {
      var wrap = document.createElement('div');
      wrap.innerHTML =
        '<div class="inquiry-backdrop" id="inquiryBackdrop" hidden></div>' +
        '<aside class="inquiry-drawer" id="inquiryDrawer" aria-hidden="true" aria-label="Inquiry list">' +
        '<div class="inquiry-head"><strong id="inquiryTitle"></strong><button type="button" class="inquiry-close" id="inquiryClose" aria-label="Close">×</button></div>' +
        '<div class="inquiry-items" id="inquiryItems"></div>' +
        '<div class="inquiry-foot"><button type="button" class="btn btn-outline" id="inquiryClear"></button>' +
        '<a class="btn btn-primary" id="inquirySend" target="_blank" rel="noopener"></a></div></aside>' +
        '<nav class="mobile-action-bar" id="mobileActionBar" aria-label="Quick actions">' +
        '<a href="categories.html" id="mobileCatalog"></a>' +
        '<button type="button" id="mobileInquiry"></button>' +
        '<a id="mobileWa" target="_blank" rel="noopener"></a></nav>';
      while (wrap.firstChild) document.body.appendChild(wrap.firstChild);
      drawer = $('#inquiryDrawer');
      $('#inquiryClose').addEventListener('click', closeInquiry);
      $('#inquiryBackdrop').addEventListener('click', closeInquiry);
      $('#mobileInquiry').addEventListener('click', openInquiry);
      $('#inquiryClear').addEventListener('click', function () { inquiryIds = []; saveInquiry(); renderAll(); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeInquiry(); });
    }
    var items = inquiryProducts();
    $('#inquiryTitle').textContent = t('common.inquiryList') + ' (' + items.length + ')';
    $('#inquiryClear').textContent = t('common.clear');
    var send = $('#inquirySend');
    send.textContent = t('common.sendInquiry');
    send.href = items.length ? waLink(inquiryMessage()) : '#';
    send.classList.toggle('disabled', !items.length);
    send.setAttribute('aria-disabled', items.length ? 'false' : 'true');
    $('#inquiryItems').innerHTML = items.length ? items.map(function (p) {
      return '<div class="inquiry-item"><img src="assets/images/' + esc(productImage(p)) + '" alt="" width="64" height="64" loading="lazy" />' +
        '<span><strong>' + esc(displayModel(p)) + '</strong><small>' + esc(tr(p.name)) + '</small></span>' +
        '<button type="button" data-inquiry-remove="' + esc(p.id) + '" aria-label="Remove">×</button></div>';
    }).join('') : '<p class="inquiry-empty">' + esc(t('common.emptyInquiry')) + '</p>';
    $$('[data-inquiry-remove]').forEach(function (b) {
      b.addEventListener('click', function () {
        inquiryIds = inquiryIds.filter(function (id) { return id !== b.getAttribute('data-inquiry-remove'); });
        saveInquiry(); renderAll(); openInquiry();
      });
    });
    $('#mobileCatalog').textContent = t('common.catalog');
    $('#mobileInquiry').innerHTML = esc(t('common.inquiryList')) + ' <span class="inquiry-count">' + items.length + '</span>';
    var mobileWa = $('#mobileWa');
    mobileWa.textContent = t('common.whatsappQuote');
    mobileWa.href = waLink('Hello MIXDOR, I would like to request your catalog and a wholesale quotation.');
    var heroWa = $('#heroWaBtn');
    if (heroWa) heroWa.href = waLink('Hello MIXDOR, I would like a wholesale quotation. Please send your catalog, MOQ and OEM/private-label details.');
  }
  function openInquiry() {
    renderInquiryUI();
    $('#inquiryDrawer').classList.add('open');
    $('#inquiryDrawer').setAttribute('aria-hidden', 'false');
    $('#inquiryBackdrop').hidden = false;
    document.body.classList.add('inquiry-open');
  }
  function closeInquiry() {
    var drawer = $('#inquiryDrawer'); if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    $('#inquiryBackdrop').hidden = true;
    document.body.classList.remove('inquiry-open');
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('[data-inquiry-toggle]') : null;
    if (!btn) return;
    var id = btn.getAttribute('data-inquiry-toggle');
    if (inquiryIds.indexOf(id) >= 0) inquiryIds = inquiryIds.filter(function (x) { return x !== id; });
    else inquiryIds.push(id);
    saveInquiry(); renderAll();
  });

  var ICONS = {
    blender: '<path d="M6 3v7a3 3 0 0 0 6 0V3M9 3v18M17 3c-1.7 1.5-2.5 3.5-2.5 6.5h5C19.5 6.5 18.7 4.5 17 3ZM17 10v11"/>',
    juicer: '<path d="M7 4h10l-1 16H8L7 4ZM9 4V2h6v2M10 10h4M11 14h2"/>',
    airfryer: '<rect x="6" y="4" width="12" height="17" rx="3"/><circle cx="12" cy="9" r="3"/><path d="M9 16h6"/>',
    iron: '<path d="M3 17c0-5 4-9 10-9 4 0 6 2 7 5H3v4ZM3 17h18v3H3z"/>',
    kettle: '<path d="M6 9h12l-1 11H7L6 9ZM18 11c3 0 3 5 0 5M9 9V6h6v3"/>',
    breakfast: '<rect x="3" y="7" width="18" height="12" rx="3"/><path d="M7 7V4M12 7V4M17 7V4M7 13h10"/>',
    quality: '<path d="M12 2 4 5v6c0 5 3.4 9.2 8 11 4.6-1.8 8-6 8-11V5l-8-3Z"/><path d="m9 12 2 2 4-4"/>',
    factory: '<path d="M3 21V10l6 4V10l6 4V7h6v14H3ZM7 17h1M11 17h1M15 17h1M19 17h1"/>',
    custom: '<path d="M12 2 4 5v6c0 5 3.4 9.2 8 11 4.6-1.8 8-6 8-11V5l-8-3Z"/><path d="M12 8v8M8 12h8"/>',
    shipping: '<path d="M3 16c2 0 2.5 2 4.5 2S10 16 12 16s2.5 2 4.5 2S19 16 21 16M5 13V7h14v6M12 3v4"/>',
    check: '<path d="m5 12 4 4 10-10"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    chat: '<path d="M21 12a8 8 0 0 1-8 8H7l-4 2 1.5-5A8 8 0 1 1 21 12Z"/>'
  };
  function icon(n, cls) { return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || ICONS.check) + '</svg>'; }

  var revealObserver = null;
  function observeReveal() {
    var items = $$('.reveal:not(.visible)');
    if (!('IntersectionObserver' in window)) { items.forEach(function (el) { el.classList.add('visible'); }); return; }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
        });
      }, { threshold: .04, rootMargin: '0px 0px -20px 0px' });
    }
    items.forEach(function (el) { revealObserver.observe(el); });
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el && value) el.setAttribute('content', value);
  }
  function renderBrand() {
    var titles = {
      home: tr(SITE.positioning),
      categories: t('cat.title'),
      product: t('nav.products'),
      about: t('about.title'),
      contact: t('contact.title')
    };
    document.title = SITE.brand + ' | ' + (titles[page()] || tr(SITE.positioning));
    setMeta('meta[property="og:title"]', document.title);
    $$('[data-brand]').forEach(function (el) { el.textContent = SITE.brand; });
  }

  function contactLabels() {
    var labels = {
      zh: ['邮箱', 'WhatsApp', '地址'], en: ['Email', 'WhatsApp', 'Address'],
      ar: ['البريد الإلكتروني', 'واتساب', 'العنوان'], fa: ['ایمیل', 'واتساپ', 'آدرس'],
      fr: ['E-mail', 'WhatsApp', 'Adresse'], es: ['Correo', 'WhatsApp', 'Dirección']
    };
    return labels[lang] || labels.en;
  }
  function contactList() {
    var c = SITE.contact || {};
    var labels = contactLabels();
    return [
      { icon: 'mail', label: labels[0], value: c.email, href: 'mailto:' + c.email },
      { icon: 'chat', label: labels[1], value: c.phone, href: waLink('Hello MIXDOR, I would like to request your small home appliance catalog and quotation.') },
      { icon: 'pin', label: labels[2], value: tr(c.address), href: '' }
    ];
  }
  function renderContactInfo() {
    var list = contactList();
    var box = $('#contactMethods');
    if (box) box.innerHTML = list.map(function (it) {
      var inner = icon(it.icon) + '<span><small>' + esc(it.label) + '</small><strong>' + esc(it.value) + '</strong></span>';
      return it.href ? '<a class="contact-method" href="' + esc(it.href) + '" target="_blank" rel="noopener">' + inner + '</a>' : '<div class="contact-method">' + inner + '</div>';
    }).join('');
    var footerBox = $('#footerContact');
    if (footerBox) footerBox.innerHTML = list.map(function (it) {
      var value = it.href ? '<a href="' + esc(it.href) + '" target="_blank" rel="noopener">' + esc(it.value) + '</a>' : esc(it.value);
      return '<div class="footer-line">' + icon(it.icon) + '<span>' + value + '</span></div>';
    }).join('');
    var wa = $('#floatingWa');
    if (wa) wa.href = waLink('Hello MIXDOR, I would like to request your small home appliance catalog and quotation.');
  }
  function renderFooterNav() {
    var box = $('#footerNav');
    if (!box) return;
    box.innerHTML = [
      ['index.html', 'nav.home'], ['categories.html', 'nav.products'],
      ['about.html', 'nav.about'], ['contact.html', 'nav.contact']
    ].map(function (p) { return '<a href="' + p[0] + '">' + esc(t(p[1])) + '</a>'; }).join('');
  }

  function renderLangMenu() {
    var box = $('#langMenu');
    if (!box) return;
    box.innerHTML = LANGS.map(function (l) {
      return '<button type="button" data-lang="' + l.code + '" class="' + (l.code === lang ? 'active' : '') + '" aria-pressed="' + (l.code === lang) + '">' + l.label + '</button>';
    }).join('');
    $$('#langMenu button').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        setLang(b.getAttribute('data-lang'));
        box.classList.remove('open');
        var btn = $('#langBtn'); if (btn) btn.setAttribute('aria-expanded', 'false');
      });
    });
    var label = $('#langLabel');
    if (label) label.textContent = (LANGS.filter(function (l) { return l.code === lang; })[0] || LANGS[1]).label;
  }
  function setLang(next) {
    lang = next;
    localStorage.setItem('mixdor-lang', lang);
    renderAll();
  }

  function featuredProducts() {
    var products = SITE.products || [];
    // Representative products all use MIXDOR-header artwork. Air fryers, heating,
    // other kitchen and personal care currently have no MIXDOR-header image, so
    // the eight slots use two each from the four categories that do.
    var featuredIds = [
      'p059-mx-6030', 'p015-mx-13001', 'p028-mx-7011', 'p124-mx-18301-6',
      'p108-mx-21001', 'p016-mx-13005', 'p035-mx-7023', 'p151-mx-5009-m3'
    ];
    var chosen = featuredIds.map(function (id) {
      return products.filter(function (p) { return p.id === id; })[0];
    }).filter(Boolean);
    if (chosen.length) return chosen;
    (SITE.categories || []).forEach(function (cat) {
      var inCat = products.filter(function (p) { return p.category === cat.key; });
      var pick = inCat.filter(function (p) { return p.badge; })[0] || inCat[0];
      if (pick) chosen.push(pick);
    });
    return chosen.slice(0, 8);
  }
  function renderHome() {
    var sg = $('#statsGrid');
    if (sg) sg.innerHTML = (SITE.stats || []).map(function (s) {
      return '<div class="stat-item"><strong>' + esc(s.value) + '</strong><span>' + esc(tr(s.label)) + '</span></div>';
    }).join('');
    var cg = $('#homeCategories');
    if (cg) cg.innerHTML = (SITE.categories || []).map(function (c) {
      return '<a class="category-card reveal" href="categories.html?cat=' + esc(c.key) + '">' +
        '<span class="category-icon">' + icon(c.icon) + '</span><span><h3>' + esc(tr(c.name)) + '</h3>' +
        '<span>' + esc((SITE.products || []).filter(function (p) { return p.category === c.key; }).length) + ' ' + esc(t('cat.count')) + '</span></span>' +
        '<span class="category-arrow" aria-hidden="true">→</span></a>';
    }).join('');
    var pg = $('#homeProducts');
    if (pg) pg.innerHTML = featuredProducts().map(productCard).join('');
    var vg = $('#valueGrid');
    if (vg) vg.innerHTML = (SITE.values || []).map(valueCard).join('');
  }
  function valueCard(v) {
    return '<article class="value-card reveal"><span class="value-icon">' + icon(v.icon) + '</span>' +
      '<h3>' + esc(tr(v.title)) + '</h3><p>' + esc(tr(v.desc)) + '</p></article>';
  }

  function productImage(p) {
    if (p.image && (p.image.indexOf('/') >= 0 || /\.(jpe?g|png|webp|avif)$/i.test(p.image))) return p.image;
    var sub = (p.subcategory || '').toLowerCase();
    if (sub.indexOf('air fryer') >= 0) return 'airfryer-mx550.svg';
    if (sub.indexOf('blender') >= 0 || sub.indexOf('food processor') >= 0) return 'blender-mx808.svg';
    if (sub.indexOf('juicer') >= 0) return 'juicer-mx330.svg';
    if (sub.indexOf('chopper') >= 0 || sub.indexOf('meat grinder') >= 0 || sub.indexOf('hand mixer') >= 0) return 'chopper-mx140.svg';
    if (sub.indexOf('coffee') >= 0 || sub.indexOf('powder') >= 0) return 'coffee-mx12.svg';
    if (sub.indexOf('kettle') >= 0 || sub.indexOf('tea') >= 0) return 'kettle-mx17.svg';
    if (sub.indexOf('iron') >= 0) return 'iron-mx240.svg';
    if (sub.indexOf('breakfast') >= 0 || sub.indexOf('oven') >= 0 || sub.indexOf('cooker') >= 0 || sub.indexOf('stove') >= 0 || sub.indexOf('hot plate') >= 0) return 'breakfast-mx200.svg';
    if (sub.indexOf('heater') >= 0 || sub.indexOf('ice maker') >= 0) return 'humidifier-mx400.svg';
    if (p.category === 'personal') return 'vacuum-mx200.svg';
    return p.image || 'hero-mixdor.svg';
  }
  function productSummary(p) {
    return p.power ? t('prod.power') + ': ' + p.power : '';
  }
  function productCard(p) {
    var b = tr(p.badge);
    var nm = tr(p.name);
    var link = 'product.html?id=' + encodeURIComponent(p.id);
    var wa = waLink('Hello MIXDOR, I am interested in ' + displayModel(p) + ' (' + nm + '). Please send me the quotation.');
    var chips = '';
    if (p.pcs_per_ctn) chips += '<span>PCS/CTN: ' + esc(p.pcs_per_ctn) + '</span>';
    if (p.cbm) chips += '<span>CBM: ' + esc(p.cbm) + '</span>';
    return '<article class="product-card reveal" data-id="' + esc(p.id) + '">' +
      '<a class="product-media" href="' + link + '" aria-label="' + esc(nm) + '">' +
      (b ? '<span class="product-badge">' + esc(b) + '</span>' : '') +
      '<img src="assets/images/' + esc(productImage(p)) + '" alt="' + esc(nm) + '" width="1200" height="1200" loading="lazy" /></a>' +
      '<div class="product-body"><span class="product-model">' + esc(displayModel(p)) + '</span>' +
      '<h3><a href="' + link + '">' + esc(nm) + '</a></h3><p>' + esc(productSummary(p)) + '</p>' +
      (chips ? '<div class="product-chips">' + chips + '</div>' : '') +
      '<div class="product-bottom">' +
      '<a class="product-link" href="' + link + '">' + esc(t('common.view')) + ' →</a>' +
      '<button type="button" class="product-add' + (inquiryIds.indexOf(p.id) >= 0 ? ' added' : '') + '" data-inquiry-toggle="' + esc(p.id) + '" aria-pressed="' + (inquiryIds.indexOf(p.id) >= 0) + '">' + esc(inquiryIds.indexOf(p.id) >= 0 ? t('common.added') : t('common.addInquiry')) + '</button>' +
      '<a class="product-wa" href="' + wa + '" target="_blank" rel="noopener">' + esc(t('common.inquire')) + '</a>' +
      '</div></div></article>';
  }

  var activeCat = 'all';
  var activeSub = 'all';
  var sortMode = 'featured';
  var onlyHot = false;
  var query = '';
  var visibleLimit = 24;
  var catalogInitialized = false;
  var catalogBound = false;
  var toolbarOpen = window.innerWidth > 760;
  function filteredProducts() {
    var list = (SITE.products || []).filter(function (p) {
      if (activeCat !== 'all' && p.category !== activeCat) return false;
      if (activeSub !== 'all' && p.subcategory !== activeSub) return false;
      if (onlyHot && !p.badge) return false;
      if (!query) return true;
      var cat = (SITE.categories || []).filter(function (c) { return c.key === p.category; })[0];
      var haystack = [
        p.item_no, displayModel(p), p.subcategory, subcategoryName(p.subcategory), p.power, p.pcs_per_ctn, p.ctn_size, p.cbm, p.nw_gw,
        p.name && Object.values(p.name).join(' '),
        cat && Object.values(cat.name).join(' ')
      ].join(' ').toLowerCase();
      return haystack.indexOf(query) >= 0;
    });
    if (sortMode === 'hot') list.sort(function (a, b) { return (b.badge ? 1 : 0) - (a.badge ? 1 : 0); });
    if (sortMode === 'model') list.sort(function (a, b) { return String(a.item_no).localeCompare(String(b.item_no)); });
    return list;
  }
  function syncCatalogUrl() {
    if (!window.history || !history.replaceState) return;
    var params = new URLSearchParams();
    if (activeCat !== 'all') params.set('cat', activeCat);
    if (query) params.set('q', query);
    if (activeSub !== 'all') params.set('sub', activeSub);
    if (sortMode !== 'featured') params.set('sort', sortMode);
    if (onlyHot) params.set('hot', '1');
    history.replaceState(null, '', 'categories.html' + (params.toString() ? '?' + params.toString() : ''));
  }
  function renderToolbarToggle() {
    var toolbar = $('#catalogToolbar');
    var toggle = $('#toolbarToggle');
    var current = $('#toolbarCurrent');
    if (!toolbar || !toggle) return;
    toolbar.classList.toggle('open', toolbarOpen);
    toggle.setAttribute('aria-expanded', toolbarOpen ? 'true' : 'false');
    if (current) {
      var cat = (SITE.categories || []).filter(function (c) { return c.key === activeCat; })[0];
      current.textContent = cat ? tr(cat.name) : t('common.all');
    }
  }
  function renderCatalog() {
    var grid = $('#catalogGrid');
    if (!grid) return;
    var filtered = filteredProducts();
    var shown = filtered.slice(0, visibleLimit);
    grid.innerHTML = shown.map(productCard).join('');
    var count = $('#resultCount');
    if (count) count.textContent = shown.length + ' / ' + (filtered.length > 200 ? '200+' : filtered.length) + ' ' + t('cat.count');
    var empty = $('#emptyState');
    if (empty) empty.style.display = filtered.length ? 'none' : 'block';
    var loadMore = $('#loadMore');
    if (loadMore) loadMore.style.display = filtered.length > shown.length ? '' : 'none';
    observeReveal();
  }
  function renderCategoriesPage() {
    if (!catalogInitialized) {
      var params = new URLSearchParams(location.search);
      activeCat = params.get('cat') || 'all';
      query = (params.get('q') || '').trim().toLowerCase();
      activeSub = params.get('sub') || 'all';
      sortMode = params.get('sort') || 'featured';
      onlyHot = params.get('hot') === '1';
      catalogInitialized = true;
    }
    var tabs = $('#filterTabs');
    if (tabs) {
      tabs.innerHTML = [{ key: 'all', name: t('common.all') }].concat((SITE.categories || []).map(function (c) {
        return { key: c.key, name: tr(c.name) };
      })).map(function (c) {
        return '<button type="button" class="filter-tab' + (c.key === activeCat ? ' active' : '') + '" data-cat="' + esc(c.key) + '" aria-pressed="' + (c.key === activeCat) + '">' + esc(c.name) + '</button>';
      }).join('');
      $$('.filter-tab').forEach(function (b) {
        b.addEventListener('click', function () {
          activeCat = b.getAttribute('data-cat');
          activeSub = 'all';
          visibleLimit = 24;
          if (window.innerWidth <= 760) toolbarOpen = false;
          syncCatalogUrl();
          renderCategoriesPage();
        });
      });
    }
    renderToolbarToggle();
    var tools = $('#catalogTools');
    if (tools) {
      var subs = [];
      (SITE.products || []).forEach(function (p) {
        if ((activeCat === 'all' || p.category === activeCat) && p.subcategory && subs.indexOf(p.subcategory) < 0) subs.push(p.subcategory);
      });
      subs.sort();
      if (activeSub !== 'all' && subs.indexOf(activeSub) < 0) activeSub = 'all';
      tools.innerHTML =
        '<label><span>' + esc(t('cat.subcategory')) + '</span><select id="subFilter"><option value="all">' + esc(t('cat.allSub')) + '</option>' +
        subs.map(function (sub) { return '<option value="' + esc(sub) + '"' + (sub === activeSub ? ' selected' : '') + '>' + esc(subcategoryName(sub)) + '</option>'; }).join('') + '</select></label>' +
        '<label><span>' + esc(t('cat.sort')) + '</span><select id="sortFilter">' +
        [['featured', t('cat.sortFeatured')], ['hot', t('cat.sortHot')], ['model', t('cat.sortModel')]].map(function (o) {
          return '<option value="' + o[0] + '"' + (o[0] === sortMode ? ' selected' : '') + '>' + esc(o[1]) + '</option>';
        }).join('') + '</select></label>' +
        '<label class="hot-toggle"><input type="checkbox" id="hotFilter"' + (onlyHot ? ' checked' : '') + ' /> <span>' + esc(t('cat.onlyHot')) + '</span></label>';
      $('#subFilter').addEventListener('change', function () { activeSub = this.value; visibleLimit = 24; syncCatalogUrl(); renderCategoriesPage(); });
      $('#sortFilter').addEventListener('change', function () { sortMode = this.value; visibleLimit = 24; syncCatalogUrl(); renderCatalog(); });
      $('#hotFilter').addEventListener('change', function () { onlyHot = this.checked; visibleLimit = 24; syncCatalogUrl(); renderCatalog(); });
    }
    var search = $('#searchInput');
    if (search) {
      search.placeholder = t('cat.search');
      search.setAttribute('aria-label', t('common.search'));
      if (document.activeElement !== search) search.value = query;
    }
    if (!catalogBound) {
      catalogBound = true;
      var toolbarToggle = $('#toolbarToggle');
      if (toolbarToggle) toolbarToggle.addEventListener('click', function () {
        toolbarOpen = !toolbarOpen;
        renderToolbarToggle();
      });
      var timer = null;
      if (search) search.addEventListener('input', function () {
        clearTimeout(timer);
        timer = setTimeout(function () {
          query = search.value.trim().toLowerCase();
          visibleLimit = 24;
          syncCatalogUrl();
          renderCatalog();
        }, 120);
      });
      var loadMore = $('#loadMore');
      if (loadMore) loadMore.addEventListener('click', function () {
        visibleLimit += 24;
        renderCatalog();
      });
    }
    renderCatalog();
  }

  function specRows(p) {
    var rows = [
      [t('prod.name'), tr(p.name)],
      [t('prod.power'), p.power],
      [t('common.packing'), p.pcs_per_ctn],
      [t('common.carton'), p.ctn_size],
      [t('common.cbm'), p.cbm],
      [t('common.weight'), p.nw_gw]
    ].filter(function (item) { return item[1]; });
    return rows.map(function (item) {
      return '<tr><td>' + esc(item[0]) + '</td><td>' + esc(item[1]) + '</td></tr>';
    }).join('');
  }
  function updateProductSeo(p, nm, cat) {
    var title = nm + ' | MIXDOR';
    var description = [nm, p.power, p.pcs_per_ctn ? 'PCS/CTN ' + p.pcs_per_ctn : '', p.ctn_size, p.cbm ? 'CBM ' + p.cbm : '', p.nw_gw].filter(Boolean).join(' · ');
    document.title = title;
    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', location.href.split('#')[0]);
    var old = $('#productJsonLd');
    if (old) old.remove();
    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'productJsonLd';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: nm,
      sku: p.item_no,
      description: description,
      image: new URL('assets/images/' + productImage(p), location.href).href,
      brand: { '@type': 'Brand', name: 'MIXDOR' }
    });
    document.head.appendChild(script);
  }
  function renderProductPage() {
    var id = new URLSearchParams(location.search).get('id');
    var p = (SITE.products || []).filter(function (x) { return x.id === id; })[0];
    var box = $('#productDetail');
    if (!box) return;
    if (!p) {
      box.innerHTML = '<div class="empty-state"><h2>' + esc(t('prod.notFound')) + '</h2><a class="btn btn-primary" href="categories.html">' + esc(t('common.back')) + '</a></div>';
      var relBox = $('#relatedProducts');
      if (relBox) relBox.innerHTML = featuredProducts().slice(0, 4).map(productCard).join('');
      return;
    }
    var cat = (SITE.categories || []).filter(function (c) { return c.key === p.category; })[0];
    var nm = tr(p.name);
    updateProductSeo(p, nm, cat);
    var wa = waLink('Hello MIXDOR, please quote ' + displayModel(p) + ' (' + nm + '). Quantity: ___ . Destination: ___ . OEM/private label: ___ .');
    box.innerHTML =
      '<div class="detail-media"><img src="assets/images/' + esc(productImage(p)) + '" alt="' + esc(nm) + '" width="1200" height="1200" /></div>' +
      '<div class="detail-info"><a class="back-link" href="categories.html?cat=' + esc(p.category) + '">← ' + esc(t('common.back')) + '</a>' +
      '<h1>' + esc(nm) + '</h1>' +
      '<table class="spec-table detail-spec-table"><tbody>' + specRows(p) + '</tbody></table>' +
      '<div class="detail-actions"><a class="btn btn-primary btn-lg" href="' + wa + '" target="_blank" rel="noopener">' + esc(t('common.inquireWa')) + '</a>' +
      '<a class="btn btn-outline btn-lg" href="contact.html?product=' + encodeURIComponent(nm + ' ' + displayModel(p)) + '">' + esc(t('prod.inquire')) + '</a>' +
      '<button type="button" class="btn btn-outline btn-lg detail-add' + (inquiryIds.indexOf(p.id) >= 0 ? ' added' : '') + '" data-inquiry-toggle="' + esc(p.id) + '">' + esc(inquiryIds.indexOf(p.id) >= 0 ? t('common.added') : t('common.addInquiry')) + '</button></div>' +
      '</div>';
    var rel = $('#relatedProducts');
    if (rel) {
      var others = (SITE.products || []).filter(function (x) { return x.id !== p.id && x.category === p.category; }).slice(0, 4);
      if (!others.length) others = featuredProducts().filter(function (x) { return x.id !== p.id; }).slice(0, 4);
      rel.innerHTML = others.map(productCard).join('');
    }
  }

  function renderAboutPage() {
    var g = $('#aboutValues');
    if (g) g.innerHTML = (SITE.values || []).map(valueCard).join('');
    var checks = $('#aboutChecks');
    if (checks) checks.innerHTML = (SITE.stats || []).map(function (s) {
      return '<li>' + icon('check') + '<span>' + esc(s.value) + ' ' + esc(tr(s.label)) + '</span></li>';
    }).join('');
  }

  function collectForm(form) {
    var data = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (el.name) data[el.name] = String(el.value || '').trim();
    });
    return data;
  }
  function validInquiry(data) {
    return data.name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) && data.message;
  }
  function inquiryBody(data) {
    return [
      'Name: ' + data.name,
      'Email: ' + data.email,
      'Company: ' + (data.company || '-'),
      'Country / Destination: ' + (data.country || '-'),
      'WhatsApp: ' + (data.whatsapp || '-'),
      'Inquiry type: ' + (data.service || '-'),
      'Product: ' + (data.product || '-'),
      'Quantity: ' + (data.qty || '-'),
      '',
      'Message:',
      data.message
    ].join('\n');
  }
  function initForm() {
    var form = $('#inquiryForm');
    if (!form || form.dataset.bound) return;
    form.dataset.bound = 'true';
    var pre = new URLSearchParams(location.search).get('product');
    var input = form.querySelector('[name="product"]');
    if (pre && input) input.value = pre;
    var note = $('#formNote');
    function showInvalid() {
      if (note) { note.textContent = t('contact.invalid'); note.className = 'form-note error'; }
    }
    var waButton = $('#whatsappInquiry');
    if (waButton) waButton.addEventListener('click', function () {
      var data = collectForm(form);
      if (data.website) return;
      if (!data.name || !data.message || (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))) { showInvalid(); return; }
      window.open(waLink('Hello MIXDOR, I would like to send an inquiry.\n\n' + inquiryBody(data)), '_blank', 'noopener');
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('button[type="submit"]');
      var data = collectForm(form);
      if (data.website) return;
      if (!validInquiry(data)) { showInvalid(); return; }
      var endpoint = (SITE.formEndpoint || '').trim();
      if (endpoint) {
        if (btn) { btn.textContent = t('contact.sending'); btn.disabled = true; }
        fetch(endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(data) })
          .then(function (r) {
            if (!r.ok) throw new Error('bad');
            if (note) { note.textContent = t('contact.success'); note.className = 'form-note success'; }
            form.reset();
          })
          .catch(function () { if (note) { note.textContent = t('contact.fail'); note.className = 'form-note error'; } })
          .finally(function () { if (btn) { btn.textContent = t('contact.submit'); btn.disabled = false; } });
      } else {
        window.location.href = 'mailto:' + (SITE.formEmail || SITE.contact.email) +
          '?subject=' + encodeURIComponent('MIXDOR inquiry from ' + data.name) +
          '&body=' + encodeURIComponent(inquiryBody(data));
        if (note) { note.textContent = t('contact.mailOpened'); note.className = 'form-note success'; }
      }
    });
  }

  function initUI() {
    var header = $('#siteHeader');
    window.addEventListener('scroll', function () { if (header) header.classList.toggle('scrolled', window.scrollY > 20); }, { passive: true });
    var menu = $('#menuToggle'), nav = $('#mainNav');
    if (menu && nav) {
      menu.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        menu.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      $$('#mainNav a').forEach(function (a) {
        a.addEventListener('click', function () {
          nav.classList.remove('open');
          menu.setAttribute('aria-expanded', 'false');
        });
      });
    }
    var langBtn = $('#langBtn'), langMenu = $('#langMenu');
    if (langBtn && langMenu) {
      langBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var open = langMenu.classList.toggle('open');
        langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', function () {
        langMenu.classList.remove('open');
        langBtn.setAttribute('aria-expanded', 'false');
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          langMenu.classList.remove('open');
          langBtn.setAttribute('aria-expanded', 'false');
          if (nav) nav.classList.remove('open');
          if (menu) menu.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }
  function markActiveNav() {
    var map = { home: 'index.html', categories: 'categories.html', product: 'categories.html', about: 'about.html', contact: 'contact.html' };
    var target = map[page()];
    $$('.main-nav a').forEach(function (a) {
      var active = a.getAttribute('href') === target;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }

  function renderAll() {
    var rtl = !!RTL[lang];
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : lang);
    document.documentElement.setAttribute('dir', rtl ? 'rtl' : 'ltr');
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    renderBrand();
    renderLangMenu();
    renderContactInfo();
    renderFooterNav();
    renderInquiryUI();
    markActiveNav();
    if (page() === 'home') renderHome();
    if (page() === 'categories') renderCategoriesPage();
    if (page() === 'product') renderProductPage();
    if (page() === 'about') renderAboutPage();
    observeReveal();
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderAll();
    initForm();
    initUI();
  });
})();
