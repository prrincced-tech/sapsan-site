
(function () {
  'use strict';

  const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';
  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  if (hasGSAP && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  
  if (hasGSAP && window.ScrollTrigger && !REDUCED) ScrollTrigger.normalizeScroll({ allowNestedScroll: true });

  
  function splitLines(el) {
    const original = el.innerHTML;
    el.innerHTML = original.split(/(\s+)/)
      .map(w => (/^\s+$/.test(w) ? w : '<span class="w" style="display:inline-block">' + w + '</span>'))
      .join('');

    const spans = $$('.w', el);
    if (!spans.length) { el.innerHTML = original; return null; }

    const lines = [];
    let top = null, cur = null;
    spans.forEach(s => {
      const t = Math.round(s.offsetTop);
      if (top === null || Math.abs(t - top) > 4) { top = t; cur = []; lines.push(cur); }
      cur.push(s);
    });

    const frag = document.createDocumentFragment();
    lines.forEach(line => {
      const wrap = document.createElement('span');
      wrap.className = 'split-line';
      const inner = document.createElement('span');
      line.forEach((s, i) => {
        if (i) inner.appendChild(document.createTextNode(' '));
        inner.appendChild(document.createTextNode(s.textContent));
      });
      wrap.appendChild(inner);
      frag.appendChild(wrap);
    });
    el.innerHTML = '';
    el.appendChild(frag);
    return { el, original, inners: $$('.split-line > span', el) };
  }

  
  const INTRO_SEEN_KEY = 'sapsan:introSeen';
  const introSeen = () => { try { return sessionStorage.getItem(INTRO_SEEN_KEY) === '1'; } catch (_) { return false; } };
  const markIntroSeen = () => { try { sessionStorage.setItem(INTRO_SEEN_KEY, '1'); } catch (_) {} };

  function preloader() {
    const el = $('#preloader');
    const ready = (window.SAPSAN && window.SAPSAN.ready) || Promise.resolve();
    if (!el) return ready;

    const fast = introSeen();
    const t = ms => fast ? +(ms / 1.875).toFixed(3) : ms;

    
    const mark = $('#preloaderMark');
    if (mark && window.SAPSAN && window.SAPSAN.bird) {
      mark.outerHTML =
        '<span class="preloader__mark">' +
          '<span class="preloader__bird">' + window.SAPSAN.bird() + '</span>' +
          '<span class="preloader__word">SAP SAN</span>' +
          '<span class="preloader__sub">Resort &amp; Retreat</span>' +
        '</span>';
    }

    const finish = () => {
      el.remove();
      document.body.classList.remove('is-locked');
      markIntroSeen();
    };

    if (REDUCED || !hasGSAP) { finish(); return ready; }

    document.body.classList.add('is-locked');

    return new Promise(resolve => {
      const intro = gsap.timeline({
        onComplete() {
          
          ready.then(() => {
            gsap.timeline({ onComplete() { finish(); resolve(); } })
              .to($('.preloader__inner', el), { opacity: 0, duration: t(.45), ease: 'power2.in' })
              .to(el, { clipPath: 'inset(0 0 100% 0)', duration: t(1.05), ease: 'power4.inOut' }, '-=' + t(.15));
          });
        }
      });

      intro.set(el, { autoAlpha: 1 })
        .fromTo($('.preloader__bird', el),
          { opacity: 0, scaleX: 0.16, transformOrigin: '50% 50%' },
          { opacity: .95, scaleX: 1, duration: t(1.5), ease: 'power3.out' })
        .from($('.preloader__word', el), { y: 14, opacity: 0, duration: t(.9), ease: 'power2.out' }, '-=' + t(.55))
        .from($('.preloader__sub', el), { opacity: 0, duration: t(.8), ease: 'none' }, '-=' + t(.5))
        .to($('#preloaderFill'), { scaleX: 1, duration: t(1.1), ease: 'power2.inOut' }, '-=' + t(1.1));
    });
  }

  
  const heroTargets = () => ({
    lines: $$('#heroTitle .ln > span'),
    bits:  $$('[data-hero]'),
    media: $$('.hero__media img')
  });

  function heroPrep() {
    if (!hasGSAP || REDUCED) return;
    const t = heroTargets();
    if (t.lines.length) gsap.set(t.lines, { yPercent: 112 });
    if (t.bits.length)  gsap.set(t.bits, { opacity: 0, y: 22 });
    if (t.media.length) gsap.set(t.media, { scale: 1.1 });
  }

  function heroIn() {
    const t = heroTargets();
    if (!hasGSAP || REDUCED) {
      const all = t.lines.concat(t.bits, t.media);
      if (hasGSAP && all.length) gsap.set(all, { clearProps: 'all' });
      return;
    }
    const tl = gsap.timeline();
    if (t.media.length) tl.to(t.media, { scale: 1, duration: 2.4, ease: 'power3.out' }, 0);
    if (t.lines.length) tl.to(t.lines, { yPercent: 0, duration: 1.5, ease: 'power4.out', stagger: .12 }, .15);
    if (t.bits.length)  tl.to(t.bits, { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out', stagger: .11 }, .6);
  }

  
  const splitCache = new Map();

  function revealsPrep() {
    if (!hasGSAP || REDUCED) return;
    $$('[data-split]').forEach(el => {
      if (el.dataset.animPrepped) return;
      el.dataset.animPrepped = '1';
      const split = splitLines(el);
      if (!split) return;
      splitCache.set(el, split);
      gsap.set(split.inners, { yPercent: 110 });
    });
    $$('[data-reveal]').forEach(el => {
      if (el.dataset.animPrepped) return;
      el.dataset.animPrepped = '1';
      gsap.set(el, { opacity: 0, y: 26 });
    });
  }

  function reveals() {
    if (!hasGSAP || REDUCED) {
      $$('.reveal-img').forEach(b => b.style.setProperty('--p', 1));
      return;
    }

    

    
    $$('[data-split]').forEach(el => {
      if (el.dataset.animTriggered) return;
      const split = splitCache.get(el);
      if (!split) return;
      el.dataset.animTriggered = '1';
      ScrollTrigger.create({
        trigger: el, start: 'top 88%', once: true,
        onEnter() {
          gsap.to(split.inners, {
            yPercent: 0, duration: 1.25, ease: 'power4.out', stagger: .085,
            onComplete() { split.el.innerHTML = split.original; }
          });
        }
      });
    });

    
    $$('[data-reveal]').forEach(el => {
      if (el.dataset.animTriggered) return;
      el.dataset.animTriggered = '1';
      const delay = parseFloat(el.dataset.reveal) || 0;
      ScrollTrigger.create({
        trigger: el, start: 'top 92%', once: true,
        onEnter() { gsap.to(el, { opacity: 1, y: 0, duration: 1.1, delay, ease: 'power3.out' }); }
      });
    });

    
    $$('.reveal-img').forEach(box => {
      if (box.dataset.animTriggered) return;
      box.dataset.animTriggered = '1';
      const o = { p: 0 };
      ScrollTrigger.create({
        trigger: box, start: 'top 88%', once: true,
        onEnter() {
          gsap.to(o, {
            p: 1, duration: 1.5, ease: 'power4.out',
            onUpdate() { box.style.setProperty('--p', o.p.toFixed(3)); }
          });
        }
      });
    });

    
    $$('.par').forEach(el => {
      if (el.dataset.animTriggered) return;
      el.dataset.animTriggered = '1';
      const amt = parseFloat(el.dataset.par) || 8;
      gsap.fromTo(el, { yPercent: -amt }, {
        yPercent: amt, ease: 'none',
        scrollTrigger: {
          trigger: el.closest('.par-box') || el.parentElement,
          start: 'top bottom', end: 'bottom top', scrub: true
        }
      });
    });

    
    $$('[data-drift]').forEach(el => {
      if (el.dataset.animTriggered) return;
      el.dataset.animTriggered = '1';
      const amt = parseFloat(el.dataset.drift) || 6;
      gsap.fromTo(el, { xPercent: -amt }, {
        xPercent: amt, ease: 'none',
        scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  
  function drift() {
    if (typeof window.lax === 'undefined' || REDUCED) return;
    const els = $$('[data-lax]');
    if (!els.length) return;

    lax.init();
    lax.addDriver('scrollY', () => window.scrollY);

    lax.addElements('[data-lax="slow"]', {
      scrollY: { translateY: [['elInY', 'elOutY'], [-30, 46]] }
    });
    lax.addElements('[data-lax="drop"]', {
      scrollY: {
        translateY: [['elInY', 'elOutY'], [-70, 90]],
        rotate: [['elInY', 'elOutY'], [-1.6, 1.6]]
      }
    });
    lax.addElements('[data-lax="sway"]', {
      scrollY: {
        translateX: [['elInY', 'elOutY'], [-24, 24]],
        translateY: [['elInY', 'elOutY'], [-14, 22]]
      }
    });
  }

  
  function anchors() {
    $$('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const id = a.getAttribute('href');
        if (id.length < 2) return;
        const t = document.querySelector(id);
        if (!t) return;
        e.preventDefault();
        t.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }

  
  function intro() {
    heroPrep();
    revealsPrep();
    preloader().then(() => {
      heroIn();
      reveals();
      if (hasGSAP && window.ScrollTrigger) ScrollTrigger.refresh();
    });
  }

  function boot() {
    drift();
    anchors();
    revealsPrep();
    reveals();

    if (hasGSAP && window.ScrollTrigger) {
      
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
      }
      window.addEventListener('load', () => ScrollTrigger.refresh());
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', intro);
  else intro();

  
  if (window.SAPSAN && window.SAPSAN.onReady) window.SAPSAN.onReady(() => requestAnimationFrame(boot));
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
