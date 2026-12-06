

(function (global) {
  'use strict';

  
  const settings = {
    brand: 'SAP SAN',
    descriptor: 'Resort & Retreat',
    tagline: 'Место, куда хочется возвращаться',
    promise: 'Природа, комфорт и сервис для вас',

    phone: '+7 (900) 093-80-99',
    phoneHref: '',
    email: 'hello@sapsan-resort.com',
    instagram: '#',
    instagramLabel: '@sapsan_resort_',

    address: 'Московская область',
    addressFull: 'Московская область, берег озера',
    lat: 55.95,
    lng: 37.4,
    mapLink: '#',

    hours: 'Ежедневно 10:00 — 22:00',
    hoursTable: [{ d: 'Понедельник — Воскресенье', t: '10:00 — 22:00' }],

    menuUrl: '#',
    checkIn: '14:00',
    checkOut: '12:00',
    currency: '₽'
  };

  settings.mapEmbed =
    'https://www.google.com/maps?q=' + settings.lat + ',' + settings.lng + '&hl=ru&z=9&output=embed';
  settings.routeLink =
    'https://www.google.com/maps/dir/?api=1&destination=' + settings.lat + ',' + settings.lng;

  
  const advantages = [
    { icon: 'aframe', title: 'Дом стоит на воде',
      text: 'A-frame на понтоне посреди озера. Утром вода начинается сразу за стеклом — без соседей в поле зрения.' },
    { icon: 'pool', title: 'Открытый бассейн над озером',
      text: 'Шезлонг, зонтик и раздевалка уже в стоимости билета. Вечерние часы — до 22:00.' },
    { icon: 'glass', title: 'Ресторан и авторский бар',
      text: 'Кухня SAPSAN работает прямо на территории. Бармен сделает что-то особенное в нескольких шагах от шезлонга.' },
    { icon: 'fire', title: 'Своя терраса с мангалом',
      text: 'Собственная зона у каждого домика. Ужин на свежем воздухе — без очереди и без бронирования столика.' },
    { icon: 'pine', title: 'Лес, вода и тишина',
      text: 'Берега озера в ивах и соснах. Самое громкое здесь — ветер и плеск у понтона.' },
    { icon: 'sun', title: 'Автономность',
      text: 'Солнечные панели на крыше, кондиционер, Wi-Fi, полная кухня с посудой. Всё внутри — привозить ничего не нужно.' }
  ];

  
  const houses = [
    {
      id: 'aframe-water',
      index: '01',
      name: 'A-frame на воде',
      kicker: 'Понтон посреди озера',
      lead: 'Домик стоит прямо на воде. Вместо двора — озеро с трёх сторон.',
      description: 'Двухэтажный A-frame на собственном понтоне. Панорамный фронтон смотрит на открытую воду, спальня — на втором уровне, гостиная с кухней — внизу. Терраса с мангалом выходит прямо к воде, рядом — трап на берег.',
      guests: 4,
      beds: '1 двуспальная кровать + раскладной диван',
      area: '',
      hero: 'lake-aframe-wide',
      gallery: ['terrace-solar', 'interior-lounge', 'interior-bed', 'interior-bath-2', 'terrace-lakeview'],
      amenities: ['Панорамное остекление', 'Терраса с мангалом', 'Кухня с посудой', 'Душ и санузел',
                  'Кондиционер', 'Солнечные панели', 'Wi-Fi', 'Постельное бельё и полотенца']
    },
    {
      id: 'aframe-terrace',
      index: '02',
      name: 'A-frame с террасой',
      kicker: 'Самая большая терраса',
      lead: 'Большая открытая терраса, собственный мангал и никаких соседей в поле зрения.',
      description: 'Просторный A-frame с самой большой террасой среди домиков. Внутри — светлая гостиная под скатами крыши, полноценная кухня и отдельная спальная зона. Вариант для компании, которая планирует ужинать на улице.',
      guests: 4,
      beds: '1 двуспальная кровать + раскладной диван',
      area: '',
      hero: 'terrace-glass',
      gallery: ['terrace-evening', 'interior-kitchen', 'interior-sofa', 'interior-bath', 'terrace-lakeview'],
      amenities: ['Панорамное остекление', 'Просторная терраса', 'Полноценная кухня', 'Душ и санузел',
                  'Кондиционер', 'Мангал', 'Wi-Fi', 'Постельное бельё и полотенца']
    },
    {
      id: 'aframe-pano',
      index: '03',
      name: 'A-frame панорамный',
      kicker: 'Вода прямо из кровати',
      lead: 'Стеклянный фронтон во всю высоту. Вечерний свет держится в доме до последней минуты.',
      description: 'Самый светлый домик комплекса: стекло от пола до вершины крыши. Озеро видно прямо из кровати. Кухня, санузел и терраса с мангалом — как и в других домиках.',
      guests: 4,
      beds: '1 двуспальная кровать + раскладной диван',
      area: '',
      hero: 'terrace-solar',
      gallery: ['terrace-lakeview', 'interior-lounge', 'interior-kitchen', 'interior-bed', 'terrace-evening'],
      amenities: ['Панорамное остекление', 'Терраса у воды', 'Кухня с посудой', 'Душ и санузел',
                  'Кондиционер', 'Мангал', 'Wi-Fi', 'Постельное бельё и полотенца']
    }
  ];

  const housePricing = {
    weekday: { id: 'weekday', label: 'Будни', note: 'Понедельник — Четверг', price: 8000, unit: 'за сутки' },
    weekend: { id: 'weekend', label: 'Выходные', note: 'Пятница — Воскресенье', price: 12000, unit: 'за сутки' },
    special: { id: 'special', label: 'Уикенд со скидкой', note: '2 суток в выходные',
               price: 10000, unit: 'за сутки', save: 'экономия 4 000 ₽' },
    holiday: { id: 'holiday', label: 'Праздники', note: 'Праздничные и длинные выходные', price: null, unit: 'за сутки' },
    included: [
      'Полное пользование домом и прилегающей территорией',
      'Обустроенная зона отдыха — мангал, терраса',
      'Чистое постельное бельё, полотенца и базовые средства гигиены',
      'Посуда и кухонные принадлежности'
    ],
    rules: [
      'Время заезда — с 14:00',
      'Время выезда — до 12:00',
      'Для фиксации даты обязательна предоплата'
    ]
  };

  
  const pool = {
    hero: 'pool-deck',
    lead: 'Открытый бассейн над озером. Шезлонг, зонтик и раздевалка уже в стоимости билета.',
    hours: 'Ежедневно 10:00 — 22:00',
    eveningHours: '18:00 — 22:00',
    tariffs: [
      { id: 'day-weekday', label: 'Дневной тариф', note: 'Понедельник — Четверг', price: 1600, meta: 'билет на весь день', who: 'взрослые' },
      { id: 'day-weekend', label: 'Дневной тариф', note: 'Пятница — Воскресенье', price: 1800, meta: 'билет на весь день', who: 'взрослые' },
      { id: 'evening', label: 'Вечерние часы', note: 'Ежедневно, 18:00 — 22:00', price: 1400, meta: 'единая цена для всех дней', who: 'взрослые' }
    ],
    children: [
      { label: 'Дети до 5 лет', price: 0, note: 'бесплатно' },
      { label: 'Дети от 5 лет', price: null, note: 'по взрослому тарифу — уточняйте' }
    ],
    included: ['Шезлонг', 'Зонтик', 'Раздевалка'],
    extras: [
      { label: 'Полотенце', price: 200 },
      { label: 'Халат', price: 400 }
    ],
    rules: [
      'Дети до 5 лет посещают бассейн бесплатно',
      'В стоимость билета входит пользование шезлонгом, зонтиком и раздевалкой',
      'Дополнительно можно арендовать полотенце — 200 ₽, халат — 400 ₽',
      'Вечерние часы действуют ежедневно с 18:00 до 22:00',
      'Шезлонги можно забронировать заранее по телефону или через форму на сайте',
      'Дети до 14 лет — под присмотром взрослых'
    ],
    gallery: ['pool-cabanas', 'pool-still', 'cabana-white', 'loungers-black', 'rattan-chair', 'pool-lake']
  };

  
  const experiences = [
    { id: 'houses',    label: 'Домики',   image: 'lake-aframe',   href: 'houses.html',       note: 'A-frame на воде' },
    { id: 'pool',      label: 'Бассейн',      image: 'pool-forest',   href: 'pool.html',         note: 'Открытая вода и шезлонги' },
    { id: 'sunbeds',   label: 'Шезлонги',    image: 'cabana-white',  href: 'pool.html#sunbeds', note: 'Шатры с белыми шторами' },
    { id: 'kitchen',   label: 'Кухня и бар', image: 'mood-bar',      href: '#kitchen',          note: 'Ресторан и авторские напитки' },
    { id: 'territory', label: 'Территория',   image: 'mood-forest',   href: 'gallery.html',      note: 'Озеро, ивы, тишина' }
  ];

  
  const chapters = [
    { n: '01', title: 'Утро', icon: 'wind', time: '08:00',
      tag: 'Тишина и туман',
      text: 'Двери террасы — прямо в воду. Кофе на понтоне, туман ещё не сошёл, на том берегу никого.' },
    { n: '02', title: 'День', icon: 'wave', time: '12:00',
      tag: 'Вода и ничего лишнего',
      text: 'Бассейн над озером, шезлонг в тени, шторы шатра ловят ветер. Всё в двадцати шагах.' },
    { n: '03', title: 'Вечер', icon: 'fire', time: '19:00',
      tag: 'Мангал и бар до 22:00',
      text: 'Кухня SAPSAN и авторский бар работают до вечера. Коктейль забирают на шезлонг или на террасу.' },
    { n: '04', title: 'Ночь', icon: 'falcon', time: '22:00',
      tag: 'Сапсан замирает над водой',
      text: 'Стекло в отблесках, вода стихает, дом держится над озером. Приезжают на сутки — остаются на выходные.' }
  ];

  
  const gallery = [
    { image: 'pool-deck',        tag: 'Бассейн' },
    { image: 'cabana-lake',      tag: 'Территория' },
    { image: 'drink-passion',    tag: 'Бар' },
    { image: 'terrace-lakeview', tag: 'Домики' },
    { image: 'pool-still',       tag: 'Бассейн' },
    { image: 'rattan-chair',     tag: 'Отдых' },
    { image: 'bar-jigger',       tag: 'Бар' },
    { image: 'lake-aframe-wide', tag: 'Территория' },
    { image: 'cabana-white',     tag: 'Отдых' },
    { image: 'interior-lounge',  tag: 'Домики' },
    { image: 'pool-sky',         tag: 'Бассейн' },
    { image: 'drink-grapefruit', tag: 'Бар' },
    { image: 'terrace-glass',    tag: 'Домики' },
    { image: 'loungers-black',   tag: 'Бассейн' },
    { image: 'shade-lake',       tag: 'Территория' },
    { image: 'interior-kitchen', tag: 'Домики' },
    { image: 'cabana-pool',      tag: 'Отдых' },
    { image: 'bar-pour',         tag: 'Бар' },
    { image: 'terrace-solar',    tag: 'Территория' },
    { image: 'pool-lake',        tag: 'Бассейн' },
    { image: 'drink-dark',       tag: 'Бар' },
    { image: 'terrace-evening',  tag: 'Домики' },
    { image: 'loungers-white',   tag: 'Бассейн' },
    { image: 'interior-bath-2',  tag: 'Домики' },
    { image: 'brand-uniform',    tag: 'Отдых' },
    { image: 'pool-forest',      tag: 'Бассейн' },
    { image: 'interior-bed',     tag: 'Домики' }
  ];

  const galleryTags = ['Все', 'Домики', 'Бассейн', 'Бар', 'Территория', 'Отдых'];

  
  const kitchen = {
    title: 'Ресторан SAPSAN',
    lead: 'Вкусная еда, авторские напитки и отдых у воды создают идеальный день и незабываемые вечера.',
    hours: 'Ежедневно 10:00 — 22:00',
    note: 'Меню обновляется рестораном онлайн — цены и позиции всегда актуальны.',
    frames: [
      { image: 'drink-grapefruit', cap: 'Грейпфрут и розмарин' },
      { image: 'bar-pour',         cap: 'Бар у бассейна' },
      { image: 'drink-passion',    cap: 'Маракуйя' },
      { image: 'drink-dark',       cap: 'Вечерняя карта' }
    ]
  };

  /* ---------- FAQ ----------------------------------------- */
  const faqGroups = [
    {
      title: 'Бронирование и оплата',
      items: [
        { q: 'Как забронировать домик?', a: 'Оставьте заявку на сайте или позвоните по номеру ' + settings.phone + '. Мы проверим доступность дат и подтвердим бронирование. Заявка на сайте не означает автоматическое подтверждение.' },
        { q: 'Нужна ли предоплата?', a: 'Да. Для фиксации даты обязательна предоплата. Размер и способ оплаты уточняет администратор при подтверждении бронирования.' },
        { q: 'Как отменить или перенести бронирование?', a: 'Позвоните по номеру ' + settings.phone + ' как можно раньше. Условия отмены и возврата предоплаты администратор сообщает индивидуально.' }
      ]
    },
    {
      title: 'Заезд и проживание',
      items: [
        { q: 'Когда заезд и выезд?', a: 'Заезд — с 14:00, выезд — до 12:00.' },
        { q: 'Что входит в стоимость проживания?', a: 'Полное пользование домом и прилегающей территорией, обустроенная зона отдыха с мангалом и террасой, чистое постельное бельё, полотенца и базовые средства гигиены, посуда и кухонные принадлежности.' },
        { q: 'Сколько гостей вмещает домик?', a: 'До 4 гостей: одна двуспальная кровать и раскладной диван.' }
      ]
    },
    {
      title: 'Бассейн и шезлонги',
      items: [
        { q: 'Сколько стоит посещение бассейна?', a: 'Дневной билет: Понедельник — Четверг 1 600 ₽, Пятница — Воскресенье 1 800 ₽. Вечерние часы с 18:00 до 22:00 — 1 400 ₽ в любой день.' },
        { q: 'Входит ли шезлонг в стоимость билета?', a: 'Да. В стоимость входит пользование шезлонгом, зонтиком и раздевалкой. Дополнительно можно арендовать полотенце — 200 ₽, халат — 400 ₽.' },
        { q: 'Можно ли забронировать шезлонги заранее?', a: 'Да, предварительное бронирование шезлонгов возможно по телефону ' + settings.phone + ' или через форму на сайте.' }
      ]
    },
    {
      title: 'Гости, дети и животные',
      items: [
        { q: 'Можно ли с детьми?', a: 'Да. Дети до 5 лет посещают бассейн бесплатно. Домики рассчитаны на комфортное размещение семьи. Дети до 14 лет должны находиться на территории бассейна под присмотром взрослых.' },
        { q: 'Можно ли с животными?', a: 'Условия пребывания с животными согласовываются индивидуально. Пожалуйста, сообщите об этом заранее при бронировании по номеру ' + settings.phone + '.' },
        { q: 'Есть ли ресторан на территории?', a: 'Да, на территории работает ресторан SAPSAN и бар с авторскими напитками. График работы — ежедневно с 10:00 до 22:00. Меню доступно онлайн.' }
      ]
    }
  ];

  const faq = faqGroups.reduce((acc, g) => acc.concat(g.items), []);

  const data = {
    settings, advantages, houses, housePricing, pool,
    experiences, chapters, gallery, galleryTags, kitchen, faqGroups, faq
  };

  
  const CFG = global.SAPSAN_CONFIG || {};

  function fetchContent() {
    if (!CFG.apiBase) return Promise.resolve(null);

    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = setTimeout(() => ctrl && ctrl.abort(), CFG.timeoutMs || 4000);

    return fetch(CFG.apiBase.replace(/\/$/, '') + '/content', {
      headers: { 'Accept': 'application/json' },
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .catch(err => {
        console.warn('[SAP SAN] контент из API недоступен, показываем встроенный:', err.message);
        return null;
      })
      .finally(() => clearTimeout(timer));
  }

  
  function applyContent(remote) {
    if (!remote || typeof remote !== 'object' || Array.isArray(remote)) return data;

    const isPlainObject = v => v && typeof v === 'object' && !Array.isArray(v);

    Object.keys(data).forEach(key => {
      const incoming = remote[key];
      if (incoming === undefined || incoming === null) return;

      if (Array.isArray(data[key])) {
        if (Array.isArray(incoming) && incoming.length) data[key] = incoming;
        return;
      }

      if (isPlainObject(data[key]) && isPlainObject(incoming)) {
        Object.keys(incoming).forEach(sub => {
          if (incoming[sub] === undefined || incoming[sub] === null) return;
          if (Array.isArray(incoming[sub]) && !incoming[sub].length) return;
          data[key][sub] = incoming[sub];
        });
        return;
      }

      data[key] = incoming;
    });

    
    data.faq = (data.faqGroups || []).reduce((acc, g) => acc.concat(g.items || []), []);

    if (data.settings.lat && data.settings.lng) {
      data.settings.mapEmbed = 'https://www.google.com/maps?q=' +
        data.settings.lat + ',' + data.settings.lng + '&hl=ru&z=9&output=embed';
      data.settings.routeLink = 'https://www.google.com/maps/dir/?api=1&destination=' +
        data.settings.lat + ',' + data.settings.lng;
    }

    return data;
  }

  const ready = fetchContent().then(applyContent);

  
  const IMG = () => global.SAPSAN_IMAGES || {};

  function variant(slug, kind) {
    const m = IMG()[slug];
    if (!m) return null;
    if (kind && m[kind]) {
      return { base: slug + '-' + kind, sizes: m[kind].sizes, w: m[kind].w, h: m[kind].h, ar: m[kind].ar };
    }
    return { base: slug, sizes: m.sizes, w: m.w, h: m.h, ar: m.ar };
  }

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const isRemoteUrl = s => typeof s === 'string' && /^https?:\/\//i.test(s);

  global.SAPSAN = {
    data,
    config: CFG,
    ready,

    onReady(fn) {
      const dom = document.readyState === 'loading'
        ? new Promise(res => document.addEventListener('DOMContentLoaded', res))
        : Promise.resolve();
      return Promise.all([dom, ready]).then(() => fn(data));
    },

    load() { return ready; },

    house(id) { return (data.houses || []).filter(h => h.id === id)[0] || null; },

    price(v) {
      if (v === null || v === undefined || v === '') return 'по запросу';
      if (v === 0) return 'бесплатно';
      return Number(v).toLocaleString('ru-RU') + ' ' + settings.currency;
    },

    meta(slug) { return IMG()[slug] || null; },

    alt(slug) { const m = IMG()[slug]; return (m && m.alt) || 'SAP SAN'; },

    img(slug, kind) {
      if (isRemoteUrl(slug)) return slug;
      const v = variant(slug, kind);
      if (!v) return 'images/' + slug + '.webp';
      return 'images/' + v.base + '-' + v.sizes[v.sizes.length - 1] + '.webp';
    },

    srcset(slug, kind, ext) {
      if (isRemoteUrl(slug)) return '';
      const v = variant(slug, kind);
      if (!v) return '';
      const e = ext || 'webp';
      return v.sizes.map(w => 'images/' + v.base + '-' + w + '.' + e + ' ' + w + 'w').join(', ');
    },

    picture(slug, opts) {
      const o = opts || {};

      if (isRemoteUrl(slug)) {
        const alt = esc(o.alt || '');
        const img = '<img src="' + slug + '" alt="' + alt + '" ' +
          (o.imgClass ? 'class="' + o.imgClass + '" ' : '') +
          (o.priority ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"') + '>';
        return '<picture' + (o.className ? ' class="' + o.className + '"' : '') + '>' + img + '</picture>';
      }

      const m = IMG()[slug];
      const v = variant(slug, o.kind);
      if (!v) return '';

      const sizes = o.sizes || '100vw';
      const alt = esc(o.alt !== undefined ? o.alt : (m && m.alt) || '');
      const focus = (m && m.focus) || [0.5, 0.5];
      const style = 'style="--fx:' + (focus[0] * 100).toFixed(1) + '%;--fy:' + (focus[1] * 100).toFixed(1) + '%"';

      let sources = '';
      if (o.art && m && m[o.art.kind]) {
        const av = variant(slug, o.art.kind);
        sources +=
          '<source media="' + o.art.media + '" type="image/avif" srcset="' +
          this.srcset(slug, o.art.kind, 'avif') + '" sizes="' + sizes +
          '" width="' + av.w + '" height="' + av.h + '">' +
          '<source media="' + o.art.media + '" type="image/webp" srcset="' +
          this.srcset(slug, o.art.kind, 'webp') + '" sizes="' + sizes +
          '" width="' + av.w + '" height="' + av.h + '">';
      }

      sources +=
        '<source type="image/avif" srcset="' + this.srcset(slug, o.kind, 'avif') + '" sizes="' + sizes + '">' +
        '<source type="image/webp" srcset="' + this.srcset(slug, o.kind, 'webp') + '" sizes="' + sizes + '">';

      const img =
        '<img src="' + this.img(slug, o.kind) + '" alt="' + alt + '" ' +
        'width="' + v.w + '" height="' + v.h + '" ' + style + ' ' +
        (o.imgClass ? 'class="' + o.imgClass + '" ' : '') +
        (o.priority ? 'fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"') + '>';

      return '<picture' + (o.className ? ' class="' + o.className + '"' : '') + '>' + sources + img + '</picture>';
    }
  };

})(window);
