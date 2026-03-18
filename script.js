/* =============================================
   FITNESS ONE GYM WEBSITE – SCRIPT.JS
   Smooth scroll, navbar, animations
   ============================================= */

'use strict';

/* ---- NAVBAR SCROLL EFFECT ---- */
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Navbar
  if (scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Back to top
  if (scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
}, { passive: true });

/* ---- BACK TO TOP ---- */
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ---- MOBILE HAMBURGER ---- */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close nav on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* ---- SMOOTH SCROLLING (for browsers that don't support CSS scroll-behavior) ---- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ---- SCROLL REVEAL (Intersection Observer) ---- */
const revealElements = document.querySelectorAll(
  '.service-card, .why-card, .review-card, .gallery-item, .about-content, .about-image-wrap, .contact-item, .timings-card, .timings-cta-card'
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        // Stagger animation for sibling elements
        const siblings = Array.from(entry.target.parentElement.children);
        const index = siblings.indexOf(entry.target);
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, index * 80);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

/* ---- ACTIVE NAV LINK HIGHLIGHT ---- */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navAnchors.forEach(a => {
          a.style.color = a.getAttribute('href') === `#${id}` ? 'var(--blue-light)' : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach(sec => sectionObserver.observe(sec));

/* ---- SERVICE CARD CURSOR GLOW ---- */
document.querySelectorAll('.service-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const glow = card.querySelector('.card-glow');
    if (glow) {
      glow.style.left = `${x - 90}px`;
      glow.style.top = `${y - 90}px`;
    }
  });
});

/* ---- GALLERY LIGHTBOX (simple) ---- */
const galleryItems = document.querySelectorAll('.gallery-item img');

galleryItems.forEach(img => {
  img.style.cursor = 'zoom-in';
  img.addEventListener('click', () => {
    openLightbox(img.src, img.alt);
  });
});

function openLightbox(src, alt) {
  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position:fixed;inset:0;background:rgba(0,0,0,0.92);z-index:10000;
    display:flex;align-items:center;justify-content:center;
    backdrop-filter:blur(10px);animation:fadeInLb 0.3s ease;
    cursor:zoom-out;
  `;
  const imgEl = document.createElement('img');
  imgEl.src = src;
  imgEl.alt = alt;
  imgEl.style.cssText = `
    max-width:90vw;max-height:85vh;border-radius:12px;
    box-shadow:0 30px 80px rgba(0,0,0,0.8),0 0 40px rgba(26,107,255,0.3);
    object-fit:contain;animation:scaleInLb 0.3s ease;
  `;

  const closeBtn = document.createElement('button');
  closeBtn.innerHTML = '<i class="fas fa-times"></i>';
  closeBtn.style.cssText = `
    position:absolute;top:1.5rem;right:1.5rem;
    background:rgba(26,107,255,0.2);border:1px solid rgba(26,107,255,0.4);
    color:#fff;width:44px;height:44px;border-radius:50%;
    cursor:pointer;font-size:1.1rem;display:flex;align-items:center;justify-content:center;
    transition:0.3s;
  `;
  closeBtn.onmouseenter = () => closeBtn.style.background = 'rgba(26,107,255,0.5)';
  closeBtn.onmouseleave = () => closeBtn.style.background = 'rgba(26,107,255,0.2)';

  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInLb { from{opacity:0} to{opacity:1} }
    @keyframes scaleInLb { from{transform:scale(0.85);opacity:0} to{transform:scale(1);opacity:1} }
  `;
  document.head.appendChild(style);

  overlay.appendChild(imgEl);
  overlay.appendChild(closeBtn);
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';

  const close = () => {
    overlay.style.animation = 'none';
    overlay.style.opacity = '0';
    overlay.style.transition = '0.2s';
    setTimeout(() => { document.body.removeChild(overlay); document.body.style.overflow = ''; }, 200);
  };
  overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', function escClose(e) {
    if (e.key === 'Escape') { close(); document.removeEventListener('keydown', escClose); }
  });
}

/* ---- COUNTER ANIMATION (hero stats) ---- */
function animateCounter(el, target, suffix = '') {
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current + suffix;
    if (current >= target) clearInterval(timer);
  }, 25);
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statNums = entry.target.querySelectorAll('.stat-num');
      statNums[0] && animateCounter(statNums[0], 519, '+');
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) statsObserver.observe(heroStats);

/* ---- CONSOLE BRANDING ---- */
console.log('%c💪 Fitness One – LB Nagar', 'color:#1a6bff;font-size:18px;font-weight:bold;');
console.log('%cWebsite crafted with passion for the fitness community.', 'color:#8888aa;font-size:12px;');
