/* ─── Cursor ─────────────────────────────────────────────────── */
(function () {
  const cursor = document.getElementById('cursor');
  const ring   = cursor.querySelector('.cursor__ring');
  let mx = -200, my = -200, rx = -200, ry = -200;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.visibility = 'visible';
  });

  document.addEventListener('mouseleave', () => { mx = -400; my = -400; });

  gsap.set(cursor, { xPercent: -50, yPercent: -50 });

  (function loop() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) * 0.13;
    gsap.set(cursor, { x: mx, y: my });
    gsap.set(ring,   { x: rx - mx, y: ry - my });
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('a, button, .shot, .proj__image, .img-float, .t-card').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('c-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('c-hover'));
  });
})();

/* ─── Scroll Progress ────────────────────────────────────────── */
(function () {
  const bar = document.getElementById('scroll-bar');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (window.scrollY / total) * 100 : 0) + '%';
  }, { passive: true });
})();

/* ─── Page Transition ────────────────────────────────────────── */
(function () {
  const btn    = document.getElementById('cta-btn');
  const pt     = document.getElementById('pt');
  const word   = pt ? pt.querySelector('.pt__word') : null;
  const target = document.getElementById('work');
  if (!btn || !pt || !target) return;

  gsap.set(pt,   { scaleY: 0, transformOrigin: 'bottom' });
  gsap.set(word, { opacity: 0, y: 14 });

  btn.addEventListener('click', () => {
    gsap.timeline()
      .to(pt,   { scaleY: 1, duration: 0.52, ease: 'power3.inOut' })
      .to(word, { opacity: 1, y: 0, duration: 0.18 }, '-=0.12')
      .add(() => {
        target.scrollIntoView({ behavior: 'instant' });
        gsap.set(pt, { transformOrigin: 'top' });
      })
      .to(word, { opacity: 0, duration: 0.14 }, '+=0.1')
      .to(pt,   { scaleY: 0, duration: 0.52, ease: 'power3.inOut' });
  });
})();

/* ─── GSAP Scroll Animations ────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  /* Nav */
  gsap.to('.nav', { opacity: 1, duration: 0.8, delay: 0.2, ease: 'power2.out' });

  /* Hero headline words */
  gsap.to('.hw', {
    y: '0%',
    duration: 1.1, stagger: 0.06,
    delay: 0.4, ease: 'power4.out'
  });

  /* Hero logo (right column) */
  gsap.to('.hero__logo-display', { opacity: 1, duration: 1.2, delay: 0.9, ease: 'power2.out' });
  gsap.from('.hero__logo-display', { scale: 0.92, y: 20, duration: 1.4, delay: 0.9, ease: 'power3.out' });

  /* Hero sub, ctas, stats */
  gsap.to('.hero__sub',   { opacity: 1, y: 0, duration: 0.9, delay: 1.1, ease: 'power3.out' });
  gsap.from('.hero__sub', { y: 24, duration: 0.9, delay: 1.1, ease: 'power3.out' });
  gsap.to('.hero__ctas',  { opacity: 1, y: 0, duration: 0.9, delay: 1.25, ease: 'power3.out' });
  gsap.from('.hero__ctas',{ y: 20, duration: 0.9, delay: 1.25, ease: 'power3.out' });
  gsap.to('.hero__stats', { opacity: 1, duration: 0.8, delay: 1.4, ease: 'power2.out' });

  /* Hero screenshot cards stagger */
  gsap.to('.shot', {
    opacity: 1,
    y: (i) => [0, 0, 0][i] + 'px',
    duration: 1.0, stagger: 0.12,
    delay: 0.7, ease: 'power3.out',
    clearProps: 'transform'
  });

  /* ── Work intro ── */
  const wi = { scrollTrigger: { trigger: '.work-intro', start: 'top 78%' } };
  gsap.from('.wi-eye',     { ...wi, opacity: 0, y: 16, duration: 0.7 });
  gsap.from('.wi-heading', { ...wi, opacity: 0, y: 30, duration: 0.9, delay: 0.08 });
  gsap.from('.wi-right p', { ...wi, opacity: 0, y: 22, duration: 0.9, delay: 0.18 });

  /* ── Project sections ── */
  /* AVAN */
  setupProj('#avan', '#avan-panel', '#avan-img', 'left');

  /* AVAN'BNB */
  setupProj('#avanbnb', '#avanbnb-panel', '#avanbnb-img', 'right');

  gsap.from('#bnb-float', {
    scrollTrigger: { trigger: '#avanbnb', start: 'top 60%' },
    opacity: 0, scale: 0.88, rotate: 8,
    duration: 0.9, delay: 0.7, ease: 'power3.out'
  });

  /* COTORS */
  gsap.from('.cinematic-img img', {
    scrollTrigger: { trigger: '#cotors', start: 'top bottom', end: 'bottom top', scrub: 1 },
    y: '15%', ease: 'none'
  });

  gsap.from('.cinematic-panel', {
    scrollTrigger: { trigger: '#cotors', start: 'top 72%' },
    x: 80, opacity: 0, duration: 1.0, ease: 'power3.out'
  });

  animatePanelText('.cinematic-panel', '#cotors');

  /* OPEX */
  setupProj('#opex', '#opex-panel', '#opex-img', 'left');

  gsap.from('#opex-float', {
    scrollTrigger: { trigger: '#opex', start: 'top 60%' },
    opacity: 0, scale: 0.88, rotate: -8,
    duration: 0.9, delay: 0.7, ease: 'power3.out'
  });

  /* ── Terranile heading ── */
  gsap.from('.t-name', {
    scrollTrigger: { trigger: '.terranile-sec', start: 'top 72%' },
    opacity: 0, y: 60, duration: 1.1, ease: 'power3.out'
  });
  gsap.from('.t-tagline', {
    scrollTrigger: { trigger: '.terranile-sec', start: 'top 68%' },
    opacity: 0, y: 24, duration: 0.9, delay: 0.1, ease: 'power3.out'
  });

  /* ── Story row ── */
  gsap.from('.t-illus-wrap', {
    scrollTrigger: { trigger: '.t-story-row', start: 'top 78%' },
    opacity: 0, x: -50, duration: 1.0, ease: 'power3.out'
  });
  gsap.from('.t-story-text', {
    scrollTrigger: { trigger: '.t-story-row', start: 'top 75%' },
    opacity: 0, x: 50, duration: 1.0, delay: 0.1, ease: 'power3.out'
  });

  /* ── Game zone entrance ── */
  gsap.from('.t-game-hdr', {
    scrollTrigger: { trigger: '.t-game-zone', start: 'top 78%' },
    opacity: 0, y: 30, duration: 0.8, ease: 'power3.out'
  });
  gsap.from('.t-arena', {
    scrollTrigger: { trigger: '.t-game-zone', start: 'top 72%' },
    opacity: 0, y: 40, duration: 1.0, delay: 0.12, ease: 'power3.out'
  });

  /* ── Stats ── */
  gsap.from('.t-stats', {
    scrollTrigger: { trigger: '.t-stats', start: 'top 85%' },
    opacity: 0, y: 28, duration: 0.9, ease: 'power3.out'
  });

  /* ── NDA ── */
  gsap.from('.nda-num', {
    scrollTrigger: { trigger: '.nda', start: 'top 72%' },
    opacity: 0, y: 50, duration: 1.0, ease: 'power3.out'
  });

  gsap.from('.nda-heading', {
    scrollTrigger: { trigger: '.nda', start: 'top 68%' },
    opacity: 0, y: 30, duration: 0.9, delay: 0.1, ease: 'power3.out'
  });

  gsap.from(['.nda-body', '.nda-tags', '.nda-btn'], {
    scrollTrigger: { trigger: '.nda', start: 'top 64%' },
    opacity: 0, y: 24, duration: 0.8, stagger: 0.1, delay: 0.2, ease: 'power3.out'
  });

  /* NDA count-up */
  ScrollTrigger.create({
    trigger: '.nda', start: 'top 70%', once: true,
    onEnter: () => {
      const el = document.getElementById('nda-count');
      if (!el) return;
      let n = 0;
      const tick = () => { el.textContent = (++n) + '+'; if (n < 12) setTimeout(tick, 70); };
      tick();
    }
  });

  /* ── Footer ── */
  gsap.from('.footer', {
    scrollTrigger: { trigger: '.footer', start: 'top 88%' },
    opacity: 0, y: 28, duration: 0.9, ease: 'power3.out'
  });

  /* ─────────────────────────────────────── */

  /* Helper: panel slides in + image reveals */
  function setupProj(sectionSel, panelSel, imgSel, panelSide) {
    const section = document.querySelector(sectionSel);
    const panel   = document.querySelector(panelSel);
    const imgWrap = document.querySelector(imgSel);
    if (!section || !panel || !imgWrap) return;

    const fromX = panelSide === 'left' ? -80 : 80;
    const imgFromX = panelSide === 'left' ? 40 : -40;

    // Panel slides in
    gsap.from(panel, {
      scrollTrigger: { trigger: section, start: 'top 72%' },
      x: fromX, opacity: 0, duration: 1.0, ease: 'power3.out'
    });

    // Image zooms in from slight scale
    const mainImg = imgWrap.querySelector('.img-main, img:not(.img-float img)');
    if (mainImg) {
      gsap.from(mainImg, {
        scrollTrigger: { trigger: section, start: 'top 72%' },
        scale: 1.06, duration: 1.2, delay: 0.1, ease: 'power3.out'
      });
    }

    // Text inside panel staggers
    animatePanelText(panelSel, sectionSel);
  }

  function animatePanelText(panelSel, sectionSel) {
    const section = document.querySelector(sectionSel);
    const panel   = document.querySelector(panelSel);
    if (!section || !panel) return;

    const items = [
      panel.querySelector('.proj__meta'),
      panel.querySelector('.proj__name'),
      panel.querySelector('.proj__tagline'),
      panel.querySelector('.proj__desc'),
      panel.querySelector('.proj__tags'),
      panel.querySelector('.proj__btn'),
    ].filter(Boolean);

    gsap.from(items, {
      scrollTrigger: { trigger: section, start: 'top 65%' },
      opacity: 0, y: 28,
      duration: 0.8, stagger: 0.09, delay: 0.25,
      ease: 'power3.out'
    });
  }
});

/* ════════════════════════════════════════════
   ECOSYSTEM BUILDER MINI-GAME
   ════════════════════════════════════════════ */
(function () {
  const PRODUCTS = [
    { id: 'tgb-avan',    angle: 270, lineId: 'tgconn-avan'    },
    { id: 'tgb-avanbnb', angle: 0,   lineId: 'tgconn-avanbnb' },
    { id: 'tgb-cotors',  angle: 90,  lineId: 'tgconn-cotors'  },
    { id: 'tgb-opex',    angle: 180, lineId: 'tgconn-opex'    },
  ];

  // Initial scatter [left%, top%] of arena
  const SCATTER = [
    [0.07, 0.08],
    [0.76, 0.08],
    [0.76, 0.70],
    [0.07, 0.70],
  ];

  let launched = 0;

  function getBubbleSize() {
    return window.innerWidth < 640 ? 64 : 82;
  }

  function init() {
    const arena = document.getElementById('t-arena');
    if (!arena) return;

    const AW = arena.clientWidth;
    const AH = arena.clientHeight;
    const bSize = getBubbleSize();
    const orbitR = Math.min(AW, AH) * 0.35;

    // Update SVG orbit ring
    const ring = document.getElementById('tg-orbit-ring');
    if (ring) {
      ring.setAttribute('cx', AW / 2);
      ring.setAttribute('cy', AH / 2);
      ring.setAttribute('r',  orbitR);
    }

    // Position bubbles + bind click
    PRODUCTS.forEach((p, i) => {
      const el = document.getElementById(p.id);
      if (!el) return;
      const initL = AW * SCATTER[i][0];
      const initT = AH * SCATTER[i][1];
      el._initL = initL;
      el._initT = initT;
      el._orbitR = orbitR;
      el._bSize  = bSize;
      el.style.left = initL + 'px';
      el.style.top  = initT + 'px';
      el.removeEventListener('click', el._handler); // prevent double-bind
      el._handler = () => launchProduct(p, el, AW, AH);
      el.addEventListener('click', el._handler);
    });
  }

  function orbitPos(angle, cx, cy, r, bSize) {
    const rad = ((angle - 90) * Math.PI) / 180;
    return {
      l: cx + Math.cos(rad) * r - bSize / 2,
      t: cy + Math.sin(rad) * r - bSize / 2,
    };
  }

  function launchProduct(prod, el, AW, AH) {
    if (el.classList.contains('launched')) return;
    el.classList.add('launched');
    launched++;

    const bSize  = el._bSize  || getBubbleSize();
    const orbitR = el._orbitR || Math.min(AW, AH) * 0.35;
    const cx = AW / 2, cy = AH / 2;
    const pos = orbitPos(prod.angle, cx, cy, orbitR, bSize);

    // Fly to orbit
    gsap.to(el, { left: pos.l, top: pos.t, scale: 0.82, duration: 0.85, ease: 'back.out(1.5)' });

    // Pulse hub
    gsap.fromTo('#tg-hub',
      { scale: 1 },
      { scale: 1.14, duration: 0.22, yoyo: true, repeat: 1, ease: 'back.out(2)' }
    );

    // Draw connection line
    const line = document.getElementById(prod.lineId);
    if (line) {
      line.setAttribute('x1', cx);
      line.setAttribute('y1', cy);
      line.setAttribute('x2', pos.l + bSize / 2);
      line.setAttribute('y2', pos.t + bSize / 2);
      line.classList.add('active');
    }

    // Update counter + progress bar
    const countEl = document.getElementById('t-prog-count');
    const barEl   = document.getElementById('t-prog-bar');
    if (countEl) countEl.textContent = launched;
    if (barEl)   barEl.style.width   = (launched / 4 * 100) + '%';

    if (launched >= 4) setTimeout(triggerWin, 700);
  }

  function triggerWin() {
    const win = document.getElementById('tg-win');
    if (win) win.classList.add('show');
    spawnConfetti();
  }

  function resetGame() {
    launched = 0;
    const countEl = document.getElementById('t-prog-count');
    const barEl   = document.getElementById('t-prog-bar');
    const win     = document.getElementById('tg-win');
    if (countEl) countEl.textContent = '0';
    if (barEl)   barEl.style.width   = '0%';
    if (win)     win.classList.remove('show');

    document.querySelectorAll('.tg-conn').forEach(l => l.classList.remove('active'));

    PRODUCTS.forEach(p => {
      const el = document.getElementById(p.id);
      if (!el) return;
      el.classList.remove('launched');
      gsap.to(el, { left: el._initL, top: el._initT, scale: 1, duration: 0.8, ease: 'back.out(1.3)' });
    });
  }

  function spawnConfetti() {
    const canvas = document.getElementById('tg-confetti');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = (canvas.width  = canvas.offsetWidth);
    const H = (canvas.height = canvas.offsetHeight);
    const COLORS = ['#0044FF','#F59E0B','#39FF14','#7B2FFF','#FF6B6B','#FFFFFF'];

    const pieces = Array.from({ length: 120 }, () => ({
      x:    W * 0.2 + Math.random() * W * 0.6,
      y:    H * 0.2 + Math.random() * H * 0.3,
      size: 4 + Math.random() * 9,
      col:  COLORS[~~(Math.random() * COLORS.length)],
      vx:   (Math.random() - 0.5) * 9,
      vy:   (Math.random() - 2.2) * 5,
      rot:  Math.random() * 360,
      rotV: (Math.random() - 0.5) * 14,
      fade: 1,
    }));

    (function draw() {
      ctx.clearRect(0, 0, W, H);
      let alive = false;
      pieces.forEach(p => {
        if (p.fade <= 0) return;
        alive = true;
        p.x += p.vx; p.y += p.vy;
        p.vy += 0.2; p.rot += p.rotV;
        if (p.y > H * 0.62) p.fade -= 0.025;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.globalAlpha = Math.max(0, p.fade);
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      });
      if (alive) requestAnimationFrame(draw);
      else ctx.clearRect(0, 0, W, H);
    })();
  }

  // Boot on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  function boot() {
    init();
    const resetBtn = document.getElementById('tgw-reset');
    if (resetBtn) resetBtn.addEventListener('click', resetGame);
    // Re-init on resize so orbit radius + positions stay correct
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => { launched = 0; init(); }, 250);
    });
  }
})();
