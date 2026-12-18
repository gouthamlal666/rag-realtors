// Scroll animations for content that has no x-reveal of its own.
// Sections fade up as they enter the screen, and their cards follow one after another.
document.addEventListener('alpine:initialized', () => {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window);
  if (still) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });

  // Anything already on screen stays as it is: hiding it to animate it back in reads as a flicker
  const onScreen = el => { const r = el.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; };

  const add = (el, delay = 0, soft = true) => {
    if (el.dataset.seen || el.classList.contains('reveal') || el.closest('.reveal') || el.querySelector('.reveal')) return;
    el.dataset.seen = '1';
    if (onScreen(el)) return;
    el.classList.add('reveal');
    if (soft) el.classList.add('soft');
    if (delay) el.style.setProperty('--d', delay + 'ms');
    io.observe(el);
  };

  const scan = root => {
    // Section headings and call-to-action panels
    root.querySelectorAll('main .h-section, main .cta').forEach(el => add(el, 0, false));
    // Cards in a row follow one another
    root.querySelectorAll('main .glass, main article').forEach(el => {
      if (el.closest('.sticky, [class*="sticky"], .banner, header')) return;
      const peers = [...el.parentElement.children].filter(c => c.tagName === el.tagName);
      add(el, Math.min(peers.indexOf(el), 5) * 90);
    });
    // Whatever is left: whole sections
    root.querySelectorAll('main section:not(.banner)').forEach(el => add(el));
  };

  scan(document);

  // Listings, articles and other content drawn in later (filters, page data) get the same treatment
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; scan(document); });
  }).observe(document.querySelector('main') || document.body, { childList: true, subtree: true });
});
