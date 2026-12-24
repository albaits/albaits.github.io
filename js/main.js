/* ==========================================================================
   albaits — Portfolio scripts (Vanilla JS, no dependencies)
   Shared by index.html, about.html, awards.html and resume.html.
   Every feature checks that its elements exist before running.
   ========================================================================== */
'use strict';

/* --------------------------------------------------------------------------
   0. SITE CONFIG — edit these values in ONE place
   -------------------------------------------------------------------------- */
const SITE = {
  linkedin: 'https://www.linkedin.com/in/irsyad-albaits-910986408',
  linkedinLabel: 'linkedin.com/in/irsyad-albaits-910986408',
  github: 'https://github.com/albaits',
  instagram: 'https://instagram.com/irsydsme',
  email: 'irsyadalbaits13@gmail.com',
  phone: '+6285163162743'
};

/* Typewriter phrases (hero) */
const TYPING_PHRASES = [
  'Materials & Metallurgical Engineering',
  '3D CAD & Mechanical Drafting',
  'Python & Data Visualization',
  'Sustainable Materials Research',
  'Business Case & Strategy'
];

/* --------------------------------------------------------------------------
   1. CONTENT DATA — works (project modal) and certificates (certificate modal)
   Optional: add your own role to `role` (left empty = the row is hidden).
   -------------------------------------------------------------------------- */
const WORKS = {
  biochar: {
    image: './assets/images/work-biochar.svg',
    category: 'Science & Materials',
    badge: 'Gold Medal · I2ASPO 2024',
    title: 'Sapu-sapu Fish Bone Biochar for Contaminated Well Water',
    subtitle: '“Application of Fish Bone Biochar for Reducing Fe and TDS Levels in Contaminated Well Water: An Eco-Friendly Approach to Protect Human Health and to Reduce Fish Bone Waste”',
    overview: 'A five-student research team from SMA Darul Ulum 2 Unggulan BPPT Jombang turned the bones of the invasive sapu-sapu fish (Pterygoplichthys sp.) into a low-cost charcoal adsorbent for filtering iron-contaminated water, tackling heavy-metal pollution and the fish’s overpopulation at the same time.',
    facts: [
      ['Result', 'Gold Medal · Waste Treatment category'],
      ['Competition', 'Indonesia International Applied Science Project Olympiad (I2ASPO) 2024 · online, Surabaya'],
      ['Date', '18–21 December 2024'],
      ['Team', '5 students · Irsyad is co-author (4th of 5)']
    ],
    sections: [
      ['Method', [
        'Fish bones were cleaned with hot water, air-dried, then oven-dried for 2 hours at 110 °C.',
        'The dried bones were ground into a fine powder and carbonized for 2 hours at 300–400 °C, keeping hydroxyapatite, carbon and minerals.',
        'Synthetic polluted water: 0.1 M Fe³⁺ from Fe₂(SO₄)₃, with added salts for TDS, tested at pH 4, 6 and 8.',
        'Custom 6 × 18 cm filter jar (stone, sand, tissue, fish-bone charcoal): 200 mL passed by gravity, comparing 0 g and 30 g of charcoal.'
      ]],
      ['Findings', [
        '30 g of charcoal consistently removed more Fe³⁺ than 0 g, giving a visibly lighter yellow hue.',
        'Turbidity dropped noticeably, and odor improved from “very unpleasant” to “neutral / slightly unpleasant”.',
        'A thicker charcoal layer (5 cm vs 0–3 cm) filtered Fe³⁺ more effectively.',
        'Proposed mechanism: hydroxyapatite Ca₁₀(PO₄)₆(OH)₂ binds metal ions and helps neutralize pH, while the activated carbon traps odor, color and particles.'
      ]]
    ],
    note: 'Because FTIR/XRD were not available, Fe³⁺, turbidity and odor were judged visually (pH with a pH meter). The paper therefore presents these as preliminary findings.',
    role: '',
    tags: ['Biochar', 'Hydroxyapatite', 'Adsorption', 'Water treatment'],
    cert: 'i2aspo'
  },
  wysii: {
    image: './assets/images/work-wysii.svg',
    category: 'Science & Materials',
    badge: 'Gold Medal · WYSII 2024',
    title: 'Natural-Adsorbent Air Filter for Vehicle Exhaust',
    subtitle: '“Air Contamination Filter Device using Natural Adsorbent Trembesi Leaf and Egg Shell to Reduce Carbon Monoxide (CO) and Carbon Dioxide (CO2) Caused by Vehicle Exhaust”',
    overview: 'A filter device that uses natural adsorbents, rain-tree (trembesi, Samanea saman) leaves and chicken eggshell rich in calcium carbonate, to capture carbon monoxide and carbon dioxide from motor-vehicle exhaust.',
    facts: [
      ['Result', 'Gold Medalist'],
      ['Competition', 'World Youth STEM Invention Innovation (WYSII) 2024'],
      ['Certificate date', '6 July 2024'],
      ['Team', 'Team research project']
    ],
    sections: [
      ['Approach', [
        'Rain-tree leaves (including as activated charcoal) and eggshell were prepared as adsorbents inside the filter.',
        'Pollutant concentration was measured with a gas analyzer.'
      ]],
      ['Findings (team abstract)', [
        'Best adsorbent: activated charcoal from rain-tree leaves, with 100% CO adsorption.',
        'CO₂ fell from 5,000 ppm to 1,232 ppm, a reduction of about 75%.'
      ]]
    ],
    note: '',
    role: '',
    tags: ['Adsorbent', 'Activated charcoal', 'CaCO₃', 'Air quality'],
    cert: 'wysii'
  },
  logistics: {
    image: './assets/images/work-logistics.svg',
    category: 'Business Case',
    badge: 'Top 10 Finalist · Petroleague 2026',
    title: 'PT United Tractors Hybrid Maritime–Air Spare Parts Logistics',
    subtitle: 'SPE SC ITS Petroleum 2026 (Petroleague) · National Business Case Competition',
    overview: 'A business case on how PT United Tractors Tbk distributes spare parts across Indonesia. Team KDM vs ZEUS, three Materials & Metallurgical Engineering students from ITS, proposed a hybrid maritime–air logistics strategy for 2027–2031, benchmarked against a 2026 baseline, and reached the national Top 10.',
    facts: [
      ['Result', 'Top 10 Finalist'],
      ['Team', 'KDM vs ZEUS · 3 DTMM ITS students'],
      ['Case', 'PT United Tractors Tbk · spare-parts distribution'],
      ['Horizon', '2027–2031 vs 2026 baseline']
    ],
    sections: [],
    note: '',
    role: '',
    tags: ['Supply chain', 'Logistics', 'Strategy', 'Business case'],
    cert: 'petroleague'
  }
};

const CERTS = {
  i2aspo: {
    image: './assets/images/cert-i2aspo.jpg',
    original: './assets/docs/certificates/I2ASPO-2024-Gold-Medal.pdf',
    title: 'I2ASPO 2024 · Gold Medal',
    org: 'Indonesia International Applied Science Project Olympiad',
    facts: [
      ['Award', 'Gold Medal'],
      ['Category', 'Waste Treatment'],
      ['Date', '18–21 December 2024 · online, Surabaya'],
      ['Organizer', 'Indonesian Young Scientist Association (IYSA)']
    ],
    text: 'Awarded for the research “Application of Fish Bone Biochar for Reducing Fe and TDS Levels in Contaminated Well Water: An Eco-Friendly Approach to Protect Human Health and to Reduce Fish Bone Waste”, representing SMA Darul Ulum 2 Unggulan BPPT.'
  },
  wysii: {
    image: './assets/images/cert-wysii.jpg',
    original: './assets/docs/certificates/WYSII-2024-Gold-Medal.pdf',
    title: 'WYSII 2024 · Gold Medal',
    org: 'World Youth STEM Invention Innovation',
    facts: [
      ['Award', 'Gold Medalist'],
      ['Date', '6 July 2024'],
      ['Field', 'Environmental invention · air quality']
    ],
    text: 'Awarded for the invention “Air Contamination Filter Device using Natural Adsorbent Trembesi Leaf and Egg Shell to Reduce Carbon Monoxide (CO) and Carbon Dioxide (CO2) Caused by Vehicle Exhaust”.'
  },
  petroleague: {
    image: './assets/images/cert-placeholder.svg',
    original: '',
    title: 'SPE SC ITS Petroleum 2026 · Top 10 Finalist',
    org: 'National Business Case Competition (Petroleague) · Team KDM vs ZEUS',
    facts: [
      ['Result', 'Top 10 Finalist'],
      ['Team', 'KDM vs ZEUS · 3 DTMM ITS students'],
      ['Case', 'PT United Tractors Tbk spare-parts logistics']
    ],
    text: 'Hybrid maritime–air spare-parts logistics strategy for PT United Tractors Tbk (2027–2031 vs a 2026 baseline).',
    pending: true
  },
  medspin: {
    image: './assets/images/cert-medspin.jpg',
    original: './assets/docs/certificates/MEDSPIN-2024-Quarter-Finalist.pdf',
    title: 'MEDSPIN 2024 · Quarter-Finalist',
    org: 'Medical Science and Application Competition',
    facts: [
      ['Award', 'Quarter Finalist of Olympiad'],
      ['Level', 'High school students'],
      ['Period', '1 September – 24 November 2024'],
      ['Organizer', 'Student Executive Board, Faculty of Medicine, Universitas Airlangga']
    ],
    text: 'Reached the quarter-final of the MEDSPIN 2024 olympiad for high-school students, a national medical-science competition.'
  },
  parallel: {
    image: './assets/images/cert-parallel-class.jpg',
    original: './assets/images/cert-parallel-class.jpg',
    title: '2nd Best Parallel Class · 2024/2025',
    org: 'SMA Darul Ulum 2 Unggulan BPPT · End of Semester Summative',
    facts: [
      ['Award', 'The 2nd Best Parallel Class (XII-02)'],
      ['Assessment', 'End of Semester Summative, Academic Year 2024/2025'],
      ['Issued', '21 December 2024 · Jombang']
    ],
    text: 'Academic award for placing 2nd in the grade-wide (parallel) ranking of the end-of-semester summative assessment, academic year 2024/2025.',
    note: 'Personal details (place and date of birth) are hidden on this copy for privacy.'
  },
  'sso-secretary': {
    image: './assets/images/cert-sso-secretary.jpg',
    original: './assets/images/cert-sso-secretary.jpg',
    title: 'SSO XXIV 2023 · Second Secretary',
    org: 'The National Science and Social Olympiads (SSO) XXIV · SMA Darul Ulum 2 Unggulan BPPT',
    facts: [['Role', 'Second Secretary'], ['Date', '21 February 2023']],
    text: 'Committee certificate for serving as Second Secretary of SSO XXIV 2023 (junior-high level olympiad).'
  },
  'sso-web': {
    image: './assets/images/cert-sso-web.jpg',
    original: './assets/images/cert-sso-web.jpg',
    title: 'SSO XXV 2024 · Website Coordinator',
    org: 'The National Science and Social Olympiads (SSO) XXV · SMA Darul Ulum 2 Unggulan BPPT',
    facts: [['Role', 'Website Coordinator'], ['Date', '7 September 2024']],
    text: 'Committee certificate for coordinating the website team of SSO XXV 2024.'
  }
};

/* --------------------------------------------------------------------------
   2. ACTIVITY HEATMAP DATA — calendar year 2026, weeks start on Sunday.
   Each string = one week, 7 digits Sun→Sat, level 0 (none) … 4 (intense).
   [EDIT] Replace with your own study/coding log whenever you like.
   -------------------------------------------------------------------------- */
const HEATMAP = {
  start: '2025-12-28',
  weeks: [
    '0101332', '0122132', '0213031', '1132130', '0102231', '2222210', '1121222', '0121300',
    '0102111', '1123212', '0221200', '0000021', '0001010', '0212110', '0122222', '0313311',
    '0211131', '1211011', '0023222', '0322110', '1311220', '0102110', '1210211', '1312032',
    '2331111', '1113220', '1203211', '0110210', '0022310', '0201122', '2123220', '0332231',
    '2333231', '1234220', '2344323', '0233411', '0222021', '2230223', '3234111', '1300331',
    '1322423', '0433332', '3442420', '0323211', '2123200', '2332231', '1423341', '0232203',
    '3214333', '2423231', '0133210', '1200432'
  ],
  tasks: {
    gap: ['Academic tutoring session', 'Math & physics practice', 'Chemistry review', 'HTML/CSS/JS practice', 'Reading on materials science', 'English reading & writing'],
    campus: ['Python practice', 'AutoCAD 2D drafting', 'Autodesk Fusion 3D modeling', 'Calculus problem set', 'Physics problem set', 'Materials science reading', 'Git & GitHub practice', 'Portfolio web development'],
    teaching: ['ITS Mengajar lesson prep', 'Designing puzzle-based learning media'],
    business: ['Business case research', 'Logistics scenario modeling']
  }
};

/* --------------------------------------------------------------------------
   3. Small helpers
   -------------------------------------------------------------------------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const prefersReducedMotion = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function escapeHTML(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
/* Escape, then turn [EDIT] markers into visible tags */
function rich(str) {
  return escapeHTML(str).replace(/\[EDIT\]/g, '<span class="edit-tag">EDIT</span>');
}

const ICONS = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 7v6M12 17h.01"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>',
  cert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M7 9h10M7 12.5h6"/><circle cx="17" cy="17" r="3"/><path d="M15.5 19.5 15 22l2-1 2 1-.5-2.5"/></svg>'
};

/* --------------------------------------------------------------------------
   4. Toast notifications
   -------------------------------------------------------------------------- */
function showToast(message, type = 'success', timeout = 3600) {
  let stack = $('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('role', 'status');
    stack.setAttribute('aria-live', 'polite');
    document.body.appendChild(stack);
  }
  const toast = document.createElement('div');
  toast.className = 'toast' + (type === 'error' ? ' toast--error' : '');
  toast.innerHTML = `<span class="toast__icon">${type === 'error' ? ICONS.alert : ICONS.check}</span><span>${escapeHTML(message)}</span>`;
  stack.appendChild(toast);
  window.setTimeout(() => {
    toast.classList.add('is-leaving');
    toast.addEventListener('animationend', () => toast.remove(), { once: true });
    window.setTimeout(() => toast.remove(), 600); // fallback if animations are disabled
  }, timeout);
}

/* --------------------------------------------------------------------------
   5. Modal (project detail, certificate viewer, gallery lightbox)
   -------------------------------------------------------------------------- */
const Modal = (() => {
  let root = null;
  let lastFocus = null;
  let keyHandler = null;
  let closing = false;

  function build() {
    root = document.createElement('div');
    root.className = 'modal';
    root.hidden = true;
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    root.innerHTML = '<div class="modal__backdrop" data-modal-close></div>' +
      '<div class="modal__dialog" tabindex="-1">' +
      '<button type="button" class="modal__close" data-modal-close aria-label="Close dialog">&times;</button>' +
      '<div class="modal__content"></div></div>';
    document.body.appendChild(root);
    root.addEventListener('click', (e) => {
      if (e.target.closest('[data-modal-close]')) close();
    });
    document.addEventListener('keydown', onKeydown);
  }

  function focusables() {
    return $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', root)
      .filter((el) => el.offsetParent !== null);
  }

  function onKeydown(e) {
    if (!root || root.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (keyHandler && keyHandler(e) === true) return;
    if (e.key === 'Tab') {
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  }

  function open(html, opts = {}) {
    if (!root) build();
    closing = false;
    root.classList.remove('is-closing', 'lightbox', 'modal--wide');
    if (opts.className) opts.className.split(' ').forEach((c) => c && root.classList.add(c));
    const content = $('.modal__content', root);
    content.innerHTML = html;
    const heading = $('h2, h3', content);
    if (heading) {
      heading.id = heading.id || 'modal-heading';
      root.setAttribute('aria-labelledby', heading.id);
    }
    keyHandler = opts.onKey || null;
    if (root.hidden) {
      lastFocus = document.activeElement;
      const sbw = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      if (sbw > 0) document.body.style.paddingRight = sbw + 'px';
    }
    root.hidden = false;
    const dialog = $('.modal__dialog', root);
    dialog.scrollTop = 0;
    const closeBtn = $('.modal__close', root);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
    if (typeof opts.onOpen === 'function') opts.onOpen(content);
  }

  function close() {
    if (!root || root.hidden || closing) return;
    closing = true;
    root.classList.add('is-closing');
    const finish = () => {
      if (!closing) return;
      closing = false;
      root.hidden = true;
      root.classList.remove('is-closing');
      $('.modal__content', root).innerHTML = '';
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      keyHandler = null;
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
    };
    window.setTimeout(finish, prefersReducedMotion() ? 0 : 220);
  }

  return { open, close, get root() { return root; } };
})();

/* Render helpers for modal bodies */
function factsHTML(facts) {
  if (!facts || !facts.length) return '';
  return '<dl class="facts">' + facts.map(([k, v]) =>
    `<div class="fact"><dt>${escapeHTML(k)}</dt><dd>${rich(v)}</dd></div>`).join('') + '</dl>';
}

function openWork(id) {
  const w = WORKS[id];
  if (!w) return;
  const sections = (w.sections || []).map(([title, items]) =>
    `<h4 class="modal__h">${escapeHTML(title)}</h4><ul class="modal__list">${items.map((i) => `<li>${rich(i)}</li>`).join('')}</ul>`).join('');
  const certBtn = w.cert && CERTS[w.cert]
    ? `<button type="button" class="btn btn--outline btn--sm" data-open-cert="${escapeHTML(w.cert)}">${ICONS.cert} View certificate</button>` : '';
  const html = `
    <div class="modal__media"><img src="${escapeHTML(w.image)}" alt="${escapeHTML(w.title)} — visual reference" width="1600" height="1000"></div>
    <div class="modal__body">
      <span class="tag">${escapeHTML(w.category)} · ${escapeHTML(w.badge)}</span>
      <h2>${escapeHTML(w.title)}</h2>
      <p class="modal__subtitle">${escapeHTML(w.subtitle)}</p>
      <p>${rich(w.overview)}</p>
      ${factsHTML(w.role && w.role.indexOf('[EDIT]') === -1 ? w.facts.concat([['My role', w.role]]) : w.facts)}
      ${sections}
      ${w.note ? `<p class="modal__note">${rich(w.note)}</p>` : ''}
      <div class="modal__actions">${certBtn}<div class="tags">${w.tags.map((t) => `<span>${escapeHTML(t)}</span>`).join('')}</div></div>
    </div>`;
  Modal.open(html, { className: 'modal--wide' });
}

function openCert(id) {
  const c = CERTS[id];
  if (!c) return;
  const originalBtn = c.original
    ? `<a class="btn btn--primary btn--sm" href="${escapeHTML(c.original)}" target="_blank" rel="noopener noreferrer">${ICONS.ext} Open original</a>` : '';
  const pending = c.pending
    ? '<p class="modal__note">Certificate scan coming soon.</p>' : '';
  const html = `
    <div class="modal__media"><img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.title)} — certificate"></div>
    <div class="modal__body">
      <span class="tag">Certificate</span>
      <h2>${escapeHTML(c.title)}</h2>
      <p class="modal__subtitle">${escapeHTML(c.org)}</p>
      <p>${rich(c.text)}</p>
      ${factsHTML(c.facts)}
      ${pending}
      ${c.note ? `<p class="modal__note">${escapeHTML(c.note)}</p>` : ''}
      <div class="modal__actions">${originalBtn}</div>
    </div>`;
  Modal.open(html, { className: 'modal--wide' });
}

/* --------------------------------------------------------------------------
   6. Feature initialisers
   -------------------------------------------------------------------------- */
function initSocialLinks() {
  $$('a[data-social]').forEach((a) => {
    const key = a.getAttribute('data-social');
    if (key === 'email') a.href = 'mailto:' + SITE.email;
    else if (key === 'phone') a.href = 'https://wa.me/' + SITE.phone.replace(/\D/g, '');
    else if (SITE[key]) a.href = SITE[key];
  });
  $$('[data-social-text="linkedin"]').forEach((el) => { el.textContent = SITE.linkedinLabel; });
}

function initNavbar() {
  const header = $('.site-header');
  if (!header) return;
  const toggle = $('.nav-toggle', header);
  const drawer = $('.nav-drawer', header);
  const scrim = $('.nav-scrim', header);

  const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  if (!toggle || !drawer) return;
  const setOpen = (open) => {
    header.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.setAttribute('aria-hidden', String(!open));
    if (open) { const first = $('a', drawer); if (first) first.focus({ preventScroll: true }); }
  };
  toggle.addEventListener('click', () => setOpen(!header.classList.contains('nav-open')));
  if (scrim) scrim.addEventListener('click', () => setOpen(false));
  $$('a', drawer).forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('nav-open')) { setOpen(false); toggle.focus(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 920) setOpen(false); });
}

/* --------------------------------------------------------------------------
   Theme (dark / light). The choice is remembered in this browser.
   -------------------------------------------------------------------------- */
const THEME_KEY = 'albaits-theme';
function currentTheme() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}
function applyTheme(theme, save) {
  const root = document.documentElement;
  root.setAttribute('data-theme', theme);
  if (save) { try { window.localStorage.setItem(THEME_KEY, theme); } catch (e) { /* storage blocked */ } }
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#D4D8DE' : '#07090E');
  const label = theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
  $$('[data-theme-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(theme === 'light'));
    btn.setAttribute('aria-label', label);
    btn.setAttribute('title', label);
  });
  try { document.dispatchEvent(new CustomEvent('albaits:themechange', { detail: { theme } })); } catch (e) { /* old browser */ }
}
function initTheme() {
  applyTheme(currentTheme(), false);
  const root = document.documentElement;
  let timer = 0;
  $$('[data-theme-toggle]').forEach((btn) => btn.addEventListener('click', () => {
    if (!prefersReducedMotion()) {
      root.classList.add('theme-anim');
      window.clearTimeout(timer);
      timer = window.setTimeout(() => root.classList.remove('theme-anim'), 500);
    }
    applyTheme(currentTheme() === 'light' ? 'dark' : 'light', true);
  }));
}

function initParticles() {
  const canvas = $('#particles');
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  let w = 0, h = 0, dpr = 1, particles = [], raf = 0, running = true;
  const reduced = prefersReducedMotion();
  let dot = '226, 232, 240', link = '203, 213, 225';
  function readInk() {
    const cs = window.getComputedStyle(document.documentElement);
    dot = (cs.getPropertyValue('--particle-rgb') || '').trim() || '226, 232, 240';
    link = (cs.getPropertyValue('--particle-link-rgb') || '').trim() || '203, 213, 225';
  }
  readInk();
  document.addEventListener('albaits:themechange', () => { readInk(); if (reduced) draw(); });

  function seed() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(110, Math.round((w * h) / 16000));
    particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: i % 7 === 0 ? 1.3 + Math.random() * 1.1 : 0.4 + Math.random() * 0.9,
      vx: (Math.random() - 0.5) * 0.12,
      vy: -0.04 - Math.random() * 0.14,
      a: 0.15 + Math.random() * 0.55,
      tw: Math.random() * Math.PI * 2,
      node: i % 7 === 0
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const nodes = [];
    for (const p of particles) {
      if (!reduced) {
        p.x += p.vx; p.y += p.vy; p.tw += 0.02;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
      }
      const alpha = p.a * (0.65 + 0.35 * Math.sin(p.tw));
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dot}, ${alpha.toFixed(3)})`;
      ctx.fill();
      if (p.node) nodes.push(p);
    }
    // faint lattice links between nearby star nodes
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x, dy = nodes[i].y - nodes[j].y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 170 * 170) {
          ctx.strokeStyle = `rgba(${link}, ${(0.09 * (1 - Math.sqrt(d2) / 170)).toFixed(3)})`;
          ctx.lineWidth = 0.6;
          ctx.beginPath(); ctx.moveTo(nodes[i].x, nodes[i].y); ctx.lineTo(nodes[j].x, nodes[j].y); ctx.stroke();
        }
      }
    }
    if (!reduced && running) raf = window.requestAnimationFrame(draw);
  }

  seed(); draw();
  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => { seed(); if (reduced) draw(); }, 150);
  });
  document.addEventListener('visibilitychange', () => {
    if (reduced) return;
    running = !document.hidden;
    window.cancelAnimationFrame(raf);
    if (running) raf = window.requestAnimationFrame(draw);
  });
}

function initSpotlight() {
  if (!window.matchMedia || !window.matchMedia('(hover: hover)').matches) return;
  let frame = 0, lastEvent = null;
  document.addEventListener('pointermove', (e) => {
    lastEvent = e;
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      const target = lastEvent && lastEvent.target;
      const card = target && target.closest ? target.closest('.metallic-card') : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mouse-x', (lastEvent.clientX - rect.left) + 'px');
      card.style.setProperty('--mouse-y', (lastEvent.clientY - rect.top) + 'px');
    });
  }, { passive: true });
}

function initReveal() {
  const items = $$('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-visible')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  items.forEach((el) => io.observe(el));
}

function initTyping() {
  const el = $('[data-typing]');
  if (!el || !TYPING_PHRASES.length) return;
  if (prefersReducedMotion()) { el.textContent = TYPING_PHRASES[0]; return; }
  let phrase = 0, chars = 0, deleting = false;
  const tick = () => {
    const text = TYPING_PHRASES[phrase];
    chars += deleting ? -1 : 1;
    el.textContent = text.slice(0, chars);
    let delay = deleting ? 32 : 62 + Math.random() * 40;
    if (!deleting && chars === text.length) { delay = 1700; deleting = true; }
    else if (deleting && chars === 0) { deleting = false; phrase = (phrase + 1) % TYPING_PHRASES.length; delay = 380; }
    window.setTimeout(tick, delay);
  };
  window.setTimeout(tick, 600);
}

function initCounters() {
  const counters = $$('[data-count]');
  if (!counters.length) return;
  const run = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10) || 0;
    const suffix = el.getAttribute('data-suffix') || '';
    if (prefersReducedMotion()) { el.textContent = target + suffix; return; }
    const from = target > 1000 ? target - 60 : 0; // years count up from a nearby value
    const duration = 1600;
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = Math.round(from + (target - from) * eased) + (t === 1 ? suffix : '');
      if (t < 1) window.requestAnimationFrame(step);
    };
    window.requestAnimationFrame(step);
  };
  if (!('IntersectionObserver' in window)) { counters.forEach(run); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); } });
  }, { threshold: 0.5 });
  counters.forEach((el) => io.observe(el));
}

function initFilters() {
  $$('[data-filter-group]').forEach((group) => {
    const name = group.getAttribute('data-filter-group');
    const target = $(`[data-filter-target="${name}"]`);
    if (!target) return;
    const buttons = $$('[data-filter]', group);
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const value = btn.getAttribute('data-filter');
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        Array.from(target.children).forEach((item) => {
          const cats = (item.getAttribute('data-category') || '').split(/\s+/);
          const show = value === 'all' || cats.includes(value);
          item.classList.toggle('is-filtered-out', !show);
          if (show) {
            item.classList.remove('filter-anim');
            void item.offsetWidth; // restart animation
            item.classList.add('filter-anim');
          }
        });
      });
    });
  });
}

function initWorkModals() {
  document.addEventListener('click', (e) => {
    const work = e.target.closest('[data-work]');
    if (work) { openWork(work.getAttribute('data-work')); return; }
    const cert = e.target.closest('[data-open-cert]');
    if (cert) openCert(cert.getAttribute('data-open-cert'));
  });
}

function initGallery() {
  $$('[data-gallery]').forEach((grid) => {
    let index = 0;
    const visibleItems = () => $$('.gallery-item', grid).filter((el) => !el.classList.contains('is-filtered-out'));

    const render = () => {
      const items = visibleItems();
      if (!items.length) return;
      index = (index + items.length) % items.length;
      const item = items[index];
      const img = $('img', item);
      const html = `
        <div class="lightbox__stage">
          <img src="${escapeHTML(img ? img.getAttribute('src') : '')}" alt="${escapeHTML(img ? img.getAttribute('alt') : '')}">
          <button type="button" class="lightbox__nav lightbox__nav--prev" data-lb="prev" aria-label="Previous photo">&#8592;</button>
          <button type="button" class="lightbox__nav lightbox__nav--next" data-lb="next" aria-label="Next photo">&#8594;</button>
        </div>
        <div class="lightbox__caption">
          <div><span class="tag">${escapeHTML(item.getAttribute('data-label') || '')}</span>
            <h3>${escapeHTML(item.getAttribute('data-title') || '')}</h3>
            <p>${escapeHTML(item.getAttribute('data-caption') || '')}</p></div>
          <span class="lightbox__count">${index + 1} / ${items.length}</span>
        </div>`;
      Modal.open(html, {
        className: 'lightbox',
        onKey: (e) => {
          if (e.key === 'ArrowRight') { index++; render(); return true; }
          if (e.key === 'ArrowLeft') { index--; render(); return true; }
          return false;
        },
        onOpen: (content) => {
          $$('[data-lb]', content).forEach((b) => b.addEventListener('click', () => {
            index += b.getAttribute('data-lb') === 'next' ? 1 : -1; render();
          }));
          // swipe left / right on touch screens
          const stage = $('.lightbox__stage', content);
          if (!stage) return;
          let x0 = null, y0 = null;
          stage.addEventListener('touchstart', (e) => {
            if (e.touches.length !== 1) return;
            x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
          }, { passive: true });
          stage.addEventListener('touchend', (e) => {
            if (x0 === null || !e.changedTouches.length) return;
            const dx = e.changedTouches[0].clientX - x0;
            const dy = e.changedTouches[0].clientY - y0;
            x0 = null;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { index += dx < 0 ? 1 : -1; render(); }
          }, { passive: true });
        }
      });
    };

    grid.addEventListener('click', (e) => {
      const item = e.target.closest('.gallery-item');
      if (!item || !grid.contains(item)) return;
      index = visibleItems().indexOf(item);
      if (index < 0) index = 0;
      render();
    });
  });
}

function initHeatmap() {
  const host = $('[data-heatmap]');
  if (!host || !HEATMAP.weeks.length) return;
  const grid = $('.heatmap__grid', host);
  const months = $('.heatmap__months', host);
  const summary = $('[data-heatmap-summary]');
  if (!grid || !months) return;

  const start = new Date(HEATMAP.start + 'T00:00:00');
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const cells = [];
  let activeDays = 0;
  let sessions = 0;
  let lastMonth = -1;

  // simple deterministic hash so tooltips stay stable between visits
  const hash = (n) => { let x = (n + 1) * 2654435761 % 4294967296; x ^= x >>> 13; return Math.abs(x); };
  const tasksFor = (date, level, i) => {
    if (!level) return [];
    const m = date.getMonth();
    let pool = m >= 7 ? HEATMAP.tasks.campus.slice() : HEATMAP.tasks.gap.slice();
    if (date >= new Date('2026-11-01T00:00:00')) pool = pool.concat(HEATMAP.tasks.teaching);
    if (m >= 7 && m <= 9) pool = pool.concat(HEATMAP.tasks.business);
    const picks = [];
    for (let k = 0; k < Math.min(level, 3); k++) {
      const t = pool[hash(i * 7 + k) % pool.length];
      if (!picks.includes(t)) picks.push(t);
    }
    return picks;
  };

  const frag = document.createDocumentFragment();
  HEATMAP.weeks.forEach((week, w) => {
    for (let d = 0; d < 7; d++) {
      const i = w * 7 + d;
      const date = new Date(start); date.setDate(start.getDate() + i);
      const level = parseInt(week.charAt(d), 10) || 0;
      const future = date > today;
      const cell = document.createElement('span');
      cell.className = 'hm-cell' + (future ? ' is-future' : '');
      if (!future) cell.setAttribute('data-level', String(level));
      cell.setAttribute('data-i', String(i));
      frag.appendChild(cell);
      const label = `${dayNames[date.getDay()]}, ${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
      cells.push({ el: cell, date, level: future ? 0 : level, future, label, tasks: future ? [] : tasksFor(date, level, i) });
      if (!future && level) { activeDays++; sessions += level; }
    }
    // month label above the week that contains the 1st of a month
    for (let d = 0; d < 7; d++) {
      const day = new Date(start); day.setDate(start.getDate() + w * 7 + d);
      if (day.getDate() === 1 && day.getFullYear() === 2026 && day.getMonth() !== lastMonth) {
        const span = document.createElement('span');
        span.textContent = monthNames[day.getMonth()];
        span.style.gridColumn = String(w + 1);
        months.appendChild(span);
        lastMonth = day.getMonth();
      }
    }
  });
  grid.appendChild(frag);
  if (summary) summary.textContent = `${activeDays} active days · ${sessions} logged sessions in 2026`;

  // tooltip
  const tip = document.createElement('div');
  tip.className = 'hm-tooltip';
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  let activeIndex = -1;

  const show = (i) => {
    const c = cells[i];
    if (!c) return;
    cells.forEach((x) => x.el.classList.remove('is-active'));
    c.el.classList.add('is-active');
    activeIndex = i;
    let body;
    if (c.future) body = '<span>Upcoming day</span>';
    else if (!c.level) body = '<span>No activity logged</span>';
    else body = `<span>${c.level} focus session${c.level > 1 ? 's' : ''}</span><ul>${c.tasks.map((t) => `<li>${escapeHTML(t)}</li>`).join('')}</ul>`;
    tip.innerHTML = `<strong>${escapeHTML(c.label)}</strong>${body}`;
    const r = c.el.getBoundingClientRect();
    tip.classList.add('is-visible');
    const tw = tip.offsetWidth, th = tip.offsetHeight;
    let left = r.left + r.width / 2 - tw / 2;
    left = Math.max(8, Math.min(window.innerWidth - tw - 8, left));
    let top = r.top - th - 10;
    if (top < 8) top = r.bottom + 10;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
    host.setAttribute('aria-label', `Activity heatmap. ${c.label}: ${c.future ? 'upcoming' : c.level ? c.level + ' sessions — ' + c.tasks.join(', ') : 'no activity'}`);
  };
  const hide = () => {
    tip.classList.remove('is-visible');
    cells.forEach((x) => x.el.classList.remove('is-active'));
  };

  grid.addEventListener('mouseover', (e) => {
    const cell = e.target.closest('.hm-cell');
    if (cell) show(parseInt(cell.getAttribute('data-i'), 10));
  });
  grid.addEventListener('mouseleave', hide);
  window.addEventListener('scroll', hide, { passive: true });

  // keyboard: arrows move between days
  host.addEventListener('focus', () => {
    if (activeIndex < 0) {
      const todayIdx = cells.findIndex((c) => c.date.getTime() === today.getTime());
      activeIndex = todayIdx >= 0 ? todayIdx : cells.length - 1;
    }
    show(activeIndex);
  });
  host.addEventListener('blur', hide);
  host.addEventListener('keydown', (e) => {
    const moves = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const next = activeIndex + moves[e.key];
    if (next >= 0 && next < cells.length) show(next);
  });
}

function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;
  const rules = {
    firstName: (v) => v.trim() ? '' : 'Please enter your first name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
    phone: (v) => !v.trim() || /^[+()\d\s-]{6,20}$/.test(v.trim()) ? '' : 'Use digits, spaces, + or - only.',
    subject: (v) => v.trim() ? '' : 'Please add a subject.',
    message: (v) => v.trim().length >= 10 ? '' : 'Your message should be at least 10 characters.'
  };
  const setError = (name, msg) => {
    const input = form.elements[name];
    if (!input) return;
    const field = input.closest('.field');
    const out = field ? $('.field-error', field) : null;
    if (field) field.classList.toggle('has-error', !!msg);
    if (out) out.textContent = msg;
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  };
  Object.keys(rules).forEach((name) => {
    const input = form.elements[name];
    if (input) input.addEventListener('blur', () => setError(name, rules[name](input.value)));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let firstInvalid = null;
    Object.keys(rules).forEach((name) => {
      const input = form.elements[name];
      if (!input) return;
      const msg = rules[name](input.value);
      setError(name, msg);
      if (msg && !firstInvalid) firstInvalid = input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      showToast('Please check the highlighted fields.', 'error');
      return;
    }
    const val = (n) => (form.elements[n] ? form.elements[n].value.trim() : '');
    const name = [val('firstName'), val('lastName')].filter(Boolean).join(' ');
    const subject = `[Portfolio] ${val('subject')}${val('topic') ? ' · ' + val('topic') : ''}`;
    const body = [
      val('message'),
      '',
      '—',
      `Name: ${name}`,
      `Email: ${val('email')}`,
      val('phone') ? `Phone: ${val('phone')}` : '',
      val('topic') ? `Topic: ${val('topic')}` : ''
    ].filter((line, i, arr) => line !== '' || (i > 0 && arr[i - 1] !== '')).join('\n');
    const href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    showToast(`Thanks, ${val('firstName')}! Your email app is opening with the message ready to send.`);
    window.setTimeout(() => form.reset(), 400);
  });
}

function initCopy() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    const text = btn.getAttribute('data-copy') === 'email' ? SITE.email : btn.getAttribute('data-copy');
    const done = () => showToast(`Copied ${text} to clipboard.`);
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        if (ok) done(); else showToast('Copy failed. Please copy the address manually.', 'error');
      } catch (err) { showToast('Copy failed. Please copy the address manually.', 'error'); }
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  });
}

function initBackToTop() {
  const btn = $('.to-top');
  if (!btn) return;
  const onScroll = () => btn.classList.toggle('is-visible', window.scrollY > 500);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }));
}

function initPhotoStack() {
  const stack = $('[data-photo-stack]');
  if (!stack) return;
  const cards = $$('.photo-card', stack);
  if (cards.length < 2) return;
  const n = cards.length;
  const posOf = (el) => {
    const m = el.className.match(/pos-(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  };
  stack.addEventListener('click', () => {
    // front card goes to the back, every other card moves one step forward
    cards.forEach((card) => {
      const next = (posOf(card) + n - 1) % n;
      card.className = card.className.replace(/pos-\d+/, 'pos-' + next);
    });
  });
}

function initPrint() {
  $$('[data-print]').forEach((btn) => btn.addEventListener('click', () => window.print()));
}

/* --------------------------------------------------------------------------
   7. Boot
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const steps = [initTheme, initSocialLinks, initNavbar, initParticles, initSpotlight, initReveal, initTyping,
    initCounters, initFilters, initWorkModals, initGallery, initHeatmap, initContactForm,
    initCopy, initBackToTop, initPhotoStack, initPrint];
  steps.forEach((fn) => {
    try { fn(); } catch (err) { /* keep other features running */ if (window.console) console.warn('[portfolio]', fn.name, err); }
  });
});
