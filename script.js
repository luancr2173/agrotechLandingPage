/* =============================================
   AGROTECH MANAGER — script.js
   ============================================= */

/* ---------- NAVBAR SCROLL ---------- */
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 40) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

/* ---------- HAMBURGER MENU ---------- */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('open');
  });
});

/* ---------- SMOOTH SCROLL ---------- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 80;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ---------- FADE-IN ON SCROLL (Intersection Observer) ---------- */
const fadeEls = document.querySelectorAll('.fade-in');

const fadeObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      const siblings = [...entry.target.parentElement.querySelectorAll('.fade-in')];
      const index    = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, index * 100);
      fadeObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

fadeEls.forEach(el => fadeObserver.observe(el));

/* ---------- COUNTER ANIMATION ---------- */
function formatNumber(val, target) {
  if (target >= 1000000) {
    return (val / 1000000).toFixed(1).replace('.', ',') + ' Mi';
  }
  if (target >= 1000) {
    return val.toLocaleString('pt-BR');
  }
  return Math.floor(val).toString();
}

const counters = document.querySelectorAll('.number-value[data-target]');

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const el     = entry.target;
    const target = parseFloat(el.getAttribute('data-target'));
    const duration = 1800;
    const start    = performance.now();

    function update(now) {
      const elapsed  = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = eased * target;

      el.textContent = formatNumber(current, target);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = formatNumber(target, target);
      }
    }

    requestAnimationFrame(update);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.4 });

counters.forEach(el => counterObserver.observe(el));

/* ---------- PARTICLES ---------- */
const particlesContainer = document.getElementById('particles');

if (particlesContainer) {
  const count = 40;

  for (let i = 0; i < count; i++) {
    const dot = document.createElement('div');
    dot.className = 'particle';

    const size = Math.random() * 3 + 2;
    dot.style.cssText = `
      width:  ${size}px;
      height: ${size}px;
      top:    ${Math.random() * 100}%;
      left:   ${Math.random() * 100}%;
      --duration: ${Math.random() * 5 + 3}s;
      --delay:    ${Math.random() * 6}s;
    `;

    particlesContainer.appendChild(dot);
  }
}

/* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + entry.target.id) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* ---------- RIPPLE EFFECT ON BUTTONS ---------- */
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const rect   = this.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const ripple = document.createElement('span');

    ripple.style.cssText = `
      position: absolute;
      border-radius: 50%;
      background: rgba(255,255,255,0.25);
      transform: scale(0);
      animation: rippleAnim 0.55s linear;
      pointer-events: none;
      width: 120px; height: 120px;
      left: ${x - 60}px;
      top:  ${y - 60}px;
    `;

    this.style.position = 'relative';
    this.style.overflow = 'hidden';
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

/* Ripple keyframe injetado via JS */
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
  @keyframes rippleAnim {
    to { transform: scale(3); opacity: 0; }
  }
  .nav-link.active {
    color: var(--cream) !important;
  }
  .nav-link.active::after {
    transform: scaleX(1) !important;
  }
`;
document.head.appendChild(rippleStyle);

/* ---------- MOCKUP LIVE CLOCK ---------- */
const mockupTitle = document.querySelector('.mockup-title');

if (mockupTitle) {
  function updateClock() {
    const now  = new Date();
    const h    = String(now.getHours()).padStart(2, '0');
    const m    = String(now.getMinutes()).padStart(2, '0');
    mockupTitle.textContent = `Dashboard · ${h}:${m}`;
  }
  updateClock();
  setInterval(updateClock, 60000);
}

/* ---------- MOCKUP AI CARD ROTATION ---------- */
const aiMessages = [
  'AgroAssist sugere abate do Lote 3 em 12 dias',
  'Vacina antiaftosa pendente para 3 animais',
  'GMD do Lote 1 acima da média — ótimo desempenho!',
  'Dieta atual tem custo 8% menor que a anterior',
  'Peso médio do Lote 2: 420 kg — próximo do ideal',
];

const aiText = document.querySelector('.mockup-ai-text');
let aiIndex  = 0;

if (aiText) {
  setInterval(() => {
    aiIndex = (aiIndex + 1) % aiMessages.length;
    aiText.style.opacity = '0';
    aiText.style.transition = 'opacity 0.4s';
    setTimeout(() => {
      aiText.textContent    = aiMessages[aiIndex];
      aiText.style.opacity  = '1';
    }, 400);
  }, 3500);
}