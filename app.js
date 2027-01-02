const products = [
  {
    name: 'Liquid Sort: Online & Offline',
    ar: 'فرز الألوان أونلاين وبدون نت',
    stackKey: 'kotlin',
    level: 'Procedural chapters',
    levelAr: 'فصول إجرائية',
    tech: 'Kotlin · Jetpack Compose',
    desc: 'Race a rival online using the same bottles in three stages, or sort colors offline to collect 20 perfumes and discover endless new blends. Hidden layers, locked bottles and daily challenges keep puzzles fresh.',
    descAr: 'سابق خصمك أونلاين بالقوارير نفسها عبر ثلاث مراحل، أو رتّب الألوان بدون نت واجمع 20 عطرًا ثم اكتشف خلطات بلا نهاية. طبقات مخفية وقوارير مقفلة وتحديات يومية.',
    img: 'assets/catalog/liquidsort-hero.jpg',
    video: 'https://www.youtube.com/watch?v=Ast1zA9w7RQ',
    videoAr: 'https://www.youtube.com/watch?v=AalFGLIQpns',
    play: 'https://play.google.com/store/apps/details?id=com.gr8.games.liquidsortpuzzle'
  }
];

const catalogFilters = [{ id: 'all', en: 'Games', ar: 'الألعاب' }];

const playStoreApps = [
  {
      "slug": "dusk",
      "group": "game",
      "featuredOnGamesPage": true,
      "name": "2D Platformer: Sword Fighting",
      "ar": "شفرات الظل: قتال بالسيف",
      "catEn": "Action · Platformer",
      "catAr": "أكشن · منصات",
      "desc": "Fight through 100 stages and 15 formidable bosses in Dusk Circuit. Choose from four fighters, link sword combos with aerial attacks, and take on cargo escort and core recovery missions.",
      "descAr": "خُض 100 مرحلة وواجه 15 زعيمًا في شفرات الظل. اختر من أربعة مقاتلين، وادمج ضربات السيف مع الهجمات الجوية، وأكمل مهام مرافقة العربات واستعادة النواة.",
      "priceEn": "Contains ads",
      "priceAr": "تحتوي إعلانات",
      "icon": "assets/studio-2027/dusk-icon.png",
      "pkg": "com.skytrail.cloudpaws"
  },
  {
    slug: 'inkear',
    group: 'app',
    featuredOnGamesPage: false,
    name: 'Inkear: Offline Speech to Text',
    ar: 'Inkear: تحويل الصوت إلى نص',
    catEn: 'Productivity',
    catAr: 'الإنتاجية',
    desc: 'Speech to text & audio transcription, offline: lectures, meetings, voice notes.',
    descAr: 'تحويل الصوت إلى نص بدون إنترنت: محاضرات واجتماعات ورسائل صوتية، بخصوصية تامة.',
    priceEn: 'One-time purchase',
    priceAr: 'شراء لمرة واحدة',
    icon: 'assets/play/inkear.png',
    pkg: 'com.gr8.app.inkear'
  },
  {
    slug: 'habitloom',
    group: 'app',
    featuredOnGamesPage: false,
    name: 'Habit Tracker - Habit Loom',
    ar: 'Habit Loom: عادات يومية',
    catEn: 'Productivity',
    catAr: 'الإنتاجية',
    desc: 'Build daily habits, tick them off and watch your streaks grow. Private & simple.',
    descAr: 'ابنِ عادات يومية، وقم بإنجازها، وشاهد سلسلة إنجازاتك تتزايد. الأمر بسيط وسري.',
    priceEn: 'Free · No Ads',
    priceAr: 'مجاني · بلا إعلانات',
    icon: 'assets/play/habitloom.png',
    pkg: 'com.fennoru.habitloom'
  },
  {
    slug: 'qrcode',
    group: 'app',
    featuredOnGamesPage: false,
    name: 'QR Nexus Pro: Scanner & Creator',
    ar: 'QR Nexus Pro - قارئ ومولد QR',
    catEn: 'Tools',
    catAr: 'أدوات',
    desc: 'Fast accurate QR code and barcode scanner & generator with custom logos & colors.',
    descAr: 'أسرع وأدق قارئ ومولد لرموز QR والباركود مع تخصيص الألوان ودعم كامل دون إنترنت.',
    priceEn: 'Free',
    priceAr: 'مجاني',
    icon: 'assets/play/qrcode.png',
    pkg: 'com.gr8.sup.qrcode'
  },
  {
    slug: 'emsakyah',
    group: 'app',
    featuredOnGamesPage: false,
    name: 'Ramadan 2027 Imsakiyah & Adhan',
    ar: 'إمساكية رمضان 2027 والأذان',
    catEn: 'Tools',
    catAr: 'أدوات',
    desc: 'Ramadan timetable, prayer times & adhan, Qibla, Quran recitation, azkar, ruqyah.',
    descAr: 'إمساكية رمضان ومواقيت الصلاة والأذان، القبلة، القرآن مسموعاً، الأذكار والرقية.',
    priceEn: 'Free',
    priceAr: 'مجاني',
    icon: 'assets/play/emsakyah.png',
    pkg: 'com.gr8.apps.sup.emsakyah'
  },
  {
    slug: 'chess',
    group: 'game',
    featuredOnGamesPage: true,
    name: 'Chess Offline: Puzzles & Coach',
    ar: 'تحليل شطرنج وألغاز بدون نت',
    catEn: 'Board · Chess AI',
    catAr: 'شطرنج · ذكاء اصطناعي',
    desc: 'Train offline, play online, and review your games with voice coach Noura.',
    descAr: 'تدرّب دون إنترنت والعب أونلاين وراجع مبارياتك مع مدرّبتك الصوتية نورا.',
    priceEn: 'Free',
    priceAr: 'مجاني',
    icon: 'assets/chess/icon_512.png',
    pkg: 'com.gr8.games.chess.chesswithai'
  },
  {
    slug: 'psycho',
    group: 'game',
    featuredOnGamesPage: true,
    name: 'Physics Sandbox: Gizmo Puzzles',
    ar: 'آليات مجنونة: ألغاز فيزيائية',
    catEn: 'Simulation · Physics',
    catAr: 'فيزياء · آلات',
    desc: 'Build wacky contraptions, trigger chain reactions & solve fun physics puzzles!',
    descAr: 'ابنِ آلات ذكية، ابتكر تفاعلات متسلسلة، وتحدَّ عقلك بأمتع الألغاز الفيزيائية!',
    priceEn: 'Free',
    priceAr: 'مجاني',
    icon: 'assets/play/psycho.png',
    pkg: 'com.gr8.games.crazymachines'
  },
  {
    slug: 'gamesbox',
    group: 'game',
    featuredOnGamesPage: false,
    name: 'Games Box: Tarneeb & Basra',
    ar: 'Games Box: ألعاب بدون نت',
    catEn: '10 Offline Games',
    catAr: '10 ألعاب بدون نت',
    desc: '10 offline games: Police Pursuit 3D, Tarneeb, Basra, Dominoes, Solitaire & more.',
    descAr: '10 ألعاب بدون إنترنت: مطاردة شرطة 3D، طرنيب، باصرة، دومينو، سوليتير وألغاز.',
    priceEn: 'Free',
    priceAr: 'مجاني',
    icon: 'assets/play/gamesbox.png',
    pkg: 'com.gr8.games.gamesbox'
  },
  {
    slug: 'tarneeb',
    group: 'game',
    featuredOnGamesPage: false,
    name: 'Tarneeb 41 Online & Offline AI',
    ar: 'طرنيب 41 أونلاين وبدون نت',
    catEn: 'Cards · Online & Offline',
    catAr: 'ورق · أونلاين وبدون نت',
    desc: 'Play online with four players or offline with eight AI characters; daily and weekly events.',
    descAr: 'العب طرنيب أونلاين على طاولة أربعة لاعبين أو دون نت مع ثماني شخصيات بالذكاء الاصطناعي، وشارك في الفعاليات اليومية والأسبوعية.',
    priceEn: 'Free',
    priceAr: 'مجاني',
    icon: 'assets/play/tarneeb.png',
    pkg: 'com.gr8.games.tarneeb'
  },
  {
    slug: 'basra',
    group: 'game',
    featuredOnGamesPage: false,
    name: 'Basra: Online & Offline AI',
    ar: 'باصرة كوتشينة أونلاين وبدون نت',
    catEn: 'Card Game',
    catAr: 'لعبة ورق',
    desc: 'Play Basra online or offline against eight voiced AI opponents. Choose Egyptian or Palestinian rules, compete in daily and weekly events, or play the Basra Cup and friend challenges. An AI opponent may fill in online.',
    descAr: 'العب الباصرة أونلاين أو بدون نت ضد ثمانية خصوم ناطقين بالذكاء الاصطناعي. اختر القواعد المصرية أو الفلسطينية، ونافس في فعاليات يومية وأسبوعية أو كأس الباصرة وتحديات الأصدقاء. قد يلعب الكمبيوتر ضدك أونلاين.',
    priceEn: 'Free',
    priceAr: 'مجاني',
    icon: 'assets/play/basra.png',
    pkg: 'com.gr8.games.basra'
  },
  {
    slug: 'sudoku',
    group: 'game',
    featuredOnGamesPage: true,
    name: "Killer Sudoku Online & Offline",
    ar: "سودوكو وكيلر أونلاين وبدون نت",
    catEn: 'Number Puzzle',
    catAr: 'ألغاز أرقام',
    desc: "Race an online rival on the same Classic or Killer Sudoku puzzle, or practice Classic, Killer and Mini offline with a step-by-step teacher. Solve 240 puzzles across 20 constellations.",
    descAr: "سابق خصمك أونلاين باللغز نفسه في كلاسيك أو كيلر سودوكو، أو تدرّب بدون نت في كلاسيك وكيلر وميني مع معلّم يشرح خطوة بخطوة. حلّ 240 لغزًا عبر 20 كوكبة.",
    priceEn: 'Free',
    priceAr: 'مجاني',
    icon: "assets/studio-2027/sudoku-20261224-icon.png",
    pkg: 'com.games.sup.sudoku'
  },
  {
    slug: 'liquidsort',
    group: 'game',
    featuredOnGamesPage: true,
    name: "Liquid Sort: Online & Offline",
    ar: "فرز الألوان أونلاين وبدون نت",
    catEn: 'Puzzle',
    catAr: 'ألغاز',
    desc: "Race a rival online using the same bottles in three stages, or sort colors offline to collect 20 perfumes and discover endless new blends. Hidden layers, locked bottles and daily challenges keep puzzles fresh.",
    descAr: "سابق خصمك أونلاين بالقوارير نفسها عبر ثلاث مراحل، أو رتّب الألوان بدون نت واجمع 20 عطرًا ثم اكتشف خلطات بلا نهاية. طبقات مخفية وقوارير مقفلة وتحديات يومية.",
    priceEn: 'Free',
    priceAr: 'مجاني',
    icon: "assets/studio-2027/liquidsort-20261224-icon.png",
    pkg: 'com.gr8.games.liquidsortpuzzle'
  }
];

const playFilters = [
  { id: 'all', en: 'Browse all', ar: 'الكل' },
  { id: 'game', en: 'Games', ar: 'ألعاب' },
  { id: 'app', en: 'Apps & Utilities', ar: 'تطبيقات وأدوات' }
];

let activePlayFilter = 'all';

let activeFilter = 'all';

function addTracking(raw, campaign) {
  const u = new URL(raw);
  u.searchParams.set('utm_source', 'simple-free-apps.github.io');
  u.searchParams.set('utm_medium', 'catalog');
  u.searchParams.set('utm_campaign', campaign);
  return u.href;
}

function isArabic() {
  return document.documentElement.lang === 'ar';
}

function renderFilters() {
  const bar = document.querySelector('#catalog-filters');
  if (!bar) return;
  const ar = isArabic();
  bar.replaceChildren(...catalogFilters.map((f) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-pill';
    btn.setAttribute('aria-pressed', activeFilter === f.id ? 'true' : 'false');
    btn.textContent = ar ? f.ar : f.en;
    btn.addEventListener('click', () => {
      activeFilter = f.id;
      renderFilters();
      renderProducts();
    });
    return btn;
  }));
}

function renderProducts() {
  const root = document.querySelector('#products');
  if (!root) return;
  const ar = isArabic();
  const visible = products.filter((p) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'play') return Boolean(p.play);
    return p.stackKey === activeFilter;
  });

  root.replaceChildren(...visible.map((p, i) => {
    const card = document.createElement('article');
    card.className = 'product-card';

    const img = document.createElement('img');
    img.className = 'product-image';
    img.src = p.img;
    img.alt = p.name + ' source project preview';
    img.loading = 'lazy';

    const body = document.createElement('div');
    body.className = 'product-body';

    const title = document.createElement('h3');
    title.dataset.en = p.name;
    title.dataset.ar = p.ar;
    title.textContent = ar ? p.ar : p.name;

    const meta = document.createElement('div');
    meta.className = 'product-meta';
    for (const [en, arText, cls] of [[p.level, p.levelAr, 'level'], [p.tech, p.tech, 'tech']]) {
      const tag = document.createElement('span');
      tag.className = cls;
      tag.dataset.en = en;
      tag.dataset.ar = arText;
      tag.textContent = ar ? arText : en;
      meta.append(tag);
    }

    const desc = document.createElement('p');
    desc.dataset.en = p.desc;
    desc.dataset.ar = p.descAr;
    desc.textContent = ar ? p.descAr : p.desc;

    const links = document.createElement('div');
    links.className = 'product-links';
    if (p.video) {
      const v = document.createElement('a');
      v.href = ar && p.videoAr ? p.videoAr : p.video;
      v.target = '_blank';
      v.rel = 'noopener';
      v.dataset.en = 'Demo Video ↗';
      v.dataset.ar = 'فيديو العرض ↗';
      v.textContent = ar ? v.dataset.ar : v.dataset.en;
      links.append(v);
    }

    if (p.play) {
      const g = document.createElement('a');
      g.className = 'play-badge-link play-badge-compact';
      g.href = addTracking(p.play, `play-${i + 1}`);
      g.rel = 'noopener';
      g.setAttribute('aria-label', ar ? `احصل على ${p.ar} من Google Play` : `Get ${p.name} on Google Play`);
      const badge = document.createElement('img');
      badge.className = 'play-badge-img';
      badge.width = 646;
      badge.height = 250;
      badge.dataset.srcEn = 'assets/badges/google-play-en.png';
      badge.dataset.srcAr = 'assets/badges/google-play-ar.png';
      badge.dataset.altEn = `Get ${p.name} on Google Play`;
      badge.dataset.altAr = `احصل على ${p.ar} من Google Play`;
      badge.src = ar ? badge.dataset.srcAr : badge.dataset.srcEn;
      badge.alt = ar ? badge.dataset.altAr : badge.dataset.altEn;
      g.append(badge);
      links.append(g);
    }

    body.append(title, meta, desc, links);
    card.append(img, body);
    return card;
  }));
}

function buildPlayCard(app, ar, prefix, campaign) {
  const card = document.createElement('article');
  card.className = 'play-card';

  const head = document.createElement('div');
  head.className = 'play-card-head';

  const icon = document.createElement('img');
  icon.className = 'play-icon';
  icon.src = prefix + app.icon;
  icon.alt = app.name;
  icon.width = 52;
  icon.height = 52;
  icon.loading = 'lazy';

  const titleWrap = document.createElement('div');
  const h3 = document.createElement('h3');
  h3.dataset.en = app.name;
  h3.dataset.ar = app.ar;
  h3.textContent = ar ? app.ar : app.name;

  const cat = document.createElement('span');
  cat.className = 'play-cat';
  cat.dataset.en = app.catEn;
  cat.dataset.ar = app.catAr;
  cat.textContent = ar ? app.catAr : app.catEn;

  titleWrap.append(h3, cat);
  head.append(icon, titleWrap);

  const desc = document.createElement('p');
  desc.dataset.en = app.desc;
  desc.dataset.ar = app.descAr;
  desc.textContent = ar ? app.descAr : app.desc;

  const foot = document.createElement('div');
  foot.className = 'play-card-foot';

  const btn = document.createElement('a');
  btn.className = 'play-open-btn';
  btn.href = addTracking(`https://play.google.com/store/apps/details?id=${app.pkg}`, campaign);
  btn.target = '_blank';
  btn.rel = 'noopener';
  btn.dataset.en = 'Google Play ↗';
  btn.dataset.ar = 'Google Play ↗';
  btn.textContent = 'Google Play ↗';

  const price = document.createElement('span');
  price.className = 'play-price-tag';
  price.dataset.en = app.priceEn;
  price.dataset.ar = app.priceAr;
  price.textContent = ar ? app.priceAr : app.priceEn;

  foot.append(btn, price);
  card.append(head, desc, foot);
  return card;
}

function renderPlayFilters() {
  const bar = document.querySelector('#play-filters');
  if (!bar) return;
  const ar = isArabic();
  bar.replaceChildren(...playFilters.map((f) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-pill';
    btn.setAttribute('aria-pressed', activePlayFilter === f.id ? 'true' : 'false');
    btn.textContent = ar ? f.ar : f.en;
    btn.addEventListener('click', () => {
      activePlayFilter = f.id;
      renderPlayFilters();
      renderPlayDirectory();
    });
    return btn;
  }));
}

function renderPlayDirectory() {
  const root = document.querySelector('#play-directory');
  if (!root) return;
  const ar = isArabic();
  const prefix = root.dataset.assetPrefix || '';
  const visible = playStoreApps.filter((a) => activePlayFilter === 'all' || a.group === activePlayFilter);
  root.replaceChildren(...visible.map((a) => buildPlayCard(a, ar, prefix, `play-dir-${a.slug}`)));
}

function renderMoreGames() {
  const root = document.querySelector('#more-games-grid');
  if (!root) return;
  const ar = isArabic();
  const prefix = root.dataset.assetPrefix || '';
  const visible = playStoreApps.filter((a) => a.group === 'game' && !a.featuredOnGamesPage);
  root.replaceChildren(...visible.map((a) => buildPlayCard(a, ar, prefix, `play-games-${a.slug}`)));
}

function updateSavings() {
  const spendEl = document.querySelector('#spend');
  const priceEl = document.querySelector('#price');
  const out = document.querySelector('#saving');
  if (!spendEl || !priceEl || !out) return;
  const spend = Math.max(0, Number(spendEl.value) || 0);
  const price = Math.max(0, Number(priceEl.value) || 0);
  const months = spend > 0 ? Math.ceil(price / spend) : null;
  if (isArabic()) {
    out.textContent = months === null
      ? 'أدخل إنفاقاً شهرياً أكبر من صفر لحساب المدة.'
      : `مقارنة توضيحية: نحو ${months} شهرًا بهذا الإنفاق.`;
  } else {
    out.textContent = months === null
      ? 'Enter monthly spend above zero to estimate.'
      : `Illustrative comparison: about ${months} month${months === 1 ? '' : 's'} at this spend.`;
  }
}

function initLightbox() {
  const dialog = document.querySelector('#lightbox');
  const imgEl = document.querySelector('#lightbox-img');
  const capEl = document.querySelector('#lightbox-caption');
  const prevBtn = document.querySelector('#lightbox-prev');
  const nextBtn = document.querySelector('#lightbox-next');
  const closeBtn = document.querySelector('#lightbox-close');
  if (!dialog || !imgEl || !capEl) return;

  const galleryImgs = Array.from(document.querySelectorAll('.screens img, .feature-art, .starter-thumb, .card-portraits > img, .card-cover'));
  if (!galleryImgs.length) return;
  let currentIndex = 0;

  function showAt(idx) {
    currentIndex = (idx + galleryImgs.length) % galleryImgs.length;
    const target = galleryImgs[currentIndex];
    imgEl.src = target.currentSrc || target.src;
    imgEl.alt = target.alt || '';
    capEl.textContent = target.alt || '';
  }

  galleryImgs.forEach((img, idx) => {
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.addEventListener('click', () => {
      showAt(idx);
      if (typeof dialog.showModal === 'function') dialog.showModal();
    });
    img.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        showAt(idx);
        if (typeof dialog.showModal === 'function') dialog.showModal();
      }
    });
  });

  prevBtn?.addEventListener('click', () => showAt(currentIndex - 1));
  nextBtn?.addEventListener('click', () => showAt(currentIndex + 1));
  closeBtn?.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog) dialog.close();
  });
  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') showAt(currentIndex - 1);
    else if (e.key === 'ArrowRight') showAt(currentIndex + 1);
  });
}

function setLanguage(lang) {
  const ar = lang === 'ar';
  document.documentElement.lang = ar ? 'ar' : 'en';
  document.documentElement.dir = ar ? 'rtl' : 'ltr';
  document.body.dir = ar ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-en]').forEach((el) => {
    el.textContent = ar ? el.dataset.ar : el.dataset.en;
  });

  document.querySelectorAll('a[data-href-en]').forEach((link) => {
    link.href = ar ? link.dataset.hrefAr : link.dataset.hrefEn;
  });

  document.querySelectorAll('img[data-src-en]').forEach((img) => {
    img.src = ar ? img.dataset.srcAr : img.dataset.srcEn;
    if (img.dataset.altEn) {
      img.alt = ar ? img.dataset.altAr : img.dataset.altEn;
    }
  });

  const titleMeta = document.querySelector(ar ? 'meta[name="title-ar"]' : 'meta[name="title-en"]');
  if (titleMeta && titleMeta.content) document.title = titleMeta.content;

  const btn = document.querySelector('#language');
  if (btn) btn.textContent = ar ? 'English' : 'العربية';

  try {
    localStorage.setItem('gr8_lang', ar ? 'ar' : 'en');
  } catch (_) {}

  renderFilters();
  renderProducts();
  renderPlayFilters();
  renderPlayDirectory();
  renderMoreGames();
  updateSavings();
}

const urlLang = new URLSearchParams(location.search).get('lang');
let initialLang = 'en';
if (urlLang === 'ar' || urlLang === 'en') {
  initialLang = urlLang;
} else {
  try {
    const saved = localStorage.getItem('gr8_lang');
    if (saved === 'ar' || saved === 'en') initialLang = saved;
  } catch (_) {}
}

document.querySelector('#language')?.addEventListener('click', () => {
  setLanguage(isArabic() ? 'en' : 'ar');
});
document.querySelectorAll('.calculator input').forEach((el) => {
  el.addEventListener('input', updateSavings);
});
const year = document.querySelector('#year');
if (year) year.textContent = String(new Date().getFullYear());

setLanguage(initialLang);
initLightbox();
