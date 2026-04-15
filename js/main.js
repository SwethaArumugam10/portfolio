/* ============================================
   SWETHA ARUMUGAM — PORTFOLIO JS
   ============================================ */
'use strict';

// ── Loader ──────────────────────────────────
const loader   = document.getElementById('loader');
const progress = document.getElementById('loaderProgress');
document.body.classList.add('loading');

window.addEventListener('DOMContentLoaded', () => {
  progress.style.width = '100%';
  setTimeout(() => {
    loader.classList.add('gone');
    document.body.classList.remove('loading');
    boot();
  }, 1900);
});

// ── Custom Cursor ────────────────────────────
const cur  = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px'; cur.style.top = my + 'px';
});
(function follow() {
  rx += (mx - rx) * 0.13; ry += (my - ry) * 0.13;
  ring.style.left = rx + 'px'; ring.style.top = ry + 'px';
  requestAnimationFrame(follow);
})();

// ── Header scroll ────────────────────────────
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Mobile Nav ───────────────────────────────
const ham  = document.getElementById('hamburger');
const menu = document.getElementById('navMenu');
ham.addEventListener('click', () => {
  ham.classList.toggle('open');
  menu.classList.toggle('open');
  document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
});
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  ham.classList.remove('open');
  menu.classList.remove('open');
  document.body.style.overflow = '';
}));

// ── Typed Role Effect ────────────────────────
const ROLES = [
  'Full Stack Developer',
  'MERN Stack Engineer',
  'React & Node.js Expert',
  'AI Integration Specialist',
  'Fintech Platform Builder',
];
const typedEl = document.getElementById('typedRole');
let ri = 0, ci = 0, deleting = false;
function type() {
  const role = ROLES[ri];
  if (!deleting) {
    typedEl.textContent = role.slice(0, ++ci);
    if (ci === role.length) { deleting = true; setTimeout(type, 1600); return; }
  } else {
    typedEl.textContent = role.slice(0, --ci);
    if (ci === 0) { deleting = false; ri = (ri + 1) % ROLES.length; }
  }
  setTimeout(type, deleting ? 45 : 85);
}
type();

// ── Hero Canvas ──────────────────────────────
function initCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, pts = [];

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Pt {
    constructor() { this.reset(); }
    reset() {
      this.x  = Math.random() * W;
      this.y  = Math.random() * H;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.r  = Math.random() * 1.5 + 0.4;
      this.a  = Math.random() * 0.35 + 0.08;
    }
    tick() {
      this.x += this.vx; this.y += this.vy;
      if (this.x < 0 || this.x > W) this.vx *= -1;
      if (this.y < 0 || this.y > H) this.vy *= -1;
    }
    draw() {
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI*2);
      ctx.fillStyle = `rgba(255,107,107,${this.a})`; ctx.fill();
    }
  }

  for (let i = 0; i < 70; i++) pts.push(new Pt());

  function lines() {
    for (let i = 0; i < pts.length; i++) {
      for (let j = i+1; j < pts.length; j++) {
        const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
        if (d < 110) {
          ctx.beginPath();
          ctx.moveTo(pts[i].x, pts[i].y);
          ctx.lineTo(pts[j].x, pts[j].y);
          ctx.strokeStyle = `rgba(255,107,107,${0.07*(1-d/110)})`;
          ctx.lineWidth = 0.4; ctx.stroke();
        }
      }
    }
  }
  (function loop() {
    ctx.clearRect(0,0,W,H);
    pts.forEach(p => { p.tick(); p.draw(); });
    lines();
    requestAnimationFrame(loop);
  })();
}

// ── Scroll Reveal ────────────────────────────
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = +e.target.dataset.delay || 0;
        setTimeout(() => e.target.classList.add('in'), delay);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
  els.forEach((el, i) => {
    if (!el.dataset.delay) {
      const parent = el.parentElement;
      const siblings = [...parent.children].filter(c => c.classList.contains('reveal'));
      el.dataset.delay = siblings.indexOf(el) * 90;
    }
    obs.observe(el);
  });
}

// ── Counter Animation ─────────────────────────
function initCounters() {
  const els = document.querySelectorAll('.count[data-count]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const end = +e.target.dataset.count;
        const dur = 1600;
        const t0  = performance.now();
        (function frame(now) {
          const p = Math.min((now - t0) / dur, 1);
          const ease = 1 - Math.pow(1-p, 3);
          e.target.textContent = Math.round(end * ease);
          if (p < 1) requestAnimationFrame(frame);
        })(t0);
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.5 });
  els.forEach(el => obs.observe(el));
}

// ── Smooth Scroll ─────────────────────────────
function initScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) {
        e.preventDefault();
        const off = header.offsetHeight + 16;
        window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - off, behavior: 'smooth' });
      }
    });
  });
}

// ── Contact Form ──────────────────────────────
function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn  = form.querySelector('.btn');
    const txt  = form.querySelector('.btn-txt');
    const arr  = form.querySelector('.btn-arr');
    btn.disabled = true; txt.textContent = 'Sending…'; arr.textContent = '⏳';
    setTimeout(() => {
      txt.textContent = 'Message Sent!'; arr.textContent = '✓';
      btn.style.background = 'linear-gradient(135deg,#28c840,#1fab33)';
      form.reset();
      setTimeout(() => {
        txt.textContent = 'Send Message'; arr.textContent = '→';
        btn.style.background = ''; btn.disabled = false;
      }, 3000);
    }, 1400);
  });
}

// ── Active nav highlight ──────────────────────
function initActiveNav() {
  const secs   = document.querySelectorAll('section[id]');
  const links  = document.querySelectorAll('.nav-link');
  const obs    = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        links.forEach(l => {
          l.style.color = l.getAttribute('href') === '#' + en.target.id ? '#ff6b6b' : '';
        });
      }
    });
  }, { threshold: 0.4 });
  secs.forEach(s => obs.observe(s));
}

// ── Boot ──────────────────────────────────────
function boot() {
  initCanvas();
  initReveal();
  initCounters();
  initScroll();
  initForm();
  initActiveNav();
}
