// ===== THEME TOGGLE =====
function toggleTheme() {
  const html = document.documentElement;
  const btn = document.getElementById('themeBtn');
  const isDark = html.dataset.theme === 'dark';
  html.dataset.theme = isDark ? 'light' : 'dark';
  btn.textContent = isDark ? '🌙' : '☀️';
}

// ===== SCROLL HANDLING =====
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  const scrollTop = document.getElementById('scroll-top');
  const progressBar = document.getElementById('progress-bar');
  const scrolled = window.scrollY;
  const docH = document.documentElement.scrollHeight - window.innerHeight;

  // Navbar
  navbar.classList.toggle('scrolled', scrolled > 50);

  // Scroll to top btn
  scrollTop.classList.toggle('visible', scrolled > 400);

  // Progress bar
  progressBar.style.width = (scrolled / docH * 100) + '%';

  // Reveal animations
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) el.classList.add('visible');
  });

  // Tech bars
  const techSection = document.getElementById('features');
  if (techSection) {
    const rect = techSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      document.querySelectorAll('.tech-bar').forEach(bar => {
        bar.classList.add('animated');
        const w = parseFloat(getComputedStyle(bar).getPropertyValue('--w') || 0.8);
        bar.style.transform = `scaleX(${w})`;
      });
    }
  }
});

// Trigger once on load
window.dispatchEvent(new Event('scroll'));

// ===== COUNTERS =====
function animateCounter(el, target, duration = 2000) {
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { start = target; clearInterval(timer); }
    el.textContent = Math.floor(start).toLocaleString();
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll('.counter').forEach(el => {
        animateCounter(el, +el.dataset.target);
      });
      // Hero stats
      animateCounter(document.getElementById('counter1'), 12500, 2000);
      animateCounter(document.getElementById('counter2'), 24, 1500);
      animateCounter(document.getElementById('counter3'), 15, 1500);
      counterObserver.disconnect();
    }
  });
}, { threshold: 0.2 });

const countersSection = document.getElementById('counters');
if (countersSection) counterObserver.observe(countersSection);

// ===== TESTIMONIALS SLIDER =====
let currentSlide = 0;
let slidesPerView = window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;

function updateSlider() {
  slidesPerView = window.innerWidth <= 768 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
  const track = document.getElementById('testimonialsTrack');
  const cards = track.querySelectorAll('.testimonial-card');
  const maxSlide = Math.max(0, cards.length - slidesPerView);
  currentSlide = Math.min(currentSlide, maxSlide);
  const cardWidth = cards[0].offsetWidth + 24; // gap
  track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
  document.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === currentSlide));
}

function slideTestimonials(dir) {
  const track = document.getElementById('testimonialsTrack');
  const cards = track.querySelectorAll('.testimonial-card');
  const maxSlide = Math.max(0, cards.length - slidesPerView);
  currentSlide = Math.max(0, Math.min(maxSlide, currentSlide + dir));
  updateSlider();
}

function goToSlide(n) { currentSlide = n; updateSlider(); }
window.addEventListener('resize', updateSlider);

// Auto-slide
setInterval(() => slideTestimonials(1), 5000);

// ===== COURSE FILTERING =====
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
    const filter = this.dataset.filter;
    document.querySelectorAll('.course-card').forEach(card => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.style.display = match ? '' : 'none';
      card.style.opacity = match ? '' : '0';
    });
  });
});

// ===== SEARCH =====
function filterCourses(query) {
  const q = query.toLowerCase();
  document.querySelectorAll('.course-card').forEach(card => {
    const title = card.querySelector('.course-title').textContent.toLowerCase();
    const desc = card.querySelector('.course-desc').textContent.toLowerCase();
    const match = !q || title.includes(q) || desc.includes(q);
    card.style.display = match ? '' : 'none';
  });
  // Reset filters
  if (q) {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('[data-filter="all"]').classList.add('active');
  }
}

// ===== MODAL =====
function openModal(courseName) {
  const modal = document.getElementById('enrollModal');
  const courseText = document.getElementById('modalCourse');
  if (courseName && courseName !== 'General Enrollment') {
    courseText.textContent = `Enrolling in: ${courseName}`;
    // Pre-select course
    const select = modal.querySelector('select');
    for (let opt of select.options) {
      if (opt.text.toLowerCase().includes(courseName.toLowerCase().split(' ')[0])) {
        opt.selected = true; break;
      }
    }
  } else {
    courseText.textContent = 'Complete the form to secure your seat';
  }
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('enrollModal').classList.remove('open');
  document.body.style.overflow = '';
}

document.getElementById('enrollModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

function handleEnroll(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.modal-submit');
  btn.textContent = '✅ Enrollment Confirmed!';
  btn.style.background = 'linear-gradient(135deg,#00c853,#69f0ae)';
  setTimeout(() => { closeModal(); btn.textContent = '🚀 Confirm Enrollment'; btn.style.background = ''; }, 2000);
}

// ===== MOBILE MENU =====
function openMobileMenu() {
  document.getElementById('mobileMenu').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
  document.body.style.overflow = '';
}

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
});

// ===== KEYBOARD MODAL CLOSE =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// Initialize
updateSlider();