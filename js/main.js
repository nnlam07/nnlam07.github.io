/* ============================================================
   RIO·HUB: main.js
   World: "Sảnh trade villager". Logic trang, không cần sửa để dùng.
   ============================================================ */

const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = n => new Intl.NumberFormat('vi-VN').format(n) + '₫';

const FEATURED_IDS = ['resource-pack-32x', 'bossarena-plugin', 'pixel-item-pack', 'logo-banner'];

/* ---------- Mưa glyph trên nền đêm (motif nhận diện của Rio) ----------
   Chuyển thể từ "mưa Matrix" sang bảng chữ rune/katakana kiểu bàn enchant,
   giữ nguyên canvas engine và các tối ưu đã có. */
(() => {
  const canvas = $('#glyphRain');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const GLYPHS = 'ᚠᚢᚦᚨᚱᚲᚷᚹᚺᚾᛁᛃᛇᛈᛉᛋᛏᛒᛖᛗᛚᛜᛞᛟアイウエオカキクケコサシスセソ0123456789';
  let W = 0, H = 0, dpr = 1, fontSize = 16, colW = 20;
  let columns = [];
  let rafId = null, running = false, last = 0;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.width = Math.max(1, Math.round(rect.width * dpr));
    H = canvas.height = Math.max(1, Math.round(rect.height * dpr));
    fontSize = Math.max(13 * dpr, Math.round((rect.width / 90) * dpr));
    colW = Math.round(fontSize * 1.25);
    const n = Math.max(1, Math.ceil(W / colW));
    columns = Array.from({ length: n }, (_, i) => ({
      x: i * colW,
      y: Math.random() * H,
      speed: (0.7 + Math.random() * 1.6) * dpr,
    }));
    ctx.fillStyle = '#17100A';
    ctx.fillRect(0, 0, W, H);
    return true;
  }

  function drawFrame(dt) {
    ctx.fillStyle = 'rgba(23, 16, 10, 0.12)'; // vệt glyph mờ dần
    ctx.fillRect(0, 0, W, H);
    ctx.font = fontSize + 'px "Be Vietnam Pro", monospace';
    ctx.textAlign = 'center';
    for (const c of columns) {
      const x = c.x + colW / 2;
      const bright = Math.random() < 0.07;
      ctx.fillStyle = bright ? '#7EC850' : 'rgba(53, 196, 106, 0.42)';
      if (bright) { ctx.shadowColor = 'rgba(53, 196, 106, .6)'; ctx.shadowBlur = 6; }
      ctx.fillText(GLYPHS[(Math.random() * GLYPHS.length) | 0], x, c.y);
      ctx.shadowBlur = 0;
      c.y += c.speed * dt;
      if (c.y - fontSize * 2 > H) {
        c.y = -(Math.random() * H * 0.15);
        c.speed = (0.7 + Math.random() * 1.6) * dpr;
      }
    }
  }

  function loop(t) {
    rafId = requestAnimationFrame(loop);
    if (t - last < 33) return;
    const dt = Math.min((t - last) / 33, 3);
    last = t;
    drawFrame(dt);
  }

  function start() {
    if (running || reduced) return;
    running = true;
    if (!resize()) { running = false; return; }
    last = 0;
    rafId = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  if (reduced) {
    if (resize()) drawFrame(1); // một khung tĩnh, không chuyển động
    return;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop(); else start();
  });
  const io = new IntersectionObserver(() => {}, { threshold: 0 });
  io.observe(canvas); // canvas cố định toàn viewport, luôn in view

  window.addEventListener('resize', () => { if (running) resize(); }, { passive: true });

  // Dự phòng khi rAF bị tiết chế (tab ẩn): mưa vẫn chậm rãi chuyển động
  setInterval(() => {
    if (!running) return;
    const now = performance.now();
    if (now - last > 1200) { drawFrame(8); last = now; }
  }, 600);

  start();
})();

/* ---------- Copy clipboard (có fallback cho file://) ---------- */
function copyText(text) {
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(fallback);
  } else fallback();
}

let toastTimer;
function toast(msg) {
  $('#toastMsg').textContent = msg;
  const t = $('#toast');
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

$$('[data-copy]').forEach(b =>
  b.addEventListener('click', () => {
    copyText(b.dataset.copy);
    toast('Đã copy ' + (b.dataset.copyNote || b.dataset.copy) + '. Dán vào Discord để nhắn Rio.');
  })
);

/* ---------- Topbar + menu mobile ---------- */
(() => {
  const toggle = $('#menuToggle'), menu = $('#menu'), backTop = $('#backTop');

  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  $$('.menu-link', menu).forEach(a =>
    a.addEventListener('click', () => {
      menu.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );

  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
})();

/* ---------- Vẽ trade row ---------- */
function tradeRowHTML(p, i, compact) {
  const price =
    `<span class="t-price"><b>${fmt(p.price)}</b>` +
    (p.oldPrice ? `<s>${fmt(p.oldPrice)}</s>` : '') +
    `<small>đổi lấy</small></span>`;
  return `
    <button class="trade-row${compact ? ' compact' : ''}" type="button"
            data-id="${p.id}" aria-haspopup="dialog">
      <span class="slot">
        ${p.badge ? `<span class="stamp">${p.badge}</span>` : ''}
        <img src="${p.img}" alt="Ảnh minh họa ${p.title}" width="120" height="120" loading="lazy" />
      </span>
      <span class="t-body"><b>${p.title}</b><span>${p.desc}</span></span>
      <svg class="t-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m0 0-6-6m6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      ${price}
    </button>`;
}

function observeReveal(root) {
  const io = new IntersectionObserver(es => {
    es.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  $$('.reveal-row', root).forEach(el => io.observe(el));
  // Bảo hiểm: nếu IO chưa kịp fire (tab nền, môi trường tiết chế render)
  // thì hàng vẫn hiện sau 900ms, không bao giờ để parchment trống.
  setTimeout(() => {
    $$('.reveal-row:not(.in)', root).forEach(el => el.classList.add('in'));
  }, 900);
}

/* ---------- Cửa hàng: 4 trade hàng đầu ---------- */
(() => {
  const box = $('#featuredTrades');
  if (!box || typeof PRODUCTS === 'undefined') return;
  try {
    const list = FEATURED_IDS
      .map(id => PRODUCTS.find(p => p.id === id))
      .filter(Boolean);
    if (!list.length) throw new Error('no featured');
    box.innerHTML = list.map((p, i) => tradeRowHTML(p, i, false)).join('');
    // Authored moment duy nhất của trang: 4 hàng hero hiện ra một lần
    $$('.trade-row', box).forEach((el, i) => {
      el.classList.add('reveal-row');
      el.style.setProperty('--d', Math.min(i * 60, 240) + 'ms');
    });
    observeReveal(box);
  } catch (e) {
    box.innerHTML =
      '<div class="state-row"><b>Kho hàng chưa tải được.</b>' +
      'Nhấn nút ở góc trên để copy Discord rio_mc và đặt trực tiếp.</div>';
  }
})();

/* ---------- Kho hàng: bộ lọc + toàn bộ danh mục ---------- */
(() => {
  const filtersEl = $('#filters'), listEl = $('#tradeList'), note = $('#vaultNote');
  if (!listEl || typeof PRODUCTS === 'undefined') return;

  const CATS = [
    { id: 'all', label: 'Tất cả' },
    { id: 'minecraft', label: 'Minecraft' },
    { id: 'tool', label: 'Plugin & Tool' },
    { id: 'design', label: 'Thiết kế' },
    { id: 'service', label: 'Dịch vụ' }
  ];

  let current = 'all';

  CATS.forEach(cat => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'stall-tab';
    b.textContent = cat.label;
    b.setAttribute('aria-pressed', String(cat.id === current));
    b.addEventListener('click', () => {
      current = cat.id;
      $$('.stall-tab', filtersEl).forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      render();
    });
    filtersEl.appendChild(b);
  });

  function render() {
    try {
      const list = PRODUCTS.filter(p => current === 'all' || p.category === current);
      if (!list.length) {
        // Trạng thái rỗng: nêu lý do + chỉ bước tiếp theo
        listEl.innerHTML =
          '<div class="state-row"><b>Quầy này đang trống.</b>' +
          'Món bạn cần có thể chưa lên kho: nhắn Discord rio_mc để đặt riêng theo ý tưởng.</div>';
        note.textContent = '0 món ở quầy này.';
        return;
      }
      listEl.innerHTML = list.map((p, i) => tradeRowHTML(p, i, true)).join('');
      observeReveal(listEl);
      note.textContent = list.length === PRODUCTS.length
        ? PRODUCTS.length + ' món trong kho, cập nhật theo js/products.js.'
        : list.length + ' món ở quầy này, còn lại ở các quầy khác.';
    } catch (e) {
      // Trạng thái lỗi: nêu sự cố + hướng dẫn
      listEl.innerHTML =
        '<div class="state-row"><b>Kho hàng chưa tải được.</b>' +
        'Nhấn F5 để tải lại. Vẫn lỗi thì nhắn Discord rio_mc để đặt trực tiếp.</div>';
      note.textContent = '';
    }
  }
  render();
})();

/* ---------- Modal thẻ hàng ---------- */
(() => {
  const modal = $('#modal');
  if (!modal) return;
  let current = null;
  let lastFocus = null;

  function openModal(p) {
    current = p;
    lastFocus = document.activeElement;
    $('#mImg').src = p.img;
    $('#mImg').alt = 'Ảnh minh họa ' + p.title;
    $('#mTitle').textContent = p.title;
    $('#mDesc').textContent = p.desc;
    $('#mFeatures').innerHTML = p.features.map(f => `<li>${f}</li>`).join('');
    $('#mPrice').textContent = fmt(p.price);
    const old = $('#mOld');
    if (p.oldPrice) { old.textContent = fmt(p.oldPrice); old.hidden = false; }
    else old.hidden = true;
    $('#mBuy').textContent = (p.link && p.link !== '#')
      ? 'Mở link mua hàng'
      : 'Nhắn Discord đặt món này';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('.modal-close', modal).focus();
  }

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.addEventListener('click', e => {
    const row = e.target.closest('[data-id]');
    if (row) {
      const p = (typeof PRODUCTS !== 'undefined' ? PRODUCTS : []).find(x => x.id === row.dataset.id);
      if (p) openModal(p);
    }
    if (e.target.closest('[data-close]')) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (modal.classList.contains('open')) closeModal();
      const menu = $('#menu');
      if (menu && menu.classList.contains('open')) {
        menu.classList.remove('open');
        $('#menuToggle').setAttribute('aria-expanded', 'false');
        $('#menuToggle').focus();
      }
    }
    // Giữ Tab chạy trong hộp thoại
    if (e.key === 'Tab' && modal.classList.contains('open')) {
      const focusables = $$('button, a[href]', $('.modal-box', modal))
        .filter(el => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0], lastEl = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { lastEl.focus(); e.preventDefault(); }
      else if (!e.shiftKey && document.activeElement === lastEl) { first.focus(); e.preventDefault(); }
    }
  });

  $('#mBuy').addEventListener('click', () => {
    if (!current) return;
    if (current.link && current.link !== '#') {
      window.open(current.link, '_blank', 'noopener');
      return;
    }
    copyText('rio_mc');
    toast('Đã copy Discord rio_mc. Dán vào Discord và nhắn tên món: ' + current.title);
  });

  $('#mCopyLink').addEventListener('click', () => {
    if (!current) return;
    copyText(location.href.split('#')[0] + '#mon-' + current.id);
    toast('Đã copy link món này.');
  });
})();

/* ---------- FAQ accordion ---------- */
$$('.faq-item').forEach(item => {
  const q = $('.faq-q', item), a = $('.faq-a', item);
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    $$('.faq-item.open').forEach(o => {
      o.classList.remove('open');
      $('.faq-q', o).setAttribute('aria-expanded', 'false');
      $('.faq-a', o).style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('open');
      q.setAttribute('aria-expanded', 'true');
      a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});

/* ---------- Năm hiện tại ---------- */
(() => { const y = $('#year'); if (y) y.textContent = new Date().getFullYear(); })();
