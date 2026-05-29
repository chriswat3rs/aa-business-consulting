// A&A Website — interactions
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }

  // Mark active link by file name
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path) a.classList.add('active');
  });

  // Scroll reveal
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // Header shadow on scroll
  const header = document.querySelector('.header');
  const onHeaderScroll = () => {
    if (!header) return;
    if (window.scrollY > 6) header.style.boxShadow = '0 4px 14px rgba(0,58,101,.08)';
    else header.style.boxShadow = 'none';
  };
  window.addEventListener('scroll', onHeaderScroll, { passive: true });
  onHeaderScroll();

  // ---------- HERO PARALLAX (sub-pages) ----------
  const heroBgs = document.querySelectorAll('.hero-bg');
  if (heroBgs.length) {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      heroBgs.forEach(bg => {
        const hero = bg.closest('.hero');
        if (!hero) return;
        const rect = hero.getBoundingClientRect();
        // Only animate while hero is in or near viewport
        if (rect.bottom > 0 && rect.top < window.innerHeight) {
          const offset = Math.min(y * 0.35, 200);
          bg.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`;
        }
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    }, { passive: true });
    update();
  }

  // ---------- HOME HERO SLIDER ----------
  const sliderEl = document.querySelector('.hero-slider .swiper');
  if (sliderEl && typeof Swiper !== 'undefined') {
    const progressBar = document.querySelector('.slider-progress span');
    const slideDuration = 6500;

    const swiper = new Swiper(sliderEl, {
      effect: 'fade',
      fadeEffect: { crossFade: true },
      loop: true,
      speed: 1100,
      autoplay: {
        delay: slideDuration,
        disableOnInteraction: false,
      },
      keyboard: { enabled: true },
      grabCursor: true,
      pagination: {
        el: '.hero-slider .swiper-pagination',
        clickable: true,
      },
      navigation: {
        nextEl: '.hero-slider .swiper-button-next',
        prevEl: '.hero-slider .swiper-button-prev',
      },
      on: {
        slideChangeTransitionStart: () => {
          if (progressBar) progressBar.style.width = '0%';
        },
        autoplayTimeLeft: (s, time, progress) => {
          if (progressBar) progressBar.style.width = `${(1 - progress) * 100}%`;
        },
      },
    });

    // Subtle Ken Burns parallax on slide backgrounds based on scroll
    const slideBgs = document.querySelectorAll('.hero-slider .slide-bg');
    let sbTicking = false;
    const updateSlideBg = () => {
      const y = window.scrollY;
      slideBgs.forEach(bg => {
        bg.style.transform = `translate3d(0, ${y * 0.25}px, 0) scale(1.12)`;
      });
      sbTicking = false;
    };
    window.addEventListener('scroll', () => {
      if (!sbTicking) {
        window.requestAnimationFrame(updateSlideBg);
        sbTicking = true;
      }
    }, { passive: true });
    updateSlideBg();
  }
});
