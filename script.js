/* =====================================================
   SYAM KUMAR WEBSITE – script.js
===================================================== */

/* --- Loading Screen Dismiss --- */
(function () {
  const loader = document.getElementById('loader');
  document.body.style.overflow = 'hidden';

  function dismissLoader() {
    loader.classList.add('done');
    document.body.style.overflow = '';
    loader.addEventListener('transitionend', () => { loader.remove(); }, { once: true });
  }

  if (document.readyState === 'complete') {
    setTimeout(dismissLoader, 2400);
  } else {
    window.addEventListener('load', () => { setTimeout(dismissLoader, 2400); });
  }
})();

/* --- Hamburger Mobile Menu --- */
const hamburger = document.getElementById('hamburger');
const navMobile = document.getElementById('navMobile');

if (hamburger) {
  hamburger.addEventListener('click', () => {
    navMobile.classList.toggle('open');
    const spans = hamburger.querySelectorAll('span');
    const isOpen = navMobile.classList.contains('open');
    if (isOpen) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.opacity = '0';
      spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    }
  });

  navMobile.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navMobile.classList.remove('open');
      hamburger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
    });
  });
}

/* --- Scroll: Navbar shrink on scroll --- */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.style.top = window.scrollY > 60 ? '6px' : '16px';
}, { passive: true });

/* --- Intersection Observer: fade-in on scroll --- */
const fadeEls = document.querySelectorAll(
  '.witness-section, .video-section, .featured-video-section, ' +
  '.projects-section, .timeline-section, .gallery-section, ' +
  '.mission-section, .fund-section, .news-section, ' +
  '.tcard, .video-card, .gallery-item, .gallery-main, .project-card, ' +
  '.phase-wrap, .news-card'
);

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in', 'visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${(i % 4) * 0.07}s`;
  io.observe(el);
});

/* --- Video Modal (for the 3 placeholder cards) --- */
const modal = document.getElementById('videoModal');
const modalClose = document.getElementById('modalClose');

function openModal() { modal.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeModal() { modal.classList.remove('open'); document.body.style.overflow = ''; }

document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', openModal);
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(); }
  });
});

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

/* --- Featured video: click play/pause toggle --- */
const featuredVid = document.getElementById('featuredVid');
const featuredPlayBtn = document.getElementById('featuredPlayBtn');
const featuredWrap = featuredVid ? featuredVid.closest('.featured-video-wrap') : null;

if (featuredVid && featuredWrap) {
  featuredWrap.addEventListener('click', () => {
    if (featuredVid.paused) {
      featuredVid.play();
      featuredWrap.classList.add('playing');
    } else {
      featuredVid.pause();
      featuredWrap.classList.remove('playing');
    }
  });
}

/* --- Hero parallax on scroll --- */
const heroBg = document.querySelector('.hero-video');
if (heroBg) {
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    if (scrollY < window.innerHeight * 1.5) {
      heroBg.style.transform = `translateY(${scrollY * 0.2}px)`;
    }
  }, { passive: true });
}

/* --- Fund / progress bar animated fill --- */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('.pill-fill, .fund-fill').forEach(bar => {
      const target = bar.style.width;
      bar.style.width = '0%';
      requestAnimationFrame(() => {
        setTimeout(() => { bar.style.width = target; }, 120);
      });
    });
  }, 2600);
});

/* --- Active nav link highlight on scroll --- */
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const sectionIO = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(s => sectionIO.observe(s));

/* --- Yellow orb mouse-follow parallax --- */
const orbs = document.querySelectorAll('.hero-orb');
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 22;
  const y = (e.clientY / window.innerHeight - 0.5) * 22;
  orbs.forEach((orb, i) => {
    const f = i % 2 === 0 ? 1 : -1;
    orb.style.transform = `translate(${x * f * 0.5}px, ${y * f * 0.5}px)`;
  });
}, { passive: true });
