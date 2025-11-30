// Collapsible Nav (mobile)
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Smooth scroll for nav
[...document.querySelectorAll('nav a')].forEach(link => {
  link.addEventListener('click', function(e) {
    const hash = this.getAttribute('href');
    if (hash.startsWith('#')) {
      e.preventDefault();
      const section = document.querySelector(hash);
      section && section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // On small screens, close nav after click
      if(window.innerWidth <= 600) {
        navLinks.classList.remove('active');
      }
    }
  });
});

// Section fade-in on scroll/initial load
function revealSections() {
  document.querySelectorAll('.section').forEach(section => {
    const rect = section.getBoundingClientRect();
    if(rect.top < window.innerHeight - 60) {
      section.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', revealSections);
window.addEventListener('DOMContentLoaded', revealSections);
window.addEventListener('resize', revealSections);

// After smooth scroll, make sure target section is visible
[...document.querySelectorAll('nav a')].forEach(link => {
  link.addEventListener('click', function() {
    setTimeout(revealSections, 600);
  });
});

// Header shadow/fade on scroll
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if(window.scrollY > 38) header.classList.add('scrolled');
  else header.classList.remove('scrolled');
});
// Animate page fade
function fadeBodyIn() {
  document.body.classList.add('page-fade');
  setTimeout(() => document.body.classList.add('in'), 10);
}
function fadeBodyOut(href) {
  document.body.classList.remove('in');
  setTimeout(() => window.location = href, 650);
}
if(document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', fadeBodyIn);
} else {
  fadeBodyIn();
}
// Page transition on nav-links
[...document.querySelectorAll('nav a')].forEach(link => {
  link.addEventListener('click', function(e) {
    const href = link.getAttribute('href');
    // If navigating to another page (contact.html or index.html from contact.html)
    if(href && !href.startsWith('#') && !href.endsWith(window.location.hash)) {
      e.preventDefault();
      fadeBodyOut(href);
    }
  });
});
// Highlight active nav
(function highlightActiveNav() {
  const path = window.location.pathname;
  const navs = document.querySelectorAll('.nav-links a');
  navs.forEach(a => {
    if((path.endsWith('contact.html') && a.href.endsWith('contact.html'))||
      (path.endsWith('index.html') && !a.href.endsWith('contact.html')) ||
      (path.endsWith('/') && !a.href.endsWith('contact.html'))
    ) a.classList.add('active'); else a.classList.remove('active');
  });
})();

// Banner Slider Logic
window.addEventListener('DOMContentLoaded', function() {
  const slides = document.querySelectorAll('.banner-slider .slide');
  const dots = document.querySelectorAll('.banner-slider .dot');
  const prevBtn = document.querySelector('.banner-slider .prev');
  const nextBtn = document.querySelector('.banner-slider .next');
  let current = 0;
  let timer;
  function showSlide(idx) {
    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === idx);
      dots[i].classList.toggle('active', i === idx);
    });
    current = idx;
  }
  function nextSlide() { showSlide((current + 1) % slides.length); }
  function prevSlide() { showSlide((current - 1 + slides.length) % slides.length); }
  function startAuto() { timer = setInterval(nextSlide, 4600); }
  function stopAuto() { clearInterval(timer); }
  if(nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); stopAuto(); startAuto(); });
  if(prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); stopAuto(); startAuto(); });
  dots.forEach((dot, i) => { dot.addEventListener('click', () => { showSlide(i); stopAuto(); startAuto(); }); });
  const sliderWrap = document.querySelector('.banner-slider');
  if (sliderWrap) {
    sliderWrap.addEventListener('mouseenter', stopAuto);
    sliderWrap.addEventListener('mouseleave', startAuto);
  }
  document.addEventListener('keydown', (e) => {
    if(document.activeElement.closest('.banner-slider')){
      if(e.key === 'ArrowRight') { nextSlide(); stopAuto(); startAuto(); }
      else if(e.key === 'ArrowLeft') { prevSlide(); stopAuto(); startAuto(); }
    }
  });
  showSlide(0);
  startAuto();
});

// Dynamic footer loading
window.addEventListener('DOMContentLoaded', function() {
  const ftr = document.getElementById('footer');
  if (ftr) {
    fetch('footer.html').then(res => res.text()).then(data => { ftr.innerHTML = data; });
  }
});
