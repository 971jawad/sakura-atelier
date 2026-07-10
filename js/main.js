/* SAKURA — petals, reveals, and one knowing cat. */

(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- scroll reveals ---------- */

  const revealables = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('shown');
          io.unobserve(e.target);
        }
      }
    }, { threshold: 0.2 });
    revealables.forEach((el) => io.observe(el));
  } else {
    revealables.forEach((el) => el.classList.add('shown'));
  }

  /* ---------- gentle parallax on framed panels ---------- */

  const panels = document.querySelectorAll('[data-parallax]');
  if (!reduceMotion && panels.length) {
    let ticking = false;
    const drift = () => {
      const vh = window.innerHeight;
      panels.forEach((p) => {
        const r = p.getBoundingClientRect();
        const t = (r.top + r.height / 2 - vh / 2) / vh; // -0.5 .. 0.5-ish
        p.style.transform = `translateY(${t * -26}px)`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { requestAnimationFrame(drift); ticking = true; }
    }, { passive: true });
    drift();
  }

  /* ---------- begin again ---------- */

  const beginAgain = document.querySelector('.begin-again');
  if (beginAgain) {
    beginAgain.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ---------- petal engine ---------- */

  const canvas = document.getElementById('petals');
  const ctx = canvas.getContext('2d');
  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  let W = 0;
  let H = 0;

  const resize = () => {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * DPR;
    canvas.height = H * DPR;
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const PINKS = ['#e8a7b8', '#d77f95', '#efc3cf', '#dd93a8'];
  const MAX = reduceMotion ? 0 : 90;
  const petals = [];

  // over the dark finale the petals dim — track it cheaply
  const finale = document.querySelector('.finale');
  let overNight = false;
  if ('IntersectionObserver' in window && finale) {
    new IntersectionObserver((e) => { overNight = e[0].isIntersecting; }, { threshold: 0.4 })
      .observe(finale);
  }

  class Petal {
    constructor(burstX, burstY) { this.reset(burstX, burstY); }
    reset(burstX, burstY) {
      if (burstX !== undefined) {
        this.x = burstX + (Math.random() - 0.5) * 80;
        this.y = burstY + (Math.random() - 0.5) * 40;
        this.vy = 0.6 + Math.random() * 1.4;
        this.vx = (Math.random() - 0.5) * 2.4;
      } else {
        this.x = Math.random() * W;
        this.y = -20 - Math.random() * H;
        this.vy = 0.35 + Math.random() * 0.9;
        this.vx = 0.2 + Math.random() * 0.5;
      }
      this.size = 4 + Math.random() * 5;
      this.color = PINKS[(Math.random() * PINKS.length) | 0];
      this.angle = Math.random() * Math.PI * 2;
      this.spin = (Math.random() - 0.5) * 0.04;
      this.swayPhase = Math.random() * Math.PI * 2;
      this.swaySpeed = 0.008 + Math.random() * 0.012;
      this.swayAmp = 0.4 + Math.random() * 0.9;
    }
    step(gust) {
      this.swayPhase += this.swaySpeed;
      this.x += this.vx + Math.sin(this.swayPhase) * this.swayAmp + gust;
      this.y += this.vy;
      this.angle += this.spin;
      if (this.y > H + 24 || this.x > W + 40) this.reset();
      if (this.x < -40) this.x = W + 20;
    }
    draw() {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.globalAlpha = overNight ? 0.35 : 0.85;
      ctx.fillStyle = this.color;
      // petal: teardrop via two quadratic curves
      const s = this.size;
      ctx.beginPath();
      ctx.moveTo(0, -s);
      ctx.quadraticCurveTo(s * 0.9, -s * 0.2, 0, s);
      ctx.quadraticCurveTo(-s * 0.9, -s * 0.2, 0, -s);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < MAX; i++) petals.push(new Petal());

  let gust = 0;

  // wind gust when the wind section enters view
  const windSection = document.querySelector('.wind');
  if ('IntersectionObserver' in window && windSection && !reduceMotion) {
    new IntersectionObserver((e) => {
      if (e[0].isIntersecting) gust = 3.5;
    }, { threshold: 0.35 }).observe(windSection);
  }

  /* cat interaction: burst of petals + a nudge */
  const cat = document.getElementById('cat');
  if (cat) {
    const burst = () => {
      cat.classList.remove('nudge');
      void cat.getBoundingClientRect(); // restart animation
      cat.classList.add('nudge');
      const r = cat.getBoundingClientRect();
      for (let i = 0; i < 26; i++) {
        const p = new Petal(r.left + r.width / 2, r.top);
        petals.push(p);
      }
      while (petals.length > MAX + 80) petals.shift();
    };
    cat.addEventListener('click', burst);
    cat.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); burst(); }
    });
  }

  /* ---------- loop ---------- */

  let running = !reduceMotion;

  const frame = () => {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    gust *= 0.985; // gusts decay
    for (const p of petals) { p.step(gust); p.draw(); }
    requestAnimationFrame(frame);
  };
  if (running) requestAnimationFrame(frame);

  document.addEventListener('visibilitychange', () => {
    const shouldRun = !document.hidden && !reduceMotion;
    if (shouldRun && !running) { running = true; requestAnimationFrame(frame); }
    else if (!shouldRun) { running = false; }
  });
})();
