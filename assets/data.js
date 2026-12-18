// Shared by every page: business settings, listings, developments, areas and small helpers.
// Listings, developments and area notes are sample content: replace them with real data before launch.

const RAG = {
  // ---- Settings: edit these to match the business ----
  locale: 'en-AE',
  currency: 'AED',
  // Social media accounts shown in the footer. These are the RAG Holdings accounts listed on ragroup.ae;
  // swap in RAG Realtors' own pages when they exist. `icon` is the SVG path for a 24x24 icon.
  social: [
    { name: 'Instagram', url: 'https://www.instagram.com/ragholdings/', icon: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2Zm0 4.9a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.1-9.4a1.150 1.150 0 1 0 0 2.3 1.150 1.150 0 0 0 0-2.3Z' },
    { name: 'Facebook', url: 'https://www.facebook.com/ragglobalbusinesshub/', icon: 'M13.5 21.9v-8.1h2.7l.4-3.2h-3.1V8.6c0-.9.3-1.5 1.6-1.5h1.7V4.2c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.6v3.2h2.7v8.1h3.2Z' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/company/ragholdings', icon: 'M4.5 3.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM2.8 9h3.4v11.5H2.8V9Zm5.7 0h3.2v1.6h.1c.5-.9 1.6-1.9 3.4-1.9 3.6 0 4.3 2.4 4.3 5.5v6.3h-3.4v-5.6c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9v5.7H8.5V9Z' },
    { name: 'YouTube', url: 'https://www.youtube.com/@RAGGlobalBusinessHub', icon: 'M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8ZM10 15V9l5.2 3L10 15Z' },
    { name: 'WhatsApp', url: 'https://wa.me/971586046586', icon: 'M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.150l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.25-.12-1.460-.72-1.690-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.97-.14.16-.29.18-.53.06-.25-.12-1.040-.38-1.980-1.220-.73-.65-1.220-1.460-1.370-1.7-.14-.25-.02-.38.110-.5.110-.11.250-.29.370-.43.120-.14.160-.25.250-.41.080-.16.040-.31-.02-.43-.06-.12-.55-1.330-.76-1.820-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.31-.22.250-.86.840-.86 2.050s.88 2.380 1 2.540c.12.16 1.730 2.640 4.190 3.7.59.250 1.040.4 1.4.52.59.19 1.120.16 1.540.1.470-.07 1.460-.6 1.660-1.170.2-.58.2-1.070.14-1.170-.06-.1-.22-.16-.47-.29Z' },
  ],

  contact: {
    phone: '+971 586046586',          // taken from ragroup.ae — replace if Realtors has its own line
    email: 'info@ragroup.ae',         // taken from ragroup.ae
    address: 'Your office address here',
    hours: 'Your opening hours here',
  },
  // Your backend URLs. Each receives a POST with a JSON body and should reply 2xx on success.
  //   formEndpoint:       { name, phone, email, interest, message, reference, page, submittedAt }
  //   newsletterEndpoint: { email, page, submittedAt }
  formEndpoint: '/api/enquiry',
  newsletterEndpoint: '/api/subscribe',

  types: ['All types', 'Apartment', 'Villa', 'Townhouse', 'Penthouse', 'Office', 'Retail'],

  // ---- Sample listings ----
  properties: [
    { id: 1, title: 'Fully Furnished 2BR | Full Marina View | High Floor', type: 'Apartment', mode: 'Buy', price: 2850000, location: 'Dubai Marina', beds: 2, baths: 3, area: 1320, image: 'photo-1522708323590-d24dbb6b0267', features: ['Marina view', 'Furnished', 'Pool & gym', 'Covered parking'], description: 'A bright two-bedroom on a high floor with uninterrupted marina views, a fitted kitchen and a large balcony.' },
    { id: 2, title: 'Signature 5BR Villa | Private Beach | Private Pool', type: 'Villa', mode: 'Buy', price: 18500000, location: 'Palm Jumeirah', beds: 5, baths: 6, area: 7200, image: 'photo-1613490493576-7fde63acd811', features: ['Private beach', 'Private pool', 'Maid\'s room', 'Smart home'], description: 'A beachfront villa with double-height living areas, a landscaped garden and a private pool facing the water.' },
    { id: 3, title: '1BR with Burj View | 5-Year Payment Plan', type: 'Apartment', mode: 'Buy', offPlan: true, price: 1650000, location: 'Downtown Dubai', beds: 1, baths: 2, area: 780, image: 'photo-1502672260266-1c1ef2d93688', features: ['Payment plan', 'Skyline view', 'Concierge'], description: 'An off-plan one-bedroom in the heart of Downtown with a flexible post-handover payment plan.' },
    { id: 4, title: 'Modern 3BR Townhouse | Park Facing | Vacant', type: 'Townhouse', mode: 'Buy', price: 3400000, location: 'Dubai Hills Estate', beds: 3, baths: 4, area: 2250, image: 'photo-1564013799919-ab600027ffc6', features: ['Park facing', 'Private garden', 'Community pool'], description: 'A family townhouse facing the park, vacant on transfer, minutes from schools and the mall.' },
    { id: 5, title: 'Upgraded Studio | Near Metro | Chiller Free', type: 'Apartment', mode: 'Rent', price: 62000, location: 'Jumeirah Village Circle', beds: 1, baths: 1, area: 460, image: 'photo-1560448204-e02f11c3d0e2', features: ['Chiller free', 'Balcony', 'Gym'], description: 'An upgraded studio with a balcony and built-in wardrobes, ready to move in.' },
    { id: 6, title: 'Canal View 2BR | Furnished | Flexible Cheques', type: 'Apartment', mode: 'Rent', price: 165000, location: 'Business Bay', beds: 2, baths: 2, area: 1180, image: 'photo-1493809842364-78817add7ffb', features: ['Canal view', 'Furnished', 'Multiple cheques'], description: 'A furnished two-bedroom with canal views and flexible payment terms, close to Downtown.' },
    { id: 7, title: 'Full-Floor Penthouse | Private Terrace | Sea View', type: 'Penthouse', mode: 'Buy', price: 12900000, location: 'Dubai Marina', beds: 4, baths: 5, area: 5100, image: 'photo-1600585154340-be6161a56a0c', features: ['Private terrace', 'Sea view', 'Private lift'], description: 'A full-floor penthouse with a wraparound terrace, private lift lobby and open sea views.' },
    { id: 8, title: 'Fitted Grade-A Office | Partitioned | Burj View', type: 'Office', mode: 'Rent', commercial: true, price: 420000, location: 'Business Bay', beds: 0, baths: 2, area: 2600, image: 'photo-1497366216548-37526070297c', features: ['Fitted & partitioned', '6 parking bays', 'Meeting rooms'], description: 'A fitted, partitioned office in a Grade-A tower with meeting rooms and a pantry, ready for occupation.' },
    { id: 9, title: 'Prime Retail Unit | High Footfall | Shell & Core', type: 'Retail', mode: 'Buy', commercial: true, price: 5200000, location: 'Downtown Dubai', beds: 0, baths: 1, area: 1900, image: 'photo-1441986300917-64674bd600d8', features: ['Street frontage', 'High footfall', 'Shell & core'], description: 'A street-facing retail unit on a busy boulevard, suitable for F&B or a flagship store.' },
    { id: 10, title: 'Corner 4BR Villa | Landscaped Garden | Golf Course Side', type: 'Villa', mode: 'Rent', price: 480000, location: 'Dubai Hills Estate', beds: 4, baths: 5, area: 4100, image: 'photo-1512917774080-9991f1c4c750', features: ['Corner plot', 'Landscaped garden', 'Maid\'s room', 'Community pool'], description: 'A corner villa with a landscaped garden and an open-plan ground floor, in a quiet street near the golf course.' },
    { id: 11, title: 'Bright 1BR | Marina Walk Access | Unfurnished', type: 'Apartment', mode: 'Rent', price: 110000, location: 'Dubai Marina', beds: 1, baths: 2, area: 820, image: 'photo-1545324418-cc1a3fa10c00', features: ['Marina Walk access', 'Balcony', 'Pool & gym', 'Covered parking'], description: 'An unfurnished one-bedroom with a balcony and direct access to the promenade, a short walk from the tram.' },
    { id: 12, title: 'Family 3BR Townhouse | Single Row | Close to Park', type: 'Townhouse', mode: 'Rent', price: 190000, location: 'Jumeirah Village Circle', beds: 3, baths: 4, area: 2050, image: 'photo-1600596542815-ffad4c1539a9', features: ['Single row', 'Private garden', 'Two parking bays'], description: 'A single-row townhouse with a private garden and a roof terrace, close to the community park and schools.' },
  ],

  // ---- Sample developments ----
  developments: [
    { slug: 'marina-crest-residences', name: 'Marina Crest Residences', area: 'Dubai Marina', year: 2027, status: 'Under construction', from: 1450000, homes: '1 to 3 bedroom apartments', image: 'photo-1545324418-cc1a3fa10c00',
      summary: 'A waterfront tower of one to three bedroom apartments, with marina views from most homes and the promenade at its doorstep.',
      amenities: ['Infinity pool', 'Residents\' gym', 'Marina promenade access', 'Co-working lounge', 'Children\'s play area', 'Concierge'],
      plan: [{ share: 20, when: 'On booking' }, { share: 40, when: 'During construction' }, { share: 40, when: 'On handover' }] },
    { slug: 'the-palm-terraces', name: 'The Palm Terraces', area: 'Palm Jumeirah', year: 2028, status: 'Launching soon', from: 6900000, homes: '2 to 4 bedroom apartments and penthouses', image: 'photo-1512917774080-9991f1c4c750',
      summary: 'Low-rise beachfront residences with deep terraces, private beach access and a small number of homes on each floor.',
      amenities: ['Private beach', 'Beach club', 'Spa and wellness suite', 'Valet parking', 'Landscaped gardens', 'Concierge'],
      plan: [{ share: 20, when: 'On booking' }, { share: 50, when: 'During construction' }, { share: 30, when: 'On handover' }] },
    { slug: 'hillside-garden-villas', name: 'Hillside Garden Villas', area: 'Dubai Hills Estate', year: 2026, status: 'Under construction', from: 4200000, homes: '3 to 5 bedroom villas', image: 'photo-1613490493576-7fde63acd811',
      summary: 'A gated cluster of family villas set around a central park, each with a private garden and space for a pool.',
      amenities: ['Central park', 'Community pool', 'Cycling and jogging tracks', 'Clubhouse', 'Gated entry', 'Nearby schools'],
      plan: [{ share: 10, when: 'On booking' }, { share: 50, when: 'During construction' }, { share: 40, when: 'On handover' }] },
    { slug: 'bay-square-lofts', name: 'Bay Square Lofts', area: 'Business Bay', year: 2027, status: 'Under construction', from: 1100000, homes: 'Studios and 1 to 2 bedroom lofts', image: 'photo-1486406146926-c627a92ad1ab',
      summary: 'Double-height lofts and studios beside the canal, designed for people who want to live close to where they work.',
      amenities: ['Rooftop pool', 'Residents\' gym', 'Canal-side retail', 'Co-working lounge', 'Covered parking', 'Concierge'],
      plan: [{ share: 20, when: 'On booking' }, { share: 40, when: 'During construction' }, { share: 40, when: 'On handover' }] },
    { slug: 'skyline-one', name: 'Skyline One', area: 'Downtown Dubai', year: 2029, status: 'Launching soon', from: 2300000, homes: '1 to 4 bedroom apartments', image: 'photo-1582407947304-fd86f028f716',
      summary: 'A landmark tower in the centre of Downtown with skyline views, a podium of shops and restaurants, and a sky lounge.',
      amenities: ['Sky lounge', 'Infinity pool', 'Residents\' gym', 'Retail podium', 'Valet parking', 'Concierge'],
      plan: [{ share: 20, when: 'On booking' }, { share: 60, when: 'During construction' }, { share: 20, when: 'On handover' }] },
    { slug: 'circle-park-homes', name: 'Circle Park Homes', area: 'Jumeirah Village Circle', year: 2026, status: 'Under construction', from: 780000, homes: 'Studios, 1 to 2 bedroom apartments and townhouses', image: 'photo-1600596542815-ffad4c1539a9',
      summary: 'Well-priced apartments and townhouses facing a neighbourhood park, suited to first-time buyers and rental investors.',
      amenities: ['Neighbourhood park', 'Community pool', 'Residents\' gym', 'Children\'s play area', 'Covered parking', 'Nearby retail'],
      plan: [{ share: 10, when: 'On booking' }, { share: 40, when: 'During construction' }, { share: 50, when: 'On handover' }] },
  ],

  // ---- Area guides (the first four are shown on the homepage) ----
  areas: [
    { name: 'Dubai Marina', image: 'photo-1512453979798-5ea266f8880c', tags: ['Waterfront living', 'Rental demand', 'Walkable'],
      summary: 'A waterfront district of residential towers built around a man-made marina, with a long promenade of cafés and restaurants and the beach a short walk away.' },
    { name: 'Downtown Dubai', image: 'photo-1582407947304-fd86f028f716', tags: ['City centre', 'Skyline views', 'Shopping & dining'],
      summary: 'The centre of the city, home to Burj Khalifa and The Dubai Mall. Apartments here put offices, shopping and dining within a few minutes\' walk.' },
    { name: 'Palm Jumeirah', image: 'photo-1613490493576-7fde63acd811', tags: ['Beachfront', 'Villas', 'Resort lifestyle'],
      summary: 'The palm-shaped island known for beachfront villas, sea-view apartments and resort hotels. It suits buyers looking for space and privacy by the water.' },
    { name: 'Business Bay', image: 'photo-1486406146926-c627a92ad1ab', tags: ['Offices', 'Canal views', 'Next to Downtown'],
      summary: 'A business district along the Dubai Canal, next to Downtown, with a mix of offices and apartments. Popular with professionals and companies alike.' },
    { name: 'Dubai Hills Estate', image: 'photo-1564013799919-ab600027ffc6', tags: ['Family homes', 'Parks & golf', 'Schools'],
      summary: 'A green, master-planned community built around a golf course and a large park, with villas, townhouses and apartments, schools and its own mall.' },
    { name: 'Jumeirah Village Circle', image: 'photo-1600596542815-ffad4c1539a9', tags: ['Value for money', 'First-time buyers', 'Community feel'],
      summary: 'A residential community of apartments and townhouses arranged around parks. Known for accessible prices, it attracts first-time buyers and tenants.' },
  ],

  // ---- Helpers ----
  img: (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`,
  money: n => RAG.currency + ' ' + Math.round(n).toLocaleString(RAG.locale),
  propertyUrl: id => 'property.html?id=' + id,
  developmentUrl: slug => 'development.html?d=' + encodeURIComponent(slug),
  // Link to the listings page with filters applied, e.g. RAG.listUrl({ mode: 'Rent', type: 'Villa' })
  listUrl(f = {}) {
    const p = new URLSearchParams();
    if (f.mode && f.mode !== 'All') p.set('mode', f.mode);
    if (f.type && f.type !== 'All types') p.set('type', f.type);
    if (f.area) p.set('area', f.area);
    if (f.query) p.set('q', f.query);
    if (f.beds && f.beds !== 'Any') p.set('beds', f.beds);
    if (f.sort && f.sort !== 'featured') p.set('sort', f.sort);
    if (f.savedOnly) p.set('saved', '1');
    const s = p.toString();
    return 'properties.html' + (s ? '?' + s : '');
  },
  waHref: text => 'https://wa.me/' + RAG.contact.phone.replace(/\D/g, '') + '?text=' + encodeURIComponent(text),
  areaCount: area => RAG.properties.filter(p => p.location === area).length,
  loadSaved() { try { return JSON.parse(localStorage.getItem('rr-saved') || '[]'); } catch (e) { return []; } },
  async post(url, data) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...data, page: location.href, submittedAt: new Date().toISOString() }),
        signal: ctrl.signal,
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
    } finally { clearTimeout(timer); }
  },
  // Main menu, used by the header on every page
  nav() {
    const kinds = (mode, list) => list.map(([label, type]) => ({ label, href: RAG.listUrl({ mode, type }) }));
    const homes = [['Apartments', 'Apartment'], ['Villas', 'Villa'], ['Townhouses', 'Townhouse'], ['Penthouses', 'Penthouse']];
    return [
      { label: 'Rent', href: RAG.listUrl({ mode: 'Rent' }), children: kinds('Rent', homes) },
      { label: 'Buy', href: RAG.listUrl({ mode: 'Buy' }), children: [...kinds('Buy', homes), { label: 'Off-plan', href: 'developments.html' }] },
      { label: 'Commercial', href: RAG.listUrl({ mode: 'Commercial' }), children: kinds('Commercial', [['Offices', 'Office'], ['Retail', 'Retail']]) },
      { label: 'Developments', href: 'developments.html' },
      { label: 'Areas', href: 'areas.html' },
      { label: 'About', href: 'about.html', children: [
        { label: 'About us', href: 'about.html' },
        { label: 'Services', href: 'services.html' },
        { label: 'Careers', href: 'careers.html' },
        { label: 'FAQs', href: 'faq.html' },
      ] },
      { label: 'Blog', href: 'blog.html' },
      { label: 'Contact', href: 'contact.html' },
    ];
  },
};

RAG.telHref = 'tel:' + RAG.contact.phone.replace(/\s/g, '');

// Each listing gets a reference number and a small photo gallery (its main photo plus sample interiors).
(() => {
  const homes = ['photo-1502672260266-1c1ef2d93688', 'photo-1560448204-e02f11c3d0e2', 'photo-1493809842364-78817add7ffb', 'photo-1522708323590-d24dbb6b0267', 'photo-1600585154340-be6161a56a0c'];
  const work = ['photo-1497366216548-37526070297c', 'photo-1486406146926-c627a92ad1ab', 'photo-1441986300917-64674bd600d8'];
  RAG.properties.forEach(p => {
    const rest = (p.commercial ? work : homes).filter(x => x !== p.image);
    const s = p.id % rest.length;
    p.gallery = [p.image, ...rest.slice(s), ...rest.slice(0, s)].slice(0, 4);
    p.photos = p.gallery.length;
    p.ref = 'RR-' + (1000 + p.id);
  });
})();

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
