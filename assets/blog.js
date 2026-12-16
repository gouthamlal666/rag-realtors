// Shared by blog.html and blog-post.html: theme, blog posts and page logic.

tailwind.config = {
  theme: {
    extend: {
      fontFamily: { sans: ['Montserrat', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
      colors: {
        navy: { DEFAULT: '#020817' },
        gold: { DEFAULT: '#D4A84B', light: '#F1D58A' },
        ink: '#F5F5F7',
        mute: 'rgba(255,255,255,0.68)',
        line: 'rgba(255,255,255,0.14)',
      },
      maxWidth: { site: '1320px' },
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

// Header / footer behaviour shared by both pages
function chrome() {
  return {
    scrolled: false,
    sy: 0,
    menuOpen: false,
    links: [
      { label: 'Rent', href: 'index.html#properties' },
      { label: 'Buy', href: 'index.html#properties' },
      { label: 'Developments', href: 'index.html#developments' },
      { label: 'Areas', href: 'index.html#areas' },
      { label: 'Blog', href: 'blog.html', active: true },
      { label: 'Contact', href: 'index.html#contact' },
    ],
    onScroll() { this.sy = window.scrollY; this.scrolled = this.sy > 24; },
  };
}

// blog.html
function blogList() {
  return {
    ...chrome(),
    posts: BLOG_POSTS,
    category: 'All',
    get categories() { return ['All', ...new Set(this.posts.map(p => p.category))]; },
    get visible() { return this.category === 'All' ? this.posts : this.posts.filter(p => p.category === this.category); },
    img: blogImg, date: blogDate, url: blogUrl,
    init() { this.onScroll(); },
  };
}

// blog-post.html
function blogPost() {
  const slug = new URLSearchParams(location.search).get('post');
  const post = BLOG_POSTS.find(p => p.slug === slug) || null;
  return {
    ...chrome(),
    post,
    related: BLOG_POSTS.filter(p => p !== post).slice(0, 2),
    copied: false,
    img: blogImg, date: blogDate, url: blogUrl,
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

// terms.html and privacy.html
function legalPage() {
  const base = chrome();
  return { ...base, links: base.links.map(l => ({ ...l, active: false })), init() { this.onScroll(); } };
}
