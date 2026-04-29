/* ===== NAV SCROLL ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
}, { passive: true });

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  const isOpen = mobileMenu.classList.contains('open');
  spans[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
  spans[1].style.opacity = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
  });
});

/* ===== SMOOTH SCROLL ===== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
    const top = target.getBoundingClientRect().top + window.scrollY - navH;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ===== AOS — INTERSECTION OBSERVER ===== */
const aosEls = document.querySelectorAll('[data-aos]');
const aosObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${i * 0.08}s`;
      entry.target.classList.add('aos-visible');
      aosObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

aosEls.forEach(el => aosObs.observe(el));

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el, target, duration = 1800) {
  const start = performance.now();
  const isDecimal = target < 10;
  const update = (now) => {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(eased * target);
    el.textContent = current;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = target;
  };
  requestAnimationFrame(update);
}

const counterObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.dataset.target);
      animateCounter(el, target);
      counterObs.unobserve(el);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num, .ring-num').forEach(el => counterObs.observe(el));

/* ===== PERFORMANCE RING ===== */
const ringEl = document.getElementById('perfRing');
if (ringEl) {
  const ringObs = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      const circumference = 2 * Math.PI * 100;
      const progress = 145 / 300;
      ringEl.style.strokeDashoffset = circumference * (1 - progress);
      ringObs.disconnect();
    }
  }, { threshold: 0.4 });
  ringObs.observe(ringEl);
}

/* ===== HERO VIDEO — REPLAY ON RETURN ===== */
const heroVideo = document.getElementById('heroVideo');
if (heroVideo) {
  heroVideo.addEventListener('error', () => {
    const wrap = heroVideo.closest('.hero-video-wrap');
    if (wrap) {
      wrap.style.background = 'linear-gradient(135deg, #0e1118 0%, #1a0508 50%, #080a0f 100%)';
      heroVideo.style.display = 'none';
    }
  });

  const heroSection = document.getElementById('hero');
  const videoObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        heroVideo.currentTime = 0;
        heroVideo.play().catch(() => {});
      } else {
        heroVideo.pause();
      }
    });
  }, { threshold: 0.3 });

  videoObs.observe(heroSection);
}

/* ===== PARALLAX HERO ===== */
window.addEventListener('scroll', () => {
  if (!heroVideo) return;
  const scrollY = window.scrollY;
  const maxScroll = window.innerHeight;
  if (scrollY < maxScroll) {
    heroVideo.style.transform = `scale(1.05) translateY(${scrollY * 0.25}px)`;
  }
}, { passive: true });

/* ===== FORM SUBMIT ===== */
const ctaForm = document.getElementById('ctaForm');
const formSuccess = document.getElementById('formSuccess');
if (ctaForm) {
  ctaForm.addEventListener('submit', (e) => {
    e.preventDefault();
    ctaForm.style.opacity = '0';
    ctaForm.style.transform = 'translateY(-10px)';
    ctaForm.style.transition = 'all 0.4s ease';
    setTimeout(() => {
      ctaForm.style.display = 'none';
      formSuccess.classList.add('show');
    }, 400);
  });
}

/* ===== NAV ACTIVE SECTION ===== */
const sections = document.querySelectorAll('section[id]');
const navLinksAll = document.querySelectorAll('.nav-links a');

const sectionObs = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinksAll.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${entry.target.id}`) {
          link.style.color = '#f0f2f8';
        }
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObs.observe(s));

/* ===== CARD TILT ===== */
document.querySelectorAll('.feature-card, .stat-card, .tech-item, .int-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s ease';
  });
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'transform 0.1s ease';
  });
});
