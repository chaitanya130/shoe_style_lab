/* ============================================
   AURA — Luxury Footwear Experience
   Cinematic Animation Engine
   ============================================ */

(function () {
  'use strict';

  // ── GSAP Registration ──────────────────────────────────────────
  gsap.registerPlugin(ScrollTrigger, CustomEase);

  CustomEase.create('luxury', '0.25, 0.1, 0.1, 1');
  CustomEase.create('cinematic', '0.76, 0, 0.24, 1');
  CustomEase.create('float', '0.45, 0.05, 0.55, 0.95');

  // ── Lenis Smooth Scroll ────────────────────────────────────────
  let lenis;
  function initLenis() {
    lenis = new Lenis({
      duration: 1.6,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // ── Custom Cursor ──────────────────────────────────────────────
  function initCursor() {
    const cursor = document.getElementById('cursor');
    const dot = document.getElementById('cursor-dot');
    let mx = 0, my = 0, cx = 0, cy = 0;

    document.addEventListener('mousemove', (e) => {
      mx = e.clientX; my = e.clientY;
      gsap.to(dot, { x: mx, y: my, duration: 0.08 });
    });

    (function animateCursor() {
      cx += (mx - cx) * 0.12;
      cy += (my - cy) * 0.12;
      gsap.set(cursor, { x: cx, y: cy });
      requestAnimationFrame(animateCursor);
    })();

    document.querySelectorAll('a, button, .col-item, .nav-cta').forEach(el => {
      el.addEventListener('mouseenter', () => {
        gsap.to(cursor, { scale: 2.2, duration: 0.3, ease: 'luxury' });
        gsap.to(dot, { scale: 0, duration: 0.2 });
      });
      el.addEventListener('mouseleave', () => {
        gsap.to(cursor, { scale: 1, duration: 0.3, ease: 'luxury' });
        gsap.to(dot, { scale: 1, duration: 0.2 });
      });
    });
  }

  // ── Loader ─────────────────────────────────────────────────────
  function initLoader() {
    const loader = document.getElementById('loader');
    const fill = document.getElementById('loader-fill');
    const nav = document.getElementById('nav');
    let progress = 0;

    const interval = setInterval(() => {
      progress += Math.random() * 18 + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => exitLoader(), 400);
      }
      gsap.to(fill, { width: progress + '%', duration: 0.3, ease: 'power2.out' });
    }, 120);

    function exitLoader() {
      gsap.to(loader, {
        opacity: 0,
        duration: 1.2,
        ease: 'power2.inOut',
        onComplete: () => {
          loader.style.display = 'none';
          revealHero();
        }
      });
    }

    function revealHero() {
      gsap.to(nav, { opacity: 1, y: 0, duration: 1, ease: 'luxury', delay: 0.2 });
      nav.classList.add('visible');

      gsap.to('#shoe-hero', { opacity: 1, duration: 1.4, ease: 'power2.out', delay: 0.4 });
      gsap.from('#shoe-hero', {
        y: 40,
        duration: 2,
        ease: 'power3.out',
        delay: 0.4
      });

      // Text reveals
      gsap.to('.hero-eyebrow', { opacity: 1, duration: 1, ease: 'luxury', delay: 1 });
      gsap.to('.hero-headline .line', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.18,
        ease: 'power3.out',
        delay: 1.1
      });
      gsap.to('.hero-sub', { opacity: 1, duration: 1, ease: 'luxury', delay: 1.7 });
      gsap.to('.hero-scroll-hint', { opacity: 1, duration: 1, ease: 'luxury', delay: 2 });
    }
  }

  // ── Floating Hero Shoe ─────────────────────────────────────────
  function initHeroFloat() {
    gsap.to('#shoe-hero', {
      y: -18,
      duration: 3.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
    gsap.to('#shoe-hero .shoe-wrap', {
      rotationZ: 1.2,
      duration: 4.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
    gsap.to('.shoe-shadow', {
      scaleX: 0.85,
      opacity: 0.5,
      duration: 3.5,
      ease: 'sine.inOut',
      yoyo: true,
      repeat: -1,
    });
  }

  // ── Particle Canvas (Hero) ─────────────────────────────────────
  function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H, particles = [];

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.r = Math.random() * 1.2 + 0.2;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = -Math.random() * 0.4 - 0.1;
        this.alpha = Math.random() * 0.5 + 0.1;
        this.life = 0;
        this.maxLife = Math.random() * 300 + 200;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.life++;
        const ratio = this.life / this.maxLife;
        this.currentAlpha = this.alpha * Math.sin(ratio * Math.PI);
        if (this.life >= this.maxLife) this.reset();
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = this.currentAlpha;
        ctx.fillStyle = `rgba(212, 168, 83, 1)`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    for (let i = 0; i < 80; i++) {
      const p = new Particle();
      p.life = Math.random() * p.maxLife; // stagger start
      particles.push(p);
    }

    function animate() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    }
    animate();
  }

  // ── Nav Scroll Behavior ────────────────────────────────────────
  function initNav() {
    const nav = document.getElementById('nav');
    ScrollTrigger.create({
      start: '80px top',
      onEnter: () => nav.classList.add('scrolled'),
      onLeaveBack: () => nav.classList.remove('scrolled'),
    });
  }

  // ── Section 2: Exploded View ───────────────────────────────────
  function initExploded() {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.exploded-section',
        start: 'top 60%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      }
    });

    tl.to('.part-outsole', { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, 0)
      .to('.part-midsole', { opacity: 0.85, y: -8, duration: 1, ease: 'power3.out' }, 0.15)
      .to('.part-upper', { opacity: 1, y: -22, duration: 1, ease: 'power3.out' }, 0.3)
      .to('.part-lining', { opacity: 0.7, y: -55, duration: 1, ease: 'power3.out' }, 0.45)
      .to('.part-laces', { opacity: 1, y: -80, duration: 1, ease: 'power3.out' }, 0.5)
      .to('.part-heel', { opacity: 0.9, y: -28, duration: 1, ease: 'power3.out' }, 0.35);

    // Floating animation on parts
    gsap.to('.part-outsole', { y: '+=5', duration: 4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to('.part-midsole', { y: '-=8', duration: 3.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.3 });
    gsap.to('.part-upper', { y: '-=10', duration: 4.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.6 });
    gsap.to('.part-lacing', { y: '-=12', duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.9 });
    gsap.to('.part-heel', { y: '-=8', duration: 4.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.4 });

    ScrollTrigger.create({
      trigger: '.exploded-section',
      start: 'top 50%',
      onEnter: () => {
        gsap.to('.explode-text .section-eyebrow', { opacity: 1, y: 0, duration: 1, ease: 'luxury' });
        gsap.to('.explode-text .section-headline', { opacity: 1, y: 0, duration: 1.2, ease: 'luxury', delay: 0.2 });
      }
    });
  }

  // ── Section 3: Craftsmanship ───────────────────────────────────
  function initCraft() {
    gsap.to('.craft-item', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.craft-grid',
        start: 'top 70%',
        toggleActions: 'play none none none',
      }
    });

    gsap.to('.craft-quote', {
      opacity: 1,
      y: 0,
      duration: 1.4,
      ease: 'luxury',
      scrollTrigger: {
        trigger: '.craft-headline-block',
        start: 'top 75%',
        toggleActions: 'play none none none',
      }
    });
  }

  // ── Section 4: Material Orbit ──────────────────────────────────
  function initMaterial() {
    ScrollTrigger.create({
      trigger: '.material-section',
      start: 'top 55%',
      onEnter: () => {
        gsap.to('.orbit-shoe', { opacity: 1, scale: 1, duration: 1.2, ease: 'back.out(1.2)' });
        gsap.to('.orbit-item', {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          ease: 'back.out(1.4)',
        });
      }
    });

    // Orbit rotation
    gsap.to('.material-orbit', {
      rotation: 360,
      duration: 50,
      ease: 'none',
      repeat: -1,
    });
    // Counter-rotate cards so text stays upright
    gsap.to('.mat-card', {
      rotation: -360,
      duration: 50,
      ease: 'none',
      repeat: -1,
    });

    // Material text reveal
    ScrollTrigger.create({
      trigger: '.material-section',
      start: 'top 40%',
      onEnter: () => {
        gsap.to('.material-text .section-eyebrow', { opacity: 1, y: 0, duration: 1, ease: 'luxury' });
        gsap.to('.material-text .section-headline', { opacity: 1, y: 0, duration: 1.2, ease: 'luxury', delay: 0.2 });
      }
    });
  }

  // ── Section 5: Motion Canvas + Streaks ────────────────────────
  function initMotionCanvas() {
    const canvas = document.getElementById('motion-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H;

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    let triggered = false;
    const rings = [];

    class Ring {
      constructor() {
        this.x = W * 0.5 + (Math.random() - 0.5) * 100;
        this.y = H * 0.52;
        this.r = Math.random() * 20 + 10;
        this.maxR = Math.random() * 300 + 100;
        this.alpha = 0.5;
        this.speed = Math.random() * 1.5 + 0.8;
      }
      update() {
        this.r += this.speed;
        this.alpha = (1 - this.r / this.maxR) * 0.15;
      }
      draw() {
        ctx.save();
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.strokeStyle = '#d4a853';
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.ellipse(this.x, this.y, this.r * 1.8, this.r * 0.4, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      done() { return this.r >= this.maxR; }
    }

    let lastRing = 0;
    function animate() {
      ctx.clearRect(0, 0, W, H);
      if (triggered) {
        const now = Date.now();
        if (now - lastRing > 600) {
          rings.push(new Ring());
          lastRing = now;
        }
      }
      for (let i = rings.length - 1; i >= 0; i--) {
        rings[i].update();
        rings[i].draw();
        if (rings[i].done()) rings.splice(i, 1);
      }
      requestAnimationFrame(animate);
    }
    animate();

    ScrollTrigger.create({
      trigger: '.motion-section',
      start: 'top 55%',
      onEnter: () => {
        triggered = true;
        gsap.to('.motion-shoe-wrap', { opacity: 1, duration: 1.2, ease: 'power2.out' });
        gsap.from('.motion-shoe-wrap', { x: -80, duration: 1.6, ease: 'power3.out' });

        // Motion streaks
        gsap.to('.streak', {
          opacity: 0.6,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          delay: 0.3,
        });
        gsap.to('.streak', {
          x: '20%',
          duration: 1.8,
          stagger: 0.1,
          ease: 'power2.inOut',
          delay: 0.5,
          repeat: -1,
          yoyo: true,
        });

        gsap.to('.motion-text .section-eyebrow', { opacity: 1, y: 0, duration: 1, ease: 'luxury', delay: 0.4 });
        gsap.to('.motion-text .section-headline', { opacity: 1, y: 0, duration: 1.2, ease: 'luxury', delay: 0.6 });
      },
      onLeave: () => { triggered = false; }
    });

    // Shoe rotation on scroll
    ScrollTrigger.create({
      trigger: '.motion-section',
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1.5,
      onUpdate: (self) => {
        gsap.set('.motion-shoe-wrap', {
          rotationY: self.progress * 15 - 5,
          skewX: self.progress * 3 - 1,
        });
      }
    });
  }

  // ── Section 6: Collection ──────────────────────────────────────
  function initCollection() {
    gsap.to('#col-1', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out',
      scrollTrigger: { trigger: '#col-1', start: 'top 80%', toggleActions: 'play none none none' }
    });
    gsap.to('#col-2', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.2,
      scrollTrigger: { trigger: '#col-2', start: 'top 80%', toggleActions: 'play none none none' }
    });
    gsap.to('#col-3', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.4,
      scrollTrigger: { trigger: '#col-3', start: 'top 80%', toggleActions: 'play none none none' }
    });

    // Subtle ambient float on collection shoes
    gsap.to('#col-1 .col-shoe', { y: -6, duration: 3.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
    gsap.to('#col-2 .col-shoe', { y: -10, duration: 4.2, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 0.5 });
    gsap.to('#col-3 .col-shoe', { y: -6, duration: 3.5, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1 });
  }

  // ── Footer Canvas (smoke particles) ───────────────────────────
  function initFooterCanvas() {
    const canvas = document.getElementById('footer-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W, H;

    function resize() {
      W = canvas.width = canvas.offsetWidth;
      H = canvas.height = canvas.offsetHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const smokes = [];
    class Smoke {
      constructor() { this.reset(); }
      reset() {
        this.x = W * 0.3 + Math.random() * W * 0.4;
        this.y = H * 0.7 + Math.random() * 60;
        this.r = Math.random() * 40 + 20;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = -Math.random() * 0.6 - 0.2;
        this.alpha = Math.random() * 0.06 + 0.01;
        this.life = 0;
        this.maxLife = Math.random() * 200 + 150;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.r += 0.3;
        this.life++;
        const ratio = this.life / this.maxLife;
        this.a = this.alpha * Math.sin(ratio * Math.PI);
        if (this.life >= this.maxLife) this.reset();
      }
      draw() {
        const g = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r);
        g.addColorStop(0, `rgba(212,168,83,${this.a})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    for (let i = 0; i < 20; i++) {
      const s = new Smoke();
      s.life = Math.random() * s.maxLife;
      smokes.push(s);
    }
    function animate() {
      ctx.clearRect(0, 0, W, H);
      smokes.forEach(s => { s.update(); s.draw(); });
      requestAnimationFrame(animate);
    }
    animate();
  }

  // ── Footer Reveal ──────────────────────────────────────────────
  function initFooter() {
    ScrollTrigger.create({
      trigger: '.footer-section',
      start: 'top 65%',
      onEnter: () => {
        gsap.to('.footer-shoe-wrap', {
          opacity: 1,
          duration: 2,
          ease: 'power2.out',
        });
        gsap.from('.footer-shoe-wrap', {
          y: 50,
          duration: 2.5,
          ease: 'power3.out',
        });

        gsap.to('.footer-brand', { opacity: 1, y: 0, duration: 1.4, ease: 'luxury', delay: 0.5 });
        gsap.to('.footer-tagline', { opacity: 1, y: 0, duration: 1.2, ease: 'luxury', delay: 0.8 });
        gsap.to('.footer-cta-wrap', { opacity: 1, y: 0, duration: 1.2, ease: 'luxury', delay: 1 });
      }
    });

    // Slow fade of shoe into darkness on scroll
    ScrollTrigger.create({
      trigger: '.footer-section',
      start: 'top top',
      end: 'bottom bottom',
      scrub: 2,
      onUpdate: (self) => {
        gsap.set('.footer-shoe-wrap', {
          opacity: Math.max(0.1, 1 - self.progress * 1.4),
          y: self.progress * 30,
          filter: `brightness(${1 - self.progress * 0.5})`
        });
      }
    });
  }

  // ── Ambient Shoe Spotlights (scroll-driven) ────────────────────
  function initParallax() {
    ScrollTrigger.create({
      trigger: '.hero-section',
      start: 'top top',
      end: 'bottom top',
      scrub: 1,
      onUpdate: (self) => {
        gsap.set('.hero-spotlight', { y: self.progress * -80 });
        gsap.set('#shoe-hero', { y: -18 + self.progress * -40 });
      }
    });
  }

  // ── Reveal on scroll (general) ────────────────────────────────
  function initRevealOnScroll() {
    document.querySelectorAll('[data-reveal-scroll]').forEach(el => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top 82%',
        onEnter: () => {
          el.classList.add('revealed');
        }
      });
    });
  }

  // ── Dynamic shimmer on shoe laces ─────────────────────────────
  function initShimmer() {
    // Pulse lace eyelets
    const eyelets = document.querySelectorAll('.shoe-svg circle[fill="#d4a853"]');
    if (eyelets.length) {
      gsap.to(eyelets, {
        opacity: 0.5,
        duration: 1.5,
        stagger: { each: 0.12, from: 'start' },
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      });
    }
  }

  // ── Init ───────────────────────────────────────────────────────
  function init() {
    initLenis();
    initCursor();
    initLoader();
    initHeroFloat();
    initParticles();
    initNav();
    initExploded();
    initCraft();
    initMaterial();
    initMotionCanvas();
    initCollection();
    initFooterCanvas();
    initFooter();
    initParallax();
    initRevealOnScroll();
    initShimmer();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
