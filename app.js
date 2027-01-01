/* app.js — อ่านข้อมูลจาก content.js แล้วสร้างหน้าเว็บ (ปกติไม่ต้องแก้ไฟล์นี้) */
(() => {
  'use strict';

  const S = window.SITE;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------- language ---------- */
  const safeGet = (k) => { try { return localStorage.getItem(k); } catch (_) { return null; } };
  const safeSet = (k, v) => { try { localStorage.setItem(k, v); } catch (_) { /* ignore */ } };

  const fromUrl = new URLSearchParams(location.search).get('lang');
  const browserTh = (navigator.language || '').toLowerCase().startsWith('th');
  let lang = fromUrl || safeGet('lang') || (browserTh ? 'th' : 'en');
  if (lang !== 'th' && lang !== 'en') lang = 'en';

  const t = (v) => (v == null ? '' : typeof v === 'string' ? v : (v[lang] ?? v.en ?? v.th ?? ''));
  const ui = (path) => t(path.split('.').reduce((o, k) => (o ? o[k] : undefined), S.ui));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const safeUrl = (u) => (/^(https?:|mailto:|tel:|\.?\/|#)/i.test(u) ? u : '#');

  const projects = () => S.projects.filter((p) => !p.hidden);
  const mediaOf = (p) => (p.media && p.media.length ? p.media : (p.cover ? [{ type: 'image', src: p.cover }] : []));
  const isVideo = (m) => m.type === 'youtube' || m.type === 'video';

  /* ---------- chrome: nav labels + language switch ---------- */
  function renderChrome() {
    document.documentElement.lang = lang;
    $$('[data-i18n]').forEach((el) => { el.textContent = ui(el.dataset.i18n); });

    const full = S.profile.fullName || S.profile.name;
    const [first, last] = full.split(' ');
    $('#logo-name').textContent = last ? `${first} ${last[0]}.` : first;
    $('#logo').setAttribute('aria-label', full);

    const sw = $('#langsw');
    sw.setAttribute('aria-checked', String(lang === 'th'));
    $$('.lt', sw).forEach((el) => el.classList.toggle('on', el.dataset.l === lang));

    const cv = S.profile.cv, cvLink = $('#nav-cv');
    if (cv && cv.url) { cvLink.hidden = false; cvLink.href = safeUrl(cv.url); cvLink.textContent = t(cv.label) || 'CV'; }
    else cvLink.hidden = true;
  }

  const ext = (u) => (/^(mailto|tel):/i.test(u) ? '' : ' target="_blank" rel="noopener"');
  const has = (v) => Boolean(t(v).trim());

  /* ---------- Opening ----------
     Project planets sit on the orbits around the name: a = angle (0 = right, 90 = down), r = orbit radius, s = size */
  const SKY = [330, 560, 820];
  const SLOTS = [
    { a: 217, r: 560, s: 170 }, { a: 170, r: 820, s: 130 }, { a: -33, r: 560, s: 140 },
    { a: 140, r: 560, s: 116 }, { a: 40, r: 560, s: 116 }, { a: 10, r: 820, s: 130 }
  ];
  const DOTS = [[330, -60, 24], [330, 118, 32], [560, 85, 22], [820, -28, 28]];

  function renderHome() {
    $('#home-name').innerHTML = (S.profile.fullName || S.profile.name).split(' ').map((w) => `<span>${esc(w)}</span>`).join(' ');
    $('#home-role').textContent = t(S.profile.role);
    $('#home-tag').textContent = t(S.profile.tagline);
    const at = (r, a) => [r * Math.cos(a * Math.PI / 180), r * Math.sin(a * Math.PI / 180)].map((n) => n.toFixed(1));
    $('#sky').innerHTML = SKY.map((r, i) => `<i class="o" style="--r:${r};--t:${110 + i * 70}s" aria-hidden="true">${
      DOTS.filter((d) => d[0] === r).map(([, a, s]) => { const [x, y] = at(r, a); return `<b style="--x:${x};--y:${y};--s:${s}"></b>`; }).join('')
    }</i>`).join('') + projects().slice(0, SLOTS.length).map((p, i) => {
      const o = SLOTS[i], [x, y] = at(o.r, o.a);
      return `<a class="planet p${i}" href="#p-${esc(p.id)}" style="--x:${x};--y:${y};--s:${o.s};--d:-${i * 1.7}s">
        <span class="ball">${p.cover ? `<img src="${esc(p.cover)}" alt="" style="object-position:${esc(p.focus || '50% 50%')}">` : ''}</span>
        <span class="pn">${esc(t(p.title))}</span></a>`;
    }).join('');
  }

  /* ---------- Work ---------- */
  const shot = (src, lazy = true) => (src ? `<img src="${esc(src)}" alt=""${lazy ? ' loading="lazy"' : ''}>` : '');

  function card(p) {
    return `<a class="card" href="#p-${esc(p.id)}">
      <span class="shot">${shot(p.card || p.cover)}</span>
      <span class="c-title">${esc(t(p.title))}</span>
      <span class="c-genre">${esc(t(p.genre))}</span>
      <span class="c-role">${esc(t(p.role))}</span></a>`;
  }

  function renderWork() {
    const list = projects(), tier = (k) => list.filter((p) => (p.tier || 'main') === k);
    const jams = tier('jam');
    $('#v-work').innerHTML = `<h1 class="sr">${esc(ui('work.title'))}</h1>` + (list.length ? '' : `<p class="empty">${esc(ui('work.empty'))}</p>`) +
      tier('featured').map((p) => `<a class="feat" href="#p-${esc(p.id)}">
        <span class="shot">${shot(p.card || p.cover, false)}</span>
        <span class="f-txt">
          <span class="muted">${esc([t(p.status), t(p.period)].filter(Boolean).join(' · '))}</span>
          <span class="f-title">${esc(t(p.title))}</span>
          <span class="f-genre">${esc(t(p.genre))}</span>
          <span class="c-role">${esc(t(p.role))}</span>
          <span class="f-did">${(p.did || []).map((d) => `<span>${esc(t(d))}</span>`).join('')}</span>
          <span class="btn fill">${esc(ui('work.view'))}</span>
        </span></a>`).join('') +
      `<div class="grid two">${tier('main').map(card).join('')}</div>` +
      (jams.length ? `<h2>${esc(ui('work.jams'))}</h2><div class="grid three">${jams.map(card).join('')}</div>` : '');
  }

  /* ---------- About ---------- */
  function renderAbout() {
    const skills = S.about.skills.map((k) => {
      const used = (k.used || []).map((id) => projects().find((p) => p.id === id)).filter(Boolean);
      return `<li><span class="s-name">${esc(t(k.name))}</span><span class="s-used">${
        used.map((p) => `<a href="#p-${esc(p.id)}">${esc(t(p.title))}</a>`).join('')}</span></li>`;
    }).join('');
    $('#v-about').innerHTML = `
      <div class="a-top">
        <div><h1>${esc(S.profile.name)}</h1><p class="a-role">${esc(t(S.profile.role))}</p></div>
        <div class="a-bio">${S.about.bio.map((b) => `<p>${esc(t(b))}</p>`).join('')}</div>
      </div>
      <h2>${esc(ui('about.skills'))}</h2>
      <ul class="skills">${skills}</ul>
      <div class="tools"><h2>${esc(ui('about.tools'))}</h2>${S.about.tools.map((g) => `
        <div><h3>${esc(t(g.title))}</h3><ul>${g.items.map((i) => `<li>${esc(t(i))}</li>`).join('')}</ul></div>`).join('')}</div>`;
  }

  /* ---------- Contact: first group = big email row + cards, other groups = plain lines ---------- */
  function renderContact() {
    const groups = S.contact.groups.filter((g) => g.items && g.items.length);
    const [work, ...rest] = groups;
    const items = work ? work.items : [];
    const mail = items.find((c) => /^mailto:/i.test(c.url || ''));
    const cell = (c, cls) => {
      const body = `<span class="k">${esc(c.label)}</span><span class="v">${esc(c.value || '')}</span>`;
      return c.url ? `<a class="${cls}" href="${esc(safeUrl(c.url))}"${ext(c.url)}>${body}</a>` : `<span class="${cls}">${body}</span>`;
    };
    $('#v-contact').innerHTML = `
      <h1>${esc(ui('contact.title'))}</h1>
      <p class="ct-lead">${esc(t(S.contact.lead))}</p>
      ${mail ? `<a class="mail" href="${esc(safeUrl(mail.url))}"><span>${esc(mail.value)}</span><span class="btn fill">${esc(ui('contact.send'))}</span></a>` : ''}
      <div class="ct-cards">${items.filter((c) => c !== mail).map((c) => cell(c, 'ct-card')).join('')}</div>
      ${rest.map((g) => `<h2 class="ct-h">${esc(t(g.title))}</h2><div class="ct-row">${g.items.map((c) => cell(c, 'ct-line')).join('')}</div>`).join('')}`;
  }

  function renderPages() { renderHome(); renderWork(); renderAbout(); renderContact(); }

  /* ---------- space background ----------
     Positions come from the Figma slides (1920 x 1080). The opening page draws its own orbits (SKY above).
     ORBITS: c = orbit centre, r = radius, pages = which pages show it (shared orbits stay on screen between those pages)
       planet: a = start angle (degrees, 0 = right, 90 = down), s = size (0 = no body),
               ring = halo diameter, moons = [{ a, s }] small moons circling on the halo
     STARS: x, y = centre, s = size; they twinkle (fade in and out) slowly */
  const ORBITS = [
    // about + work (+ project page)
    { c: [17.5, 1028.5], r: 322.5, pages: 'about work detail', planets: [{ a: -28.5, s: 33 }] },
    { c: [1620.5, 176.5], r: 378.5, pages: 'about work detail', planets: [{ a: 114, s: 22 }] },
    // about
    { c: [1856.5, 762.5], r: 378.5, pages: 'about', planets: [{ a: 180, s: 28 }] },
    { c: [665, 1015],    r: 199,   pages: 'about', planets: [{ a: -72.6, s: 20 }] },
    { c: [754.5, 103.5], r: 322.5, pages: 'about', planets: [{ a: 19, s: 19 }] },
    // work
    { c: [373, 191],     r: 421,   pages: 'work', planets: [{ a: -10.5, s: 22 }] },
    { c: [1557.5, 972.5], r: 378.5, pages: 'work detail', planets: [{ a: 180, s: 28 }] },
    { c: [1073.5, 916.5], r: 322.5, pages: 'work', planets: [{ a: -28.1, s: 20, ring: 66, moons: [{ a: -19.5, s: 10 }] }] },
    // contact
    { c: [417, 211],     r: 392,   pages: 'contact', planets: [{ a: 3.8, s: 20 }] },
    { c: [362, 1080],    r: 362,   pages: 'contact', planets: [{ a: -38.6, s: 37, ring: 119, moons: [{ a: -45.7, s: 16 }] }] },
    { c: [1551, 125],    r: 457,   pages: 'contact', planets: [{ a: 113.4, s: 0, ring: 63, moons: [{ a: 129, s: 17 }, { a: -54, s: 13 }] }] },
    { c: [2075.5, 846.5], r: 378.5, pages: 'contact', planets: [{ a: 180, s: 28 }] },
    { c: [1518.5, 1079.5], r: 378.5, pages: 'contact', planets: [{ a: 180, s: 28 }] }
  ];

  const STARS = {
    home:    [[391, 330, 40], [1250, 320, 30], [1660, 300, 44], [330, 800, 34], [1560, 790, 40], [880, 960, 30]],
    about:   [[174, 527, 56], [949, 822, 44], [993, 505, 44], [1500, 127, 44], [1734, 612, 44], [1427.5, 1000.5, 57], [741, 163, 28]],
    'work detail': [[220.5, 711.5, 57], [628, 596, 42], [249, 93, 42], [1074, 144, 66], [1226, 565, 66], [819.5, 1027.5, 51], [1640.5, 800.5, 51]],
    contact: [[387.5, 838.5, 51], [128.5, 556.5, 65], [653.5, 268.5, 47], [1788.5, 439.5, 47], [1352.5, 124.5, 47], [1352.5, 896.5, 47], [1219.5, 557.5, 73], [960, 730, 58]]
  };

  // a 4-point sparkle, 1 x 1, centred on 0,0
  const SPARK = 'M0 -.5Q.06 -.06 .5 0Q.06 .06 0 .5Q-.06 .06 -.5 0Q-.06 -.06 0 -.5Z';

  function buildSpace() {
    const spin = (ox, oy, period, start, dir) => {
      const s = dir === 'normal' ? start : -start;
      const delay = -(((s % 360) + 360) % 360) / 360 * period;
      return `style="transform-origin:${ox}px ${oy}px;animation-duration:${period}s;animation-delay:${delay.toFixed(2)}s;animation-direction:${dir}"`;
    };
    const orbits = ORBITS.map((o, i) => {
      const [cx, cy] = o.c;
      const period = +(70 * Math.pow(o.r / 400, 1.5)).toFixed(1);   // bigger orbit = slower, like real planets
      const dir = i % 2 ? 'reverse' : 'normal';
      const planets = o.planets.map((p) => {
        const px = cx + o.r, py = cy;
        const moons = (p.moons || []).map((m, k) =>
          `<g class="pl" ${spin(px, py, 14 + k * 5, m.a - p.a, k % 2 ? 'reverse' : 'normal')}><circle class="dot" cx="${px + p.ring / 2}" cy="${py}" r="${m.s / 2}"/></g>`).join('');
        return `<g class="pl" ${spin(cx, cy, period, p.a, dir)}>
          ${p.ring ? `<circle class="halo" cx="${px}" cy="${py}" r="${p.ring / 2}"/>` : ''}
          ${p.s ? `<circle class="dot" cx="${px}" cy="${py}" r="${p.s / 2}"/>` : ''}
          ${moons}
        </g>`;
      }).join('');
      return `<g class="orbit" data-pages="${o.pages}"><circle class="ring" cx="${cx}" cy="${cy}" r="${o.r}"/>${planets}</g>`;
    }).join('');
    const stars = Object.entries(STARS).map(([pages, list]) => `<g class="orbit" data-pages="${pages}">${
      list.map(([x, y, s], i) => `<path class="star" d="${SPARK}" transform="translate(${x} ${y}) scale(${s})" style="animation-duration:${(4 + (i * 1.7) % 4).toFixed(1)}s;animation-delay:-${((i * 2.3) % 5).toFixed(1)}s"/>`).join('')
    }</g>`).join('');
    $('#space').innerHTML = `<svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" focusable="false">${orbits}${stars}</svg>`;
  }

  function setSpace(page) {
    $$('#space .orbit').forEach((g) => g.classList.toggle('on', g.dataset.pages.split(' ').includes(page)));
  }

  /* ---------- project page ---------- */
  let current = null;   // id of the project being shown
  let mediaIdx = 0;     // which media item is in the big slot

  function bigMedia(m, alt) {
    if (!m) return '';
    if (m.type === 'youtube') return `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(m.id)}" title="${esc(t(m.caption) || 'video')}" loading="lazy" allowfullscreen></iframe>`;
    if (m.type === 'video') return `<video src="${esc(m.src)}" controls muted playsinline preload="metadata"></video>`;
    return `<img src="${esc(m.src)}" alt="${esc(t(m.caption) || alt)}">`;
  }

  function renderDetail(p) {
    const list = mediaOf(p);
    if (mediaIdx >= list.length) mediaIdx = 0;
    const title = t(p.title);

    const thumbs = list.length < 2 ? '' : `<div class="thumbs">${list.map((m, i) => {
      const label = t(m.caption) || `${ui(isVideo(m) ? 'detail.video' : 'detail.image')} ${i + 1}`;
      return `<button type="button" data-i="${i}" aria-label="${esc(label)}" aria-pressed="${i === mediaIdx}">${isVideo(m) ? '▶' : `<img src="${esc(m.src)}" alt="">`}</button>`;
    }).join('')}</div>`;

    const gl = p.gameLink, label = esc((gl && t(gl.label)) || ui('detail.linkGame'));
    const game = !gl ? '' : gl.url
      ? `<a class="btn fill big" href="${esc(safeUrl(gl.url))}" target="_blank" rel="noopener">${label}</a>`
      : `<span class="btn off big">${label}</span>`;
    const links = (p.links || []).filter((l) => l.url);
    const link = (l, cls) => `<a class="${cls}" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener">${esc(t(l.label))}</a>`;
    const more = links.filter((l) => !l.primary);

    const facts = ['role', 'status', 'period', 'team', 'engine'].filter((k) => has(p[k]))
      .map((k) => `<div><dt>${esc(ui('detail.' + k))}</dt><dd>${esc(t(p[k]))}</dd></div>`).join('');
    const did = (p.did || []).map((d) => `<li>${esc(t(d))}</li>`).join('');
    const paras = [].concat(p.description || []).map((d) => `<p>${esc(t(d))}</p>`).join('');
    const decisions = (p.decisions || []).filter((d) => has(d.text)).map((d) => `
      <div class="dec">${d.image ? `<span class="shot">${shot(d.image)}</span>` : ''}<h3>${esc(t(d.title))}</h3><p>${esc(t(d.text))}</p></div>`).join('');

    const all = projects(), next = all[(all.indexOf(p) + 1) % all.length];

    $('#v-detail').innerHTML = `
      <div class="d-hero">${bigMedia(list[mediaIdx], title)}</div>
      ${thumbs}
      <div class="d-head">
        <div><h1>${esc(title)}</h1><p class="d-lead">${esc(t(p.genre))}</p></div>
        <div>
          <div class="d-cta">${game}${links.filter((l) => l.primary).map((l) => link(l, 'btn big')).join('')}</div>
          ${more.length ? `<p class="d-more"><span>${esc(ui('detail.files'))}</span>${more.map((l) => link(l, 'tl')).join('')}</p>` : ''}
        </div>
      </div>
      <dl class="facts">${facts}</dl>
      <div class="d-cols">
        ${did ? `<div><h2>${esc(ui('detail.did'))}</h2><ul class="d-did">${did}</ul></div>` : ''}
        <div><h2>${esc(ui('detail.about'))}</h2>${paras}</div>
      </div>
      ${decisions ? `<h2 class="d-h">${esc(ui('detail.decisions'))}</h2><div class="grid three">${decisions}</div>` : ''}
      ${next && next !== p ? `<a class="next" href="#p-${esc(next.id)}"><span class="shot">${shot(next.card || next.cover)}</span>
        <span><span class="muted">${esc(ui('detail.next'))}</span><span class="n-title">${esc(t(next.title))}</span><span class="c-role">${esc(t(next.role))}</span></span></a>` : ''}`;
  }

  $('#v-detail').addEventListener('click', (e) => {
    const th = e.target.closest('.thumbs button');
    const p = th && S.projects.find((x) => x.id === current);
    if (!p) return;
    mediaIdx = Number(th.dataset.i);
    $('.d-hero').innerHTML = bigMedia(mediaOf(p)[mediaIdx], t(p.title));
    $$('.thumbs button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === mediaIdx)));
  });

  /* ---------- routing: one screen at a time ----------
     (empty) = opening page | #about | #work | #contact | #p-<id> (project page) */
  const PAGES = ['about', 'work', 'contact'];
  const VIEWS = ['home', 'about', 'work', 'contact', 'detail'];

  const scrolls = {};
  let here = location.hash, back = true;
  try { history.scrollRestoration = 'manual'; } catch (_) { /* ignore */ }
  window.addEventListener('scroll', () => { if (location.hash === here) scrolls[here] = window.scrollY; }, { passive: true });
  document.addEventListener('click', (e) => { if (e.target.closest('a[href^="#"]')) back = false; });

  function show(view) {
    here = location.hash;
    VIEWS.forEach((v) => { $(`#v-${v}`).hidden = v !== view; });
    document.body.dataset.view = view;
    const cur = view === 'detail' ? 'work' : view;
    $$('.nav a[data-v]').forEach((a) => {
      if (a.dataset.v === cur) a.setAttribute('aria-current', view === 'detail' ? 'true' : 'page');
      else a.removeAttribute('aria-current');
    });
    setSpace(view);
    window.scrollTo(0, back ? scrolls[location.hash] || 0 : 0);   // browser Back returns to where you were
    back = true;
  }

  function updateTitle() {
    const full = S.profile.fullName || S.profile.name;
    if (current) {
      const p = S.projects.find((x) => x.id === current);
      if (p) { document.title = `${t(p.title)} — ${full}`; return; }
    }
    const page = PAGES.find((v) => !$(`#v-${v}`).hidden);
    document.title = page ? `${ui('nav.' + page)} — ${full}` : `${full} — ${t(S.profile.role)}`;
  }

  function route() {
    let h = '';
    try { h = decodeURIComponent(location.hash.slice(1)); } catch (_) { /* ignore */ }
    if (h.startsWith('p-')) {
      const p = projects().find((x) => x.id === h.slice(2));
      if (p) {
        if (current !== p.id) mediaIdx = 0;
        current = p.id;
        renderDetail(p);
        show('detail');
        updateTitle();
        return;
      }
    }
    current = null;
    show(PAGES.includes(h) ? h : 'home');
    updateTitle();
  }

  /* ---------- language switch ---------- */
  function setLang(l) {
    lang = l;
    safeSet('lang', lang);
    renderChrome();
    renderPages();
    if (current) { const p = S.projects.find((x) => x.id === current); if (p) renderDetail(p); }
    updateTitle();
  }
  $('#langsw').addEventListener('click', () => setLang(lang === 'th' ? 'en' : 'th'));

  /* รูปที่โหลดไม่ได้ -> เอารูปออก ให้เห็นกรอบว่างแทน */
  document.addEventListener('error', (e) => {
    if (e.target && e.target.tagName === 'IMG') e.target.remove();
  }, true);

  /* ---------- start ---------- */
  /* กดรีเฟรช = กลับไปหน้าเปิดเสมอ (ลิงก์ตรงอย่าง #p-bar-410 ที่เปิดครั้งแรกยังใช้ได้) */
  try {
    const nav = performance.getEntriesByType('navigation')[0];
    if (nav && nav.type === 'reload' && location.hash) history.replaceState(null, '', location.pathname + location.search);
  } catch (_) { /* ignore */ }

  buildSpace();
  renderChrome();
  renderPages();
  route();
  window.addEventListener('hashchange', route);
})();
