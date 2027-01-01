/* Shared motion for the three Green Hands prototypes */
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Language (shared with the app through localStorage 'tm-lang')
  const LANGS = [['en','English'],['sw','Kiswahili'],['fr','Français'],['es','Español'],['pt','Português'],['ar','العربية'],['hi','हिन्दी'],['zh','中文'],['id','Bahasa Indonesia'],['de','Deutsch']];
  let lang = 'en';
  try { lang = localStorage.getItem('tm-lang') || 'en'; } catch (e) {}
  if (!LANGS.some(l => l[0] === lang)) lang = 'en';
  document.documentElement.lang = lang;
  if (lang === 'ar') document.documentElement.dir = 'rtl';
  const dict = (typeof I18N !== 'undefined' && I18N[lang]) ? I18N[lang].s : null;
  if (lang === 'sw') {
    $$('[data-sw]').forEach(el => { el.textContent = el.dataset.sw; });
    $$('[data-sw-label]').forEach(el => el.setAttribute('aria-label', el.dataset.swLabel));
  } else if (dict) {
    $$('[data-sw]').forEach(el => { const t = dict[el.textContent.trim()]; if (t) el.textContent = t; });
  }
  $$('[data-langsel]').forEach(sel => {
    sel.innerHTML = LANGS.map(l => `<option value="${l[0]}" lang="${l[0]}">${l[1]}</option>`).join('');
    sel.value = lang;
    sel.addEventListener('change', () => { try { localStorage.setItem('tm-lang', sel.value); } catch (e) {} location.reload(); });
  });

  // Reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  $$('.rv').forEach(el => reduce ? el.classList.add('in') : io.observe(el));

  // Headings that fill in word by word as you scroll
  const fills = $$('.fill');
  fills.forEach(h => {
    h.innerHTML = h.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  });
  const paint = () => {
    const vh = innerHeight;
    fills.forEach(h => {
      const r = h.getBoundingClientRect();
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.9 - r.top) / (vh * 0.55)));
      const ws = h.querySelectorAll('.w');
      ws.forEach((w, i) => { w.style.opacity = (i / ws.length) < p ? 1 : 0.18; });
    });
  };
  addEventListener('scroll', paint, { passive: true });
  addEventListener('resize', paint);
  paint();

  // Menu bar turns solid after the hero
  const nav = document.querySelector('[data-nav]');
  if (nav) {
    const tick = () => nav.classList.toggle('solid', scrollY > 60);
    addEventListener('scroll', tick, { passive: true }); tick();
  }

  // Carousels: native scroller + dots + arrows + autoplay
  $$('[data-car]').forEach(car => {
    const track = car.querySelector('.track');
    const slides = [...track.children];
    const dots = car.querySelector('.dots');
    const playBtn = car.querySelector('[data-play]');
    let idx = 0, timer = null;
    if (dots) dots.innerHTML = slides.map((_, i) => `<button type="button" aria-label="Slide ${i + 1}"></button>`).join('');
    const go = i => {
      idx = (i + slides.length) % slides.length;
      const s = slides[idx];
      track.scrollTo({ left: s.offsetLeft - (track.clientWidth - s.clientWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    };
    const mark = () => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0, d = 1e9;
      slides.forEach((s, i) => { const c = s.offsetLeft + s.clientWidth / 2; if (Math.abs(c - mid) < d) { d = Math.abs(c - mid); best = i; } });
      idx = best;
      slides.forEach((s, i) => s.classList.toggle('on', i === best));
      dots && [...dots.children].forEach((b, i) => b.classList.toggle('on', i === best));
    };
    track.addEventListener('scroll', () => requestAnimationFrame(mark), { passive: true });
    dots && dots.addEventListener('click', e => { const b = e.target.closest('button'); if (b) go([...dots.children].indexOf(b)); });
    car.querySelector('[data-prev]')?.addEventListener('click', () => go(idx - 1));
    car.querySelector('[data-next]')?.addEventListener('click', () => go(idx + 1));
    track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(idx + 1); if (e.key === 'ArrowLeft') go(idx - 1); });
    const setPlay = on => {
      clearInterval(timer); timer = on ? setInterval(() => go(idx + 1), 4200) : null;
      if (playBtn) { playBtn.classList.toggle('playing', on); playBtn.setAttribute('aria-label', on ? 'Pause slides' : 'Play slides'); }
    };
    playBtn?.addEventListener('click', () => setPlay(!timer));
    setTimeout(() => { go(Math.floor(slides.length / 2)); mark(); }, 60);
    if (!reduce) setPlay(true);
  });

  // Video pause buttons (videos are muted and loop)
  $$('[data-vbtn]').forEach(b => {
    const v = document.getElementById(b.dataset.vbtn);
    if (!v) return;
    if (reduce) { v.pause(); v.removeAttribute('autoplay'); }
    const sync = () => { b.classList.toggle('paused', v.paused); b.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video'); };
    b.addEventListener('click', () => { v.paused ? v.play() : v.pause(); sync(); });
    v.addEventListener('play', sync); v.addEventListener('pause', sync); sync();
  });

  // Counters
  const cio = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, t0 = performance.now();
    const step = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(end * (1 - (1 - k) ** 3)).toLocaleString('en'); if (k < 1) requestAnimationFrame(step); };
    reduce ? el.textContent = end.toLocaleString('en') : requestAnimationFrame(step);
    cio.unobserve(el);
  }), { threshold: 0.5 });
  $$('[data-count]').forEach(el => cio.observe(el));
}
