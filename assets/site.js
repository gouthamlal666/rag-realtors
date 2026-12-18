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

// ---- Blog posts: edit, add or remove entries here. ----
// `body` is a list of blocks: { h: 'Heading' }, { p: 'Paragraph' }, { ul: ['Point', …] }, { quote: 'Pull quote' }.
// These three articles are sample content: have them reviewed before publishing.
const BLOG_POSTS = [
  {
    slug: 'off-plan-vs-ready-property',
    title: 'Off-plan or ready property: how to choose',
    category: 'Buying guide',
    date: '2026-12-10',
    readMinutes: 5,
    author: 'RAG Realtors Team',
    image: 'photo-1582407947304-fd86f028f716',
    excerpt: 'Off-plan homes offer payment plans and newer design; ready homes offer certainty and income from day one. Here is how to weigh the two.',
    body: [
      { p: 'One of the first decisions a buyer in Dubai faces is whether to buy a home that is still being built or one that is finished and ready to move into. Neither is better in every case. The right answer depends on when you need the property, how you plan to pay for it and how much uncertainty you are comfortable with.' },
      { h: 'What off-plan offers' },
      { p: 'An off-plan property is bought directly from a developer before construction is complete. The main attraction is the way you pay: instead of one large sum, the price is usually spread across stages of construction, and sometimes beyond handover.' },
      { ul: [
        'Staged payment plans that ease the pressure on your cash flow.',
        'A wider choice of units, floors and views if you buy early in a launch.',
        'New layouts, finishes and community facilities.',
      ] },
      { p: 'The trade-off is time and certainty. You are buying from plans and a show home, completion dates can move, and you earn no rent until the keys are in your hand.' },
      { h: 'What a ready property offers' },
      { p: 'With a ready property, what you see is what you get. You can walk through the exact unit, check the building, talk to neighbours and see how the community actually feels on a weekday evening.' },
      { ul: [
        'You can move in or rent it out straight after transfer.',
        'The quality of the build and the surrounding area are already visible.',
        'Recent sales and rents nearby give you a realistic sense of value.',
      ] },
      { p: 'The trade-off here is the payment: a larger share of the price is due up front, whether from your own funds or a mortgage.' },
      { quote: 'Start with your timeline. If you need a home or rental income this year, ready property is usually the answer.' },
      { h: 'Questions to ask yourself' },
      { ul: [
        'When do I need to move in, or start earning rent?',
        'Can I comfortably meet every instalment if my circumstances change?',
        'How well do I know the developer and their previous projects?',
        'Am I buying to live in, to rent out, or to sell later?',
      ] },
      { h: 'The bottom line' },
      { p: 'Off-plan suits buyers who can wait and want to spread their payments. Ready property suits buyers who value certainty and immediate use. Many investors hold both. An advisor can put real options side by side so you can compare them on your own numbers.' },
    ],
  },
  {
    slug: 'first-time-buyer-checklist',
    title: 'A first-time buyer\'s checklist for Dubai',
    category: 'Buying guide',
    date: '2026-12-03',
    readMinutes: 6,
    author: 'RAG Realtors Team',
    image: 'photo-1564013799919-ab600027ffc6',
    excerpt: 'From setting a realistic budget to collecting the keys, these are the steps every first-time buyer should work through.',
    body: [
      { p: 'Buying your first property is exciting, and it is also a process with several moving parts. Working through them in order saves time, money and stress. Use this checklist as a guide, and confirm current fees and rules with your advisor before you commit.' },
      { h: '1. Set a full budget, not just a price' },
      { p: 'The purchase price is only part of what you will pay. Build a budget that also covers the costs that come with a transaction.' },
      { ul: [
        'Government transfer and registration fees.',
        'Agency commission.',
        'Mortgage arrangement and valuation fees, if you are financing.',
        'Annual service charges for the building or community.',
        'Furnishing, moving and any repairs.',
      ] },
      { h: '2. Arrange your finance early' },
      { p: 'If you need a mortgage, speak to a lender or mortgage advisor before you start viewing. A pre-approval tells you what you can borrow and shows sellers that you are a serious buyer.' },
      { h: '3. Choose the area before the property' },
      { p: 'Think about your daily life: the commute, schools, shops and the kind of community you want. Visit at different times of day. It is easier to change a kitchen than a location.' },
      { h: '4. View with a critical eye' },
      { ul: [
        'Check natural light, noise, water pressure and air conditioning.',
        'Ask about service charges and how they have changed.',
        'Look at the condition of shared areas such as the lobby, lifts and parking.',
        'Ask whether the property is vacant or tenanted, and on what terms.',
      ] },
      { quote: 'A good advisor will tell you when to walk away from a property, not only when to buy one.' },
      { h: '5. Make the offer and sign the agreement' },
      { p: 'Once your offer is accepted, the terms are written into a sale agreement and a deposit is usually held until transfer. Read every clause, including what happens if either side withdraws.' },
      { h: '6. Complete the transfer' },
      { p: 'The developer confirms there are no outstanding charges, and ownership is then transferred officially and a new title deed is issued in your name. Your advisor should attend with you and check each document.' },
      { h: '7. After the keys' },
      { p: 'Set up utilities, register with the community management and keep copies of every document. Then enjoy your new home.' },
    ],
  },
  {
    slug: 'renting-in-dubai-before-you-sign',
    title: 'Renting in Dubai: what to know before you sign',
    category: 'Renting',
    date: '2026-11-26',
    readMinutes: 4,
    author: 'RAG Realtors Team',
    image: 'photo-1560448204-e02f11c3d0e2',
    excerpt: 'Rent is only one line of the cost. Understand the payments, the paperwork and the contract terms before you commit to a tenancy.',
    body: [
      { p: 'Renting a home in Dubai is straightforward once you know how it works. Most problems tenants run into come from details that were never discussed before the contract was signed. Here is what to settle first.' },
      { h: 'Know the full cost' },
      { p: 'Rent is normally quoted for the year. On top of it, plan for the other payments that come with a new tenancy.' },
      { ul: [
        'A refundable security deposit.',
        'Agency commission.',
        'Tenancy contract registration.',
        'Utility connection deposits, and chiller or cooling charges where they apply.',
      ] },
      { h: 'Agree how the rent is paid' },
      { p: 'Rent is commonly paid by post-dated cheques. The number of cheques is negotiable, and fewer cheques can sometimes mean a lower rent. Make sure the schedule is written into the contract.' },
      { h: 'Check who you are dealing with' },
      { ul: [
        'Ask to see proof that the landlord owns the property.',
        'Deal with a registered agent, and ask for their registration details.',
        'Never hand over money without a signed contract and a receipt.',
      ] },
      { quote: 'If something was promised during the viewing, it should appear in the contract.' },
      { h: 'Read the contract terms' },
      { p: 'Look closely at who pays for maintenance, what notice is needed to leave or renew, and what condition the property must be returned in. Photograph every room when you move in and share the photos with the landlord or agent.' },
      { h: 'Register the tenancy' },
      { p: 'Tenancy contracts should be officially registered. Registration protects both sides and is normally required to connect utilities and handle other formalities.' },
      { h: 'Before you move in' },
      { p: 'Do a final walk-through, test the air conditioning and appliances, and note anything that needs fixing in writing. A careful start makes for a smooth tenancy and an easy return of your deposit.' },
    ],
  },
];

const blogImg = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;
const blogDate = iso => new Date(iso + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const blogUrl = slug => 'blog-post.html?post=' + encodeURIComponent(slug);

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
