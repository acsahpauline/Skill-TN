// ============================================================
//  cursor.js — Ambient cursor glow for SkillTN
//  Drop this file alongside your HTML pages and add:
//  <script src="cursor.js"></script>  before </body>
// ============================================================

(function () {
  // ── Glow blob ──────────────────────────────────────────────
  const blob = document.createElement('div');
  blob.id = 'sktn-cursor-glow';
  Object.assign(blob.style, {
    position:      'fixed',
    top:           '0',
    left:          '0',
    width:         '520px',
    height:        '520px',
    borderRadius:  '50%',
    pointerEvents: 'none',
    zIndex:        '9998',
    transform:     'translate(-50%, -50%)',
    transition:    'opacity 0.4s ease',
    opacity:       '0',
    background:    buildGradient(),
    filter:        'blur(72px)',
    mixBlendMode:  'normal',
  });
  document.body.appendChild(blob);

  // ── Trail dots ─────────────────────────────────────────────
  const TRAIL = 7;
  const dots  = Array.from({ length: TRAIL }, (_, i) => {
    const d = document.createElement('div');
    Object.assign(d.style, {
      position:      'fixed',
      top:           '0',
      left:          '0',
      width:         (10 - i) + 'px',
      height:        (10 - i) + 'px',
      borderRadius:  '50%',
      pointerEvents: 'none',
      zIndex:        '9997',
      transform:     'translate(-50%, -50%)',
      opacity:       (0.55 - i * 0.07).toFixed(2),
      transition:    'opacity 0.3s',
      background:    getComputedStyle(document.documentElement)
                       .getPropertyValue('--accent').trim() || '#1A4D6B',
    });
    document.body.appendChild(d);
    return { el: d, x: -200, y: -200 };
  });

  // ── State ──────────────────────────────────────────────────
  let mx = -500, my = -500;
  let bx = -500, by = -500;
  let entered = false;
  const positions = Array(TRAIL).fill(null).map(() => ({ x: -500, y: -500 }));

  // ── Read CSS accent colors ──────────────────────────────────
  function getAccent() {
    const s = getComputedStyle(document.documentElement);
    const a1 = s.getPropertyValue('--accent').trim()  || '#1A4D6B';
    const a2 = s.getPropertyValue('--accent2').trim() || '#C05C2E';
    return { a1, a2 };
  }

  function buildGradient() {
    const { a1, a2 } = getAccent();
    return `radial-gradient(circle, ${hexAlpha(a1, 0.18)} 0%, ${hexAlpha(a2, 0.10)} 45%, transparent 70%)`;
  }

  function hexAlpha(hex, alpha) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }

  // ── Mouse events ───────────────────────────────────────────
  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    if (!entered) {
      entered = true;
      blob.style.opacity = '1';
      dots.forEach(d => { d.el.style.opacity = d.el.style.opacity; });
    }
  });

  document.addEventListener('mouseleave', () => {
    entered = false;
    blob.style.opacity = '0';
    dots.forEach(d => { d.el.style.opacity = '0'; });
  });

  // ── Click ripple ───────────────────────────────────────────
  document.addEventListener('click', e => {
    const ripple = document.createElement('div');
    const { a1 }  = getAccent();
    Object.assign(ripple.style, {
      position:      'fixed',
      left:          e.clientX + 'px',
      top:           e.clientY + 'px',
      width:         '6px',
      height:        '6px',
      borderRadius:  '50%',
      pointerEvents: 'none',
      zIndex:        '9999',
      transform:     'translate(-50%, -50%) scale(1)',
      background:    'transparent',
      border:        `1.5px solid ${hexAlpha(a1, 0.6)}`,
      transition:    'transform 0.55s cubic-bezier(0.16,1,0.3,1), opacity 0.55s ease',
      opacity:       '0.9',
    });
    document.body.appendChild(ripple);
    requestAnimationFrame(() => {
      ripple.style.transform = 'translate(-50%, -50%) scale(18)';
      ripple.style.opacity   = '0';
    });
    setTimeout(() => ripple.remove(), 600);
  });

  // ── Animation loop ─────────────────────────────────────────
  const LERP_BLOB  = 0.072;
  const LERP_TRAIL = 0.28;

  function lerp(a, b, t) { return a + (b - a) * t; }

  let themeCache = null;
  function maybeRefreshTheme() {
    const theme = document.documentElement.getAttribute('data-theme');
    if (theme !== themeCache) {
      themeCache = theme;
      blob.style.background = buildGradient();
      const { a1 } = getAccent();
      dots.forEach(d => { d.el.style.background = a1; });
    }
  }

  let frame = 0;
  function tick() {
    if (++frame % 30 === 0) maybeRefreshTheme();

    // Lazy blob follows far behind
    bx = lerp(bx, mx, LERP_BLOB);
    by = lerp(by, my, LERP_BLOB);
    blob.style.left = bx + 'px';
    blob.style.top  = by + 'px';

    // Trail chain: each dot follows the one ahead
    positions[0].x = lerp(positions[0].x, mx, LERP_TRAIL);
    positions[0].y = lerp(positions[0].y, my, LERP_TRAIL);
    for (let i = 1; i < TRAIL; i++) {
      positions[i].x = lerp(positions[i].x, positions[i - 1].x, LERP_TRAIL);
      positions[i].y = lerp(positions[i].y, positions[i - 1].y, LERP_TRAIL);
    }
    dots.forEach((d, i) => {
      d.el.style.left = positions[i].x + 'px';
      d.el.style.top  = positions[i].y + 'px';
    });

    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
