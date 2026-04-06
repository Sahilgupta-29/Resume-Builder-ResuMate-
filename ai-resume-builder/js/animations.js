/* ═══════════════════════════════════════════════════════════
   ResuMatee AI — Advanced Animations Module
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  initPageLoader();
  initParticleCanvas();
  initParallax();
  initTiltCards();
  initMagneticButtons();
  initRippleEffect();
  initScrollReveal();
  initScrollProgress();
  initTextScramble();
  initSmoothCounters();
  initCursorGlow();
  initHoverSpotlight();
  initNavLinkHoverEffect();
  initSectionHoverParallax();
});

/* ─── Page Loader ─── */
function initPageLoader() {
  const loader = document.getElementById('pageLoader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('loaded');
      document.body.classList.add('page-ready');
      setTimeout(() => loader.style.display = 'none', 600);
    }, 400);
  });
}

/* ─── Particle Canvas (Hero Background) ─── */
function initParticleCanvas() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let mouse = { x: -1000, y: -1000 };
  let animationId;

  function resize() {
    canvas.width = canvas.parentElement.offsetWidth;
    canvas.height = canvas.parentElement.offsetHeight;
  }

  resize();
  window.addEventListener('resize', resize);

  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  canvas.addEventListener('mouseleave', () => {
    mouse.x = -1000;
    mouse.y = -1000;
  });

  class Particle {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 0.5;
      this.speedX = (Math.random() - 0.5) * 0.5;
      this.speedY = (Math.random() - 0.5) * 0.5;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.hue = Math.random() > 0.5 ? 185 : 275; // cyan or purple
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;

      // Mouse interaction
      const dx = mouse.x - this.x;
      const dy = mouse.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        const force = (120 - dist) / 120;
        this.x -= dx * force * 0.02;
        this.y -= dy * force * 0.02;
        this.opacity = Math.min(1, this.opacity + 0.05);
      } else {
        this.opacity += (0.2 - this.opacity) * 0.01;
      }

      if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
        this.reset();
      }
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `hsla(${this.hue}, 100%, 70%, ${this.opacity})`;
      ctx.fill();
    }
  }

  // Create particles
  const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 12000));
  for (let i = 0; i < count; i++) {
    particles.push(new Particle());
  }

  function connectParticles() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          const opacity = (1 - dist / 150) * 0.12;
          ctx.beginPath();
          ctx.strokeStyle = `hsla(185, 100%, 70%, ${opacity})`;
          ctx.lineWidth = 0.5;
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    connectParticles();
    animationId = requestAnimationFrame(animate);
  }

  // Only animate when hero is in view
  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      animate();
    } else {
      cancelAnimationFrame(animationId);
    }
  }, { threshold: 0.1 });

  observer.observe(canvas.parentElement);
}

/* ─── Parallax Effect on Hero Shapes ─── */
function initParallax() {
  const shapes = document.querySelectorAll('.floating-shape');
  if (shapes.length === 0) return;

  const speeds = [0.03, 0.02, 0.025, 0.015, 0.035];

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    shapes.forEach((shape, i) => {
      const speed = speeds[i % speeds.length];
      shape.style.transform = `translateY(${scrollY * speed}px)`;
    });
  });

  // Also react to mouse on the hero
  const hero = document.getElementById('hero');
  if (hero) {
    hero.addEventListener('mousemove', (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      shapes.forEach((shape, i) => {
        const intensity = (i + 1) * 8;
        shape.style.transform += ` translate(${x * intensity}px, ${y * intensity}px)`;
      });
    });
  }
}

/* ─── 3D Tilt Effect on Feature Cards ─── */
function initTiltCards() {
  const cards = document.querySelectorAll('.feature-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotateX = (0.5 - y) * 12;
      const rotateY = (x - 0.5) * 12;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

      // Move the glow effect
      const glowEl = card.querySelector('.card-glow');
      if (glowEl) {
        glowEl.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(0,240,255,0.15) 0%, transparent 60%)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      const glowEl = card.querySelector('.card-glow');
      if (glowEl) glowEl.style.background = 'transparent';
    });
  });
}

/* ─── Magnetic Hover on Buttons ─── */
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.btn-primary, .btn-accent, .nav-cta');
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) translateY(-2px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
      btn.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      setTimeout(() => btn.style.transition = '', 400);
    });
  });
}

/* ─── Ripple Click Effect ─── */
function initRippleEffect() {
  document.querySelectorAll('.btn, .nav-cta, .template-option, .add-entry-btn').forEach(el => {
    el.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('click-ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });
}

/* ─── Enhanced Scroll Reveal ─── */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(
    '.section-header, .form-wrapper, .template-selector, .preview-actions, ' +
    '.resume-preview-wrapper, .portfolio-preview-wrapper, .footer-content, ' +
    '.progress-bar-container, .hero-stats .stat'
  );

  revealElements.forEach((el, i) => {
    el.classList.add('scroll-reveal');
    el.style.transitionDelay = `${(i % 4) * 0.1}s`;
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  revealElements.forEach(el => observer.observe(el));
}

/* ─── Scroll Progress Indicator ─── */
function initScrollProgress() {
  const indicator = document.getElementById('scrollProgress');
  if (!indicator) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    indicator.style.width = progress + '%';
  });
}

/* ─── Text Scramble / Typing Effect on Hero ─── */
function initTextScramble() {
  const gradientText = document.querySelector('.hero .gradient-text');
  if (!gradientText) return;

  const originalText = gradientText.textContent;
  const chars = '!<>-_\\/[]{}—=+*^?#_ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';

  // Wait for the hero to be visible
  setTimeout(() => {
    let iteration = 0;
    const maxIterations = originalText.length;

    const interval = setInterval(() => {
      gradientText.textContent = originalText
        .split('')
        .map((char, index) => {
          if (index < iteration) return originalText[index];
          if (char === ' ') return ' ';
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join('');

      iteration += 1 / 2;

      if (iteration >= maxIterations) {
        gradientText.textContent = originalText;
        clearInterval(interval);
      }
    }, 40);
  }, 800);
}

/* ─── Smooth Eased Counter Animation ─── */
function initSmoothCounters() {
  // Override the default counter with an eased version
  const counters = document.querySelectorAll('.stat-number');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const target = parseInt(entry.target.getAttribute('data-target'));
        animateCounterSmooth(entry.target, target, 1500);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

function animateCounterSmooth(el, target, duration) {
  const start = performance.now();
  
  function easeOutExpo(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const easedProgress = easeOutExpo(progress);
    const current = Math.floor(easedProgress * target);
    
    el.textContent = current;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
      // Add a subtle pulse when done
      el.style.animation = 'counterPop 0.4s ease';
    }
  }

  requestAnimationFrame(update);
}

/* ─── Cursor Glow Trail ─── */
function initCursorGlow() {
  // Only on non-touch devices
  if ('ontouchstart' in window) return;

  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);

  let mouseX = 0, mouseY = 0;
  let glowX = 0, glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateGlow() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    glow.style.left = glowX + 'px';
    glow.style.top = glowY + 'px';
    requestAnimationFrame(animateGlow);
  }

  animateGlow();
}

/* ─── Hover Spotlight Effect on Hero Buttons ─── */
function initHoverSpotlight() {
  const buttons = document.querySelectorAll('.hero-buttons .btn');
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      btn.style.background = btn.classList.contains('btn-primary')
        ? `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.2) 0%, transparent 50%), linear-gradient(135deg, #00f0ff, #bf5af2)`
        : `radial-gradient(circle at ${x}px ${y}px, rgba(0,240,255,0.08) 0%, transparent 50%)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.background = btn.classList.contains('btn-primary')
        ? 'linear-gradient(135deg, #00f0ff, #bf5af2)'
        : 'transparent';
    });
  });
}

/* ─── Nav Link Hover — Letter Spacing Effect ─── */
function initNavLinkHoverEffect() {
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    link.addEventListener('mouseenter', () => {
      link.style.letterSpacing = '2px';
      link.style.transition = 'letter-spacing 0.3s ease, color 0.3s ease, text-shadow 0.3s ease';
    });
    link.addEventListener('mouseleave', () => {
      link.style.letterSpacing = '0.3px';
    });
  });
}

/* ─── Section Hover Parallax — Subtle content shift on mouse move ─── */
function initSectionHoverParallax() {
  const sections = document.querySelectorAll('.features, .builder, .preview-section');
  sections.forEach(section => {
    section.addEventListener('mousemove', (e) => {
      const rect = section.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      const header = section.querySelector('.section-header');
      if (header) {
        header.style.transform = `translate(${x * 6}px, ${y * 4}px)`;
        header.style.transition = 'transform 0.4s ease-out';
      }
    });

    section.addEventListener('mouseleave', () => {
      const header = section.querySelector('.section-header');
      if (header) {
        header.style.transform = '';
      }
    });
  });
}
