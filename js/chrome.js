
(function () {
  'use strict';

  const D = window.SAPSAN;
  if (!D) return;
  const S = D.data.settings;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const I = D.icon;

  
  const NAV = [
    { href: 'index.html',    label: 'Главная',   image: 'lake-aframe' },
    { href: 'houses.html',   label: 'Домики', image: 'terrace-glass',  primary: true },
    { href: 'pool.html',     label: 'Бассейн',    image: 'pool-deck',      primary: true },
    { href: 'gallery.html',  label: 'Галерея',   image: 'cabana-lake',    primary: true },
    { href: S.menuUrl,       label: 'Меню',      image: 'bar-jigger',     primary: true, external: true },
    { href: 'rules.html',    label: 'Правила',   image: 'terrace-lakeview' },
    { href: 'contacts.html', label: 'Контакты',  image: 'lake-aframe-wide', primary: true }
  ];

  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  const isCurrent = href =>
    href.toLowerCase() === page ||
    (page === '' && href === 'index.html') ||
    (page === 'house.html' && href === 'houses.html');

  
  function headerHTML() {
    return '' +
      '<a class="header__brand" href="index.html" aria-label="SAP SAN — на главную">' +
        D.mark() +
      '</a>' +

      '<nav class="header__nav" aria-label="Основная навигация">' +
        NAV.filter(n => n.primary).map(n => n.external
          ? '<a href="' + n.href + '" target="_blank" rel="noopener" class="header__nav-ext">' +
              n.label + I('ext', 'header__nav-extico') + '</a>'
          : '<a href="' + n.href + '"' + (isCurrent(n.href) ? ' aria-current="page"' : '') + '>' +
              n.label + '</a>').join('') +
      '</nav>' +

      '<div class="header__actions">' +
        '<a class="icon-btn" href="tel:' + S.phoneHref + '" aria-label="Позвонить ' + S.phone + '">' +
          I('phone') + '</a>' +
        '<a class="cta" href="booking.html">' +
          '<span class="cta__label">Забронировать</span>' + I('arrow') +
        '</a>' +
        '<button class="burger" id="burger" aria-label="Открыть меню" aria-expanded="false" aria-controls="menu">' +
          '<span></span><span></span><span></span>' +
        '</button>' +
      '</div>';
  }

  
  function menuHTML() {
    return '' +
      '<span class="menu__decor decor decor--willow decor--flip" aria-hidden="true"></span>' +
      '<div class="menu__inner">' +
        '<nav class="menu__nav" aria-label="Меню сайта"><ul class="menu__list">' +
          NAV.map((n, i) =>
            '<li class="menu__item' + (n.external ? ' menu__item--ext' : '') + '" data-menu="' + i + '">' +
              '<a href="' + n.href + '"' +
                (n.external ? ' target="_blank" rel="noopener"' : (isCurrent(n.href) ? ' aria-current="page"' : '')) + '>' +
                '<span class="menu__n">' + String(i + 1).padStart(2, '0') + '</span>' +
                '<span class="menu__label">' + n.label + '</span>' +
                (n.external ? '<span class="menu__ext">' + I('ext') + '</span>' : '') +
              '</a>' +
            '</li>').join('') +
        '</ul></nav>' +

        '<aside class="menu__side">' +
          '<div class="menu__mark">' + D.bird('menu__markbird') + '</div>' +

          '<div class="menu__contacts">' +
            '<a class="menu__contact" href="tel:' + S.phoneHref + '"><i>' + I('phone') + '</i><span>' + S.phone + '</span></a>' +
            '<a class="menu__contact" href="' + S.instagram + '" target="_blank" rel="noopener"><i>' + I('insta') + '</i><span>' + S.instagramLabel + '</span></a>' +
            '<a class="menu__contact" href="' + S.mapLink + '" target="_blank" rel="noopener"><i>' + I('pin') + '</i><span>' + S.address + '</span></a>' +
            '<p class="menu__contact"><i>' + I('clock') + '</i><span>' + S.hours + '</span></p>' +
          '</div>' +

          '<a class="btn btn--light" href="booking.html">Забронировать' + I('arrow', 'btn__ico') + '</a>' +
        '</aside>' +
      '</div>';
  }

  
  function footerHTML() {
    return '' +
      '<span class="decor decor--willow decor--flip decor-top-right" aria-hidden="true"></span>' +
      '<div class="wrap">' +
        '<div class="footer__top">' +
          '<a class="footer__brand" href="index.html" aria-label="SAP SAN">' +
            D.mark() +
          '</a>' +
          '<div class="footer__cols">' +
            '<div class="footer__col"><b>Разделы</b>' +
              NAV.slice(1).map(n => '<a href="' + n.href + '">' + n.label + '</a>').join('') +
            '</div>' +
            '<div class="footer__col"><b>Гостям</b>' +
              '<a href="booking.html">Заявка на домик</a>' +
              '<a href="booking.html?type=sunbeds">Заявка на шезлонги</a>' +
              '<a href="rules.html">Правила и FAQ</a>' +
              '<a href="' + S.menuUrl + '" target="_blank" rel="noopener">Меню ресторана</a>' +
            '</div>' +
            '<div class="footer__col"><b>Контакты</b>' +
              '<a href="tel:' + S.phoneHref + '">' + S.phone + '</a>' +
              '<a href="mailto:' + S.email + '">' + S.email + '</a>' +
              '<a href="' + S.instagram + '" target="_blank" rel="noopener">' + S.instagramLabel + '</a>' +
              '<a href="' + S.mapLink + '" target="_blank" rel="noopener">' + S.address + '</a>' +
              '<span>' + S.hours + '</span>' +
              '<span>Заезд с ' + S.checkIn + ' · выезд до ' + S.checkOut + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="footer__bottom">' +
          '<span>© <span id="year"></span> SAP SAN Resort &amp; Retreat</span>' +
          '<span>' + S.tagline + '</span>' +
        '</div>' +
      '</div>';
  }

  
  function flightbar() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const bar = document.createElement('div');
    bar.className = 'flightbar';
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<i class="flightbar__line"></i>' +
                    '<span class="flightbar__bird">' + D.bird() + '</span>';
    document.body.appendChild(bar);

    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.setProperty('--p', p.toFixed(4));
      bar.classList.toggle('is-on', window.scrollY > window.innerHeight * 0.5);
    };
    window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  
  function cursor() {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!fine || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const el = document.createElement('div');
    el.className = 'cursor';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<span class="cursor__wing">' + D.wing() + '</span>';
    document.body.appendChild(el);

    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => {
      
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0)';
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX; ty = e.clientY;
      el.classList.add('is-on');
      if (!raf) { x = tx; y = ty; raf = requestAnimationFrame(loop); }
      el.classList.toggle('is-drag', Boolean(e.target.closest('[data-cursor="drag"]')));
    }, { passive: true });
    window.addEventListener('pointerleave', () => el.classList.remove('is-on'));
  }

  
  function mount() {
    const header = $('#header');
    const menu = $('#menu');
    const footer = $('#footer');
    if (header) header.innerHTML = headerHTML();
    if (menu) menu.innerHTML = menuHTML();
    if (footer) {
      footer.innerHTML = footerHTML();
      const y = $('#year');
      if (y) y.textContent = new Date().getFullYear();
    }

    
    $$('.rule-bird').forEach(el => { if (!el.children.length) el.innerHTML = D.bird(); });

    flightbar();
    cursor();
    if (!header || !menu) return;

    
    const heroEl = $('.hero, .phero');
    const solidAt = () => heroEl ? heroEl.getBoundingClientRect().height - 40 : 0;
    const onScroll = () => {
      header.classList.toggle('is-solid', window.scrollY > solidAt());
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    const burger = $('#burger', header);

    const toggle = v => {
      open = v;
      burger.classList.toggle('is-open', v);
      burger.setAttribute('aria-expanded', String(v));
      burger.setAttribute('aria-label', v ? 'Закрыть меню' : 'Открыть меню');
      menu.classList.toggle('is-open', v);
      menu.setAttribute('aria-hidden', String(!v));
      document.body.classList.toggle('is-locked', v);
      header.classList.toggle('is-menu-open', v);
      
      if (v) menu.focus({ preventScroll: true });
    };

    burger.addEventListener('click', () => toggle(!open));
    $$('a', menu).forEach(a => a.addEventListener('click', () => toggle(false)));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && open) { toggle(false); burger.focus(); }
    });
  }

  
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
