
(function () {
  'use strict';

  const D = window.SAPSAN;
  if (!D) return;
  D.onReady(function () { build(); });

  function build() {
  const S = D.data.settings;
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));

  
  const houseSelect = $('#h-house');
  if (houseSelect && D) {
    houseSelect.innerHTML =
      '<option value="">Любой свободный</option>' +
      (D.data.houses || []).map(h => '<option value="' + h.id + '">' + h.name + '</option>').join('');
  }

  
  const params = new URLSearchParams(location.search);
  const wantHouse = params.get('house');
  if (houseSelect && wantHouse && D && D.house(wantHouse)) houseSelect.value = wantHouse;

  
  const today = new Date().toISOString().slice(0, 10);
  ['#h-in', '#h-out', '#s-date'].forEach(sel => {
    const el = $(sel);
    if (el) el.min = today;
  });

  const inEl = $('#h-in'), outEl = $('#h-out');
  if (inEl && outEl) {
    inEl.addEventListener('change', () => {
      outEl.min = inEl.value || today;
      if (outEl.value && outEl.value <= inEl.value) outEl.value = '';
    });
  }

  
  const tabs = [
    { btn: $('#tab-house'), panel: $('#panel-house'), key: 'house' },
    { btn: $('#tab-sunbeds'), panel: $('#panel-sunbeds'), key: 'sunbeds' }
  ].filter(t => t.btn && t.panel);

  function selectTab(key) {
    tabs.forEach(t => {
      const on = t.key === key;
      t.btn.setAttribute('aria-selected', String(on));
      t.panel.hidden = !on;
    });
  }
  tabs.forEach(t => t.btn.addEventListener('click', () => selectTab(t.key)));
  tabs.forEach((t, i) => {
    t.btn.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      e.preventDefault();
      const next = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      next.btn.focus();
      selectTab(next.key);
    });
  });
  selectTab(params.get('type') === 'sunbeds' ? 'sunbeds' : 'house');

  
  const PHONE = /^[+()\d\s-]{9,20}$/;
  const fieldOf = input => input.closest('.field');

  function setError(input, msg) {
    const f = fieldOf(input);
    if (!f) return;
    const slot = $('[data-err]', f);
    f.classList.toggle('is-invalid', Boolean(msg));
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (slot) slot.textContent = msg || '';
  }

  function validate(form) {
    let ok = true, first = null;
    $$('input, select, textarea', form).forEach(el => {
      if (el.dataset.trap !== undefined) return;      
      let msg = '';
      const v = (el.value || '').trim();
      if (el.hasAttribute('required') && !v) msg = 'Заполните это поле';
      else if (el.type === 'tel' && v && !PHONE.test(v)) msg = 'Проверьте номер телефона';
      else if (el.name === 'name' && v && v.length < 2) msg = 'Укажите имя';
      else if (el.type === 'date' && v && v < today) msg = 'Дата уже прошла';
      setError(el, msg);
      if (msg) { ok = false; if (!first) first = el; }
    });

    const ci = $('[name="checkin"]', form), co = $('[name="checkout"]', form);
    if (ci && co && ci.value && co.value && co.value <= ci.value) {
      setError(co, 'Выезд должен быть позже заезда');
      ok = false; if (!first) first = co;
    }
    if (first) first.focus();
    return ok;
  }

  $$('.form input, .form select, .form textarea').forEach(el => {
    const clear = () => { const f = fieldOf(el); if (f && f.classList.contains('is-invalid')) setError(el, ''); };
    el.addEventListener('input', clear);
    el.addEventListener('change', clear);
  });

  
  const MIN_FILL_MS = 3000;
  const THROTTLE_MS = 30000;
  const startedAt = Date.now();

  function spamCheck(form) {
    const trap = $('[data-trap]', form);
    if (trap && trap.value.trim() !== '') return 'trap';
    if (Date.now() - startedAt < MIN_FILL_MS) return 'tooFast';
    try {
      const last = Number(localStorage.getItem('sapsan:lastBooking') || 0);
      if (last && Date.now() - last < THROTTLE_MS) return 'throttled';
    } catch (_) {  }
    return null;
  }

  
  
  function submitBooking(payload) {
    const base = (D.config && D.config.apiBase || '').replace(/\/$/, '');

    if (!base) {
      console.info('[SAP SAN] демо-режим, API не налаштовано. Payload:', payload);
      return new Promise(res => setTimeout(res, 600));
    }

    return fetch(base + '/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(r => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json().catch(() => ({}));
    });
  }

  
  function summary(p) {
    const L = [];
    L.push(p.type === 'house' ? '🏠 Заявка на домик' : '🌤 Заявка на шезлонги');
    if (p.type === 'house') {
      L.push('Заезд: ' + p.checkin + ' · Выезд: ' + p.checkout);
      const h = p.house && D ? D.house(p.house) : null;
      L.push('Домик: ' + (h ? h.name : 'любой свободный'));
    } else {
      L.push('Дата: ' + p.date);
      L.push('Шезлонгов: ' + p.sunbeds);
    }
    L.push('Гостей: ' + p.adults + ' взр.' + (Number(p.children) ? ' + ' + p.children + ' дет.' : ''));
    L.push('Имя: ' + p.name);
    L.push('Телефон: ' + p.phone);
    if (p.comment) L.push('Комментарий: ' + p.comment);
    return L.join('\n');
  }

  function wire(formId, kind) {
    const form = $(formId);
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validate(form)) return;

      const spam = spamCheck(form);
      if (spam === 'trap' || spam === 'tooFast') {
        
        location.href = 'booking-success.html';
        return;
      }
      if (spam === 'throttled') {
        alert('Это демо-версия сайта: заявка не отправляется.');
        return;
      }

      const fd = new FormData(form);
      const payload = { type: kind, createdAt: new Date().toISOString(), source: 'website' };
      fd.forEach((v, k) => { if (k !== 'company') payload[k] = typeof v === 'string' ? v.trim() : v; });
      payload.summary = summary(payload);

      const btn = $('button[type="submit"]', form);
      const label = btn ? btn.innerHTML : '';
      if (btn) { btn.disabled = true; btn.textContent = 'Отправляем…'; }

      submitBooking(payload)
        .then(() => {
          try { localStorage.setItem('sapsan:lastBooking', String(Date.now())); } catch (_) {}
          location.href = 'booking-success.html';
        })
        .catch(() => {
          if (btn) { btn.disabled = false; btn.innerHTML = label; }
          alert('Это демо-версия сайта: заявка не отправляется.');
        });
    });
  }

  wire('#formHouse', 'house');
  wire('#formSunbeds', 'sunbeds');
  }
})();
