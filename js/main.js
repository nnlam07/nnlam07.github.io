/* ============================================================
   Nguyen Nhat Lam: main.js
   World: "Sảnh trade villager". Logic trang, không cần sửa để dùng.
   ============================================================ */

const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = n => new Intl.NumberFormat('vi-VN').format(n) + '₫';

const FEATURED_IDS = ['resource-pack-32x', 'bossarena-plugin', 'pixel-item-pack', 'logo-banner'];

/* ---------- Rừng pixel ban đêm ----------
   Cảnh tĩnh bằng canvas: trăng, dãy đồi xa và các tầng thông khối vuông.
   Chỉ vẽ lại khi kích thước viewport đổi, không chạy vòng lặp animation. */
(() => {
  const canvas = $('#forestBackdrop');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const palette = {
    skyTop: '#111B20',
    skyBottom: '#243238',
    far: '#35484B',
    middle: '#2B4338',
    near: '#1F372B',
    trunk: '#3B2F22',
    moon: '#D9C48F',
    star: '#E9D8AC'
  };
  let seed = 81427;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  function drawForest() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.ceil(rect.width * dpr);
    const height = Math.ceil(rect.height * dpr);
    canvas.width = width;
    canvas.height = height;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width;
    const h = rect.height;
    const block = Math.max(4, Math.round(w / 240));

    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, palette.skyTop);
    sky.addColorStop(0.62, palette.skyBottom);
    sky.addColorStop(1, palette.near);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Mặt trăng pixel nằm cao, tránh vùng chữ chính.
    const moonSize = Math.max(36, Math.min(76, w * 0.055));
    const moonX = w * 0.78;
    const moonY = h * 0.17;
    ctx.fillStyle = palette.moon;
    ctx.fillRect(Math.round(moonX / block) * block, Math.round(moonY / block) * block, moonSize, moonSize);
    ctx.fillStyle = palette.skyBottom;
    ctx.fillRect(moonX + moonSize * 0.53, moonY - block, moonSize * 0.5, moonSize * 0.5);
    ctx.fillRect(moonX + moonSize * 0.68, moonY + moonSize * 0.48, moonSize * 0.45, moonSize * 0.45);

    // Sao thưa, cố định để nền không nhấp nháy.
    seed = 81427;
    ctx.fillStyle = palette.star;
    const starCount = Math.round(w / 16);
    for (let i = 0; i < starCount; i++) {
      const x = Math.round((random() * w) / block) * block;
      const y = Math.round((random() * h * 0.42) / block) * block;
      const size = random() > 0.86 ? block * 2 : block;
      ctx.globalAlpha = random() > 0.7 ? 0.72 : 0.38;
      ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;

    function ridge(color, baseY, amp, step) {
      ctx.fillStyle = color;
      let x = 0;
      let y = baseY;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, y);
      while (x < w) {
        x += step;
        y = baseY - Math.round(random() * amp / block) * block;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }
    seed = 3819;
    ridge(palette.far, h * 0.68, h * 0.12, block * 9);
    ridge(palette.middle, h * 0.77, h * 0.10, block * 7);

    function pine(x, ground, scale, color) {
      const trunkW = block * Math.max(2, Math.round(scale * 2));
      const trunkH = block * Math.round(scale * 6);
      const top = ground - block * Math.round(scale * 30);
      const cx = Math.round(x / block) * block;
      ctx.fillStyle = color;
      for (let tier = 0; tier < 4; tier++) {
        const tierTop = top + block * Math.round(scale * tier * 5.5);
        const half = block * Math.round(scale * (1.8 + tier * 1.45));
        const tierH = block * Math.round(scale * 7.2);
        ctx.fillRect(cx - half, tierTop, half * 2, tierH);
        ctx.fillRect(cx - half * 0.72, tierTop - block, half * 1.44, tierH + block * 2);
      }
      ctx.fillStyle = palette.trunk;
      ctx.fillRect(cx - trunkW / 2, ground - trunkH, trunkW, trunkH);
    }

    function forest(color, groundRatio, minScale, maxScale, spacing) {
      seed = Math.round(groundRatio * 100000 + spacing);
      const ground = Math.round(h * groundRatio / block) * block;
      for (let x = -spacing; x < w + spacing; x += spacing * (0.55 + random() * 0.45)) {
        const scale = minScale + random() * (maxScale - minScale);
        pine(x + (random() - 0.5) * spacing, ground + random() * block * 2, scale, color);
      }
    }
    forest(palette.middle, 0.88, 0.42, 0.68, Math.max(28, w / 17));
    forest(palette.near, 0.98, 0.62, 1.0, Math.max(34, w / 12));
    ctx.fillStyle = palette.near;
    ctx.fillRect(0, h * 0.985, w, h * 0.02);
  }

  drawForest();
  window.addEventListener('resize', drawForest, { passive: true });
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
      'Nhấn F5 để tải lại. Thông tin liên hệ đang được cập nhật.</div>';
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
          'Thông tin liên hệ đang được cập nhật, hiện chưa thể đặt riêng theo ý tưởng.</div>';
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
        'Nhấn F5 để tải lại. Thông tin liên hệ đang được cập nhật.</div>';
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
    const canBuy = Boolean(p.link && p.link !== '#');
    $('#mBuy').textContent = canBuy ? 'Mở link mua hàng' : 'Liên hệ đang cập nhật';
    $('#mBuy').disabled = !canBuy;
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
/* ============================================================
   Nguyen Nhat Lam: main.js
   World: "Sảnh trade villager". Logic trang, không cần sửa để dùng.
   ============================================================ */

const $  = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = n => new Intl.NumberFormat('vi-VN').format(n) + '₫';

const FEATURED_IDS = ['resource-pack-32x', 'bossarena-plugin', 'pixel-item-pack', 'logo-banner'];

/* ---------- Rừng pixel ban đêm ----------
   Cảnh tĩnh bằng canvas: trăng, dãy đồi xa và các tầng thông khối vuông.
   Chỉ vẽ lại khi kích thước viewport đổi, không chạy vòng lặp animation. */
(() => {
  const canvas = $('#forestBackdrop');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const palette = {
    skyTop: '#111B20',
    skyBottom: '#243238',
    far: '#35484B',
    middle: '#2B4338',
    near: '#1F372B',
    trunk: '#3B2F22',
    moon: '#D9C48F',
    star: '#E9D8AC'
  };
  let seed = 81427;
  const random = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  function drawForest() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.ceil(rect.width * dpr);
    const height = Math.ceil(rect.height * dpr);
    canvas.width = width;
    canvas.height = height;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width;
    const h = rect.height;
    const block = Math.max(4, Math.round(w / 240));

    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, palette.skyTop);
    sky.addColorStop(0.62, palette.skyBottom);
    sky.addColorStop(1, palette.near);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // Mặt trăng pixel nằm cao, tránh vùng chữ chính.
    const moonSize = Math.max(36, Math.min(76, w * 0.055));
    const moonX = w * 0.78;
    const moonY = h * 0.17;
    ctx.fillStyle = palette.moon;
    ctx.fillRect(Math.round(moonX / block) * block, Math.round(moonY / block) * block, moonSize, moonSize);
    ctx.fillStyle = palette.skyBottom;
    ctx.fillRect(moonX + moonSize * 0.53, moonY - block, moonSize * 0.5, moonSize * 0.5);
    ctx.fillRect(moonX + moonSize * 0.68, moonY + moonSize * 0.48, moonSize * 0.45, moonSize * 0.45);

    // Sao thưa, cố định để nền không nhấp nháy.
    seed = 81427;
    ctx.fillStyle = palette.star;
    const starCount = Math.round(w / 16);
    for (let i = 0; i < starCount; i++) {
      const x = Math.round((random() * w) / block) * block;
      const y = Math.round((random() * h * 0.42) / block) * block;
      const size = random() > 0.86 ? block * 2 : block;
      ctx.globalAlpha = random() > 0.7 ? 0.72 : 0.38;
      ctx.fillRect(x, y, size, size);
    }
    ctx.globalAlpha = 1;

    function ridge(color, baseY, amp, step) {
      ctx.fillStyle = color;
      let x = 0;
      let y = baseY;
      ctx.beginPath();
      ctx.moveTo(0, h);
      ctx.lineTo(0, y);
      while (x < w) {
        x += step;
        y = baseY - Math.round(random() * amp / block) * block;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();
    }
    seed = 3819;
    ridge(palette.far, h * 0.68, h * 0.12, block * 9);
    ridge(palette.middle, h * 0.77, h * 0.10, block * 7);

    function pine(x, ground, scale, color) {
      const trunkW = block * Math.max(2, Math.round(scale * 2));
      const trunkH = block * Math.round(scale * 6);
      const top = ground - block * Math.round(scale * 30);
      const cx = Math.round(x / block) * block;
      ctx.fillStyle = color;
      for (let tier = 0; tier < 4; tier++) {
        const tierTop = top + block * Math.round(scale * tier * 5.5);
        const half = block * Math.round(scale * (1.8 + tier * 1.45));
        const tierH = block * Math.round(scale * 7.2);
        ctx.fillRect(cx - half, tierTop, half * 2, tierH);
        ctx.fillRect(cx - half * 0.72, tierTop - block, half * 1.44, tierH + block * 2);
      }
      ctx.fillStyle = palette.trunk;
      ctx.fillRect(cx - trunkW / 2, ground - trunkH, trunkW, trunkH);
    }

    function forest(color, groundRatio, minScale, maxScale, spacing) {
      seed = Math.round(groundRatio * 100000 + spacing);
      const ground = Math.round(h * groundRatio / block) * block;
      for (let x = -spacing; x < w + spacing; x += spacing * (0.55 + random() * 0.45)) {
        const scale = minScale + random() * (maxScale - minScale);
        pine(x + (random() - 0.5) * spacing, ground + random() * block * 2, scale, color);
      }
    }
    forest(palette.middle, 0.88, 0.42, 0.68, Math.max(28, w / 17));
    forest(palette.near, 0.98, 0.62, 1.0, Math.max(34, w / 12));
    ctx.fillStyle = palette.near;
    ctx.fillRect(0, h * 0.985, w, h * 0.02);
  }

  drawForest();
  window.addEventListener('resize', drawForest, { passive: true });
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
      'Nhấn F5 để tải lại. Thông tin liên hệ đang được cập nhật.</div>';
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
          'Thông tin liên hệ đang được cập nhật, hiện chưa thể đặt riêng theo ý tưởng.</div>';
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
        'Nhấn F5 để tải lại. Thông tin liên hệ đang được cập nhật.</div>';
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
    const canBuy = Boolean(p.link && p.link !== '#');
    $('#mBuy').textContent = canBuy ? 'Mở link mua hàng' : 'Liên hệ đang cập nhật';
    $('#mBuy').disabled = !canBuy;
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
