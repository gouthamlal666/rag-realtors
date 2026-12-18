// Shared by every page except the homepage: theme, blog posts and page logic.
// Site data (listings, developments, areas, contact details) lives in data.js.

tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { DEFAULT: '#020817' },
        gold: { DEFAULT: '#D4A84B', light: '#F1D58A', dark: '#E5BF66' },
        ink: '#F5F5F7',
        mute: 'rgba(255,255,255,0.68)',
        line: 'rgba(255,255,255,0.14)',
        mist: 'rgba(255,255,255,0.09)',
      },
      maxWidth: { site: '1320px' },
      boxShadow: { card: '0 10px 36px -6px rgba(0,0,0,.45)' },
    },
  },
};


// Scroll-reveal directive (same behaviour as on the homepage)
document.addEventListener('alpine:init', () => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
  const io = still ? null : new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });
  Alpine.directive('reveal', (el, { expression }, { evaluate }) => {
    if (still) return;
    el.classList.add('reveal');
    if (expression) el.style.setProperty('--d', (Number(evaluate(expression)) || 0) + 'ms');
    io.observe(el);
  });
});

// Header, footer and shortlist behaviour shared by every page.
// `active` is the menu label to highlight, e.g. chrome('Blog').
function chrome(active = '') {
  return {
    active,
    scrolled: false,
    sy: 0,
    menuOpen: false,
    toast: '',
    search: { mode: 'Buy', query: '' },   // quick search bar under the header
    nav: RAG.nav(),
    contact: RAG.contact,
    telHref: RAG.telHref,
    locale: RAG.locale,
    currency: RAG.currency,
    saved: RAG.loadSaved(),
    img: RAG.img, money: RAG.money, listUrl: RAG.listUrl, propertyUrl: RAG.propertyUrl, developmentUrl: RAG.developmentUrl,
    onScroll() { this.sy = window.scrollY; this.scrolled = this.sy > 24; },
    runSearch() { location.href = RAG.listUrl({ mode: this.search.mode, query: this.search.query.trim() }); },
    isSaved(id) { return this.saved.includes(id); },
    toggleSave(id) {
      const was = this.isSaved(id);
      this.saved = was ? this.saved.filter(x => x !== id) : [...this.saved, id];
      localStorage.setItem('rr-saved', JSON.stringify(this.saved));
      this.notify(was ? 'Removed from your shortlist' : 'Saved to your shortlist');
    },
    notify(msg) {
      this.toast = msg;
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => { this.toast = ''; }, 2400);
    },
    waHref(p) { return RAG.waHref(`Hi, I'm interested in "${p.title}" (${p.location}).`); },
    whatsapp: RAG.waHref('Hi, I would like to speak to a RAG Realtors advisor.'),
    async copyLink() {
      try { await navigator.clipboard.writeText(location.href); this.notify('Link copied'); }
      catch (e) { window.prompt('Copy this link:', location.href); }
    },
  };
}

// Enquiry form (same checks and backend call as the homepage form).
// `defaults` pre-fills fields, e.g. enquiry({ interest: 'Rent', message: '…' }).
function enquiry(defaults = {}) {
  const blank = () => ({ name: '', phone: '', email: '', interest: 'Buy', message: '', reference: '', website: '', errors: {}, error: '', sending: false, sent: false, ...defaults });
  return {
    form: blank(),
    async submitForm() {
      if (this.form.sending) return;
      const e = {};
      if (this.form.name.length < 2) e.name = 'Please enter your name.';
      if (this.form.phone.replace(/\D/g, '').length < 7) e.phone = 'Please enter a valid phone number.';
      if (this.form.email && !/^\S+@\S+\.\S+$/.test(this.form.email)) e.email = 'Please enter a valid email.';
      this.form.errors = e;
      if (Object.keys(e).length) return;
      if (this.form.website) { this.form.sent = true; return; } // bot filled the honeypot: drop silently

      const { name, phone, email, interest, message, reference } = this.form;
      this.form.error = '';
      this.form.sending = true;
      try {
        await RAG.post(RAG.formEndpoint, { name, phone, email, interest, message, reference });
        this.form.sent = true;
      } catch (err) {
        console.error('Enquiry failed:', err);
        this.form.error = "Sorry, we couldn't send your enquiry.";
      } finally { this.form.sending = false; }
    },
    resetForm() { this.form = blank(); },
  };
}

// Pages with no logic of their own: about, services, FAQs, terms, privacy, 404
function page(active = '') {
  return { ...chrome(active), init() { this.onScroll(); } };
}

// Shared by the blog list and article pages: the side panel's latest articles and categories
function blogSide() {
  return {
    latest: [...BLOG_POSTS].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5),
    categories: ['All', ...new Set(BLOG_POSTS.map(p => p.category))],
    countIn: c => BLOG_POSTS.filter(p => c === 'All' || p.category === c).length,
    date: blogDate, url: blogUrl,
  };
}

// blog.html — blog.html?category=Renting and blog.html?q=keyword pre-filter the list
function blogList() {
  const side = blogSide(), q = new URLSearchParams(location.search);
  return {
    ...chrome('Blog'),
    ...side,
    category: side.categories.includes(q.get('category')) ? q.get('category') : 'All',
    query: q.get('q') || '',
    get visible() {
      const text = this.query.trim().toLowerCase();
      return BLOG_POSTS.filter(p =>
        (this.category === 'All' || p.category === this.category) &&
        (!text || [p.title, p.category, p.excerpt, ...p.body.map(b => b.h || b.p || b.quote || (b.ul || []).join(' '))].join(' ').toLowerCase().includes(text)));
    },
    init() { this.onScroll(); },
  };
}

// blog-post.html?post=…
function blogPost() {
  const slug = new URLSearchParams(location.search).get('post');
  const post = BLOG_POSTS.find(p => p.slug === slug) || null;
  return {
    ...chrome('Blog'),
    ...blogSide(),
    post,
    // Table of contents: one entry per heading in the article
    toc: post ? post.body.map((b, i) => b.h && { id: 'section-' + i, text: b.h }).filter(Boolean) : [],
    query: '',
    copied: false,
    goSearch() { location.href = 'blog.html' + (this.query.trim() ? '?q=' + encodeURIComponent(this.query.trim()) : ''); },
    async copyLink() {
      try { await navigator.clipboard.writeText(location.href); this.copied = true; setTimeout(() => { this.copied = false; }, 2200); }
      catch (e) { window.prompt('Copy this link:', location.href); }
    },
    init() {
      this.onScroll();
      if (post) document.title = post.title + ' — RAG Realtors Blog';
    },
  };
}

// properties.html — filters come from, and are written back to, the address bar
function listingsPage() {
  const q = new URLSearchParams(location.search);
  const pick = (value, allowed, fallback) => allowed.includes(value) ? value : fallback;
  const modes = ['All', 'Buy', 'Rent', 'Commercial'], bedOptions = ['Any', '1', '2', '3', '4+'];
  const areaNames = RAG.areas.map(a => a.name);
  const blank = () => ({ mode: 'All', type: 'All types', area: '', query: '', beds: 'Any', sort: 'featured', savedOnly: false });
  return {
    ...chrome(),
    modes, bedOptions, areaNames,
    types: RAG.types,
    filters: {
      mode: pick(q.get('mode'), modes, 'All'),
      type: pick(q.get('type'), RAG.types, 'All types'),
      area: pick(q.get('area'), areaNames, ''),
      query: q.get('q') || '',
      beds: pick(q.get('beds'), bedOptions, 'Any'),
      sort: pick(q.get('sort'), ['featured', 'low', 'high', 'area'], 'featured'),
      savedOnly: q.get('saved') === '1',
    },
    get active() { return ['Buy', 'Rent', 'Commercial'].includes(this.filters.mode) ? this.filters.mode : ''; },
    // Does a listing pass the current filters? `anyType` skips the type filter (used for the counts on the type chips).
    matches(p, anyType) {
      const f = this.filters, text = f.query.trim().toLowerCase();
      return (f.mode === 'All' || (f.mode === 'Commercial' ? !!p.commercial : p.mode === f.mode && !p.commercial)) &&
        (anyType || f.type === 'All types' || p.type === f.type) &&
        (!f.area || p.location === f.area) &&
        (f.beds === 'Any' || (f.beds === '4+' ? p.beds >= 4 : p.beds === Number(f.beds))) &&
        (!f.savedOnly || this.saved.includes(p.id)) &&
        (!text || [p.title, p.location, p.type, p.description, p.ref, ...p.features].join(' ').toLowerCase().includes(text));
    },
    typeCount(t) { return RAG.properties.filter(p => this.matches(p, true) && (t === 'All types' || p.type === t)).length; },
    get filtered() {
      const f = this.filters, list = RAG.properties.filter(p => this.matches(p));
      if (f.sort === 'low') list.sort((a, b) => a.price - b.price);
      if (f.sort === 'high') list.sort((a, b) => b.price - a.price);
      if (f.sort === 'area') list.sort((a, b) => b.area - a.area);
      return list;
    },
    get title() {
      const f = this.filters;
      if (f.savedOnly) return 'Saved properties';
      return { All: 'Properties', Buy: 'Properties for sale', Rent: 'Properties for rent', Commercial: 'Commercial properties' }[f.mode] + ' in ' + (f.area || 'Dubai');
    },
    reset() { this.filters = blank(); },
    init() {
      this.onScroll();
      const sync = () => {
        history.replaceState(null, '', RAG.listUrl(this.filters));
        document.title = this.title + ' — RAG Realtors';
      };
      sync();
      this.$watch('filters', sync);
    },
  };
}

// property.html?id=…
function propertyPage() {
  const id = Number(new URLSearchParams(location.search).get('id'));
  const property = RAG.properties.find(p => p.id === id) || null;
  const similar = property
    ? RAG.properties.filter(p => p !== property && (p.type === property.type || p.location === property.location)).slice(0, 4)
    : [];
  return {
    ...chrome(property ? (property.commercial ? 'Commercial' : property.mode) : ''),
    ...enquiry(property ? { interest: property.mode, reference: property.ref, message: `I'm interested in "${property.title}" (${property.ref}). Please contact me with more details.` } : {}),
    property, similar,
    shot: 0,
    viewer: false,     // full-screen photo viewer
    showForm: false,   // enquiry form in the side panel
    project: property ? RAG.developments.find(d => d.area === property.location) || null : null,
    get purpose() { return property.mode === 'Buy' ? 'sale' : 'rent'; },
    get listMode() { return property.commercial ? 'Commercial' : property.mode; },
    step(n) { const len = property.gallery.length; this.shot = (this.shot + n + len) % len; },
    // Indicative repayment: 80% loan over 25 years at 4.5%
    get monthly() {
      const loan = property.price * 0.8, r = 4.5 / 1200, k = Math.pow(1 + r, 300);
      return loan * r * k / (k - 1);
    },
    init() {
      this.onScroll();
      if (property) document.title = property.title + ' — RAG Realtors';
    },
  };
}

// developments.html
function developmentsPage() {
  return {
    ...chrome('Developments'),
    status: 'All',
    statuses: ['All', ...new Set(RAG.developments.map(d => d.status))],
    get developments() { return RAG.developments.filter(d => this.status === 'All' || d.status === this.status); },
    init() { this.onScroll(); },
  };
}

// development.html?d=…
function developmentPage() {
  const slug = new URLSearchParams(location.search).get('d');
  const dev = RAG.developments.find(d => d.slug === slug) || null;
  return {
    ...chrome('Developments'),
    ...enquiry(dev ? { interest: 'Invest', reference: dev.name, message: `Please send me the brochure, prices and payment plan for ${dev.name} (${dev.area}).` } : {}),
    dev,
    others: RAG.developments.filter(d => d !== dev).slice(0, 3),
    nearby: dev ? RAG.properties.filter(p => p.location === dev.area).slice(0, 4) : [],
    init() {
      this.onScroll();
      if (dev) document.title = dev.name + ', ' + dev.area + ' — RAG Realtors';
    },
  };
}

// areas.html
function areasPage() {
  return {
    ...chrome('Areas'),
    areas: RAG.areas,
    count: RAG.areaCount,
    projects: area => RAG.developments.filter(d => d.area === area),
    init() { this.onScroll(); },
  };
}

// contact.html — contact.html?interest=Sell pre-selects what the visitor wants to do
function contactPage() {
  const interests = ['Buy', 'Rent', 'Sell', 'Invest', 'Careers'];
  const wanted = new URLSearchParams(location.search).get('interest');
  return {
    ...chrome('Contact'),
    ...enquiry({ interest: interests.includes(wanted) ? wanted : 'Buy' }),
    init() { this.onScroll(); },
  };
}

// careers.html — the roles below are sample openings: replace them with real ones
function careersPage() {
  return {
    ...chrome('About'),
    ...enquiry({ interest: 'Careers' }),
    roles: [
      { title: 'Property Consultant, Sales', team: 'Sales', summary: 'Guide buyers and sellers from first enquiry to transfer across Dubai\'s main residential communities.' },
      { title: 'Leasing Consultant', team: 'Leasing', summary: 'Match tenants with homes, manage viewings and paperwork, and look after landlord relationships.' },
      { title: 'Off-Plan Sales Specialist', team: 'Developments', summary: 'Present new launches to investors, explain payment plans and manage reservations with developers.' },
      { title: 'Listings & Marketing Coordinator', team: 'Marketing', summary: 'Prepare listings, coordinate photography and keep our property portfolio accurate and up to date.' },
    ],
    team: 'All departments',
    get teams() { return ['All departments', ...new Set(this.roles.map(r => r.team))]; },
    get openRoles() { return this.roles.filter(r => this.team === 'All departments' || r.team === this.team); },
    apply(role) {
      this.form.sent = false;
      this.form.reference = role.title;
      this.form.message = `I would like to apply for the ${role.title} role.`;
      this.$nextTick(() => document.getElementById('apply').scrollIntoView({ behavior: 'smooth' }));
    },
    init() { this.onScroll(); },
  };
}
