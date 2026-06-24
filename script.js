/* ========== NEWS DATA ========== */
const newsData = [
  { id: 1, title: "LASU Reopens Main Gate After Renovation", excerpt: "Students welcomed back through the redesigned main gate this week as the new academic session kicks off.", category: "Campus", date: "Jun 1, 2026", image: "images/news-1.jpg" },
  { id: 2, title: "Class of 2026 Graduates in Style", excerpt: "Over 9,000 students bagged degrees at the 26th convocation ceremony held at the Buba Marwa auditorium.", category: "Graduation", date: "May 28, 2026", image: "images/news-2.jpg" },
  { id: 3, title: "Faculty of Law Hosts National Moot Court", excerpt: "Top universities across Nigeria gathered as LASU hosted this year's prestigious moot court competition.", category: "Academics", date: "May 25, 2026", image: "images/news-3.jpg" },
  { id: 4, title: "Pirates FC Lift Inter-Faculty Cup", excerpt: "A late strike sealed the championship for the Faculty of Engineering in a thrilling final at LASU Sports Complex.", category: "Sports", date: "May 22, 2026", image: "images/news-4.jpg" },
  { id: 5, title: "SUG Demands Better Hostel Welfare", excerpt: "Student Union leaders met with management to push for improved accommodation and water supply on campus.", category: "Union", date: "May 18, 2026", image: "images/news-5.jpg" },
  { id: 6, title: "New 24/7 Digital Library Now Open", excerpt: "The Fatiu Ademola Akesode Library unveils its round-the-clock digital wing for tech-savvy students.", category: "Facilities", date: "May 15, 2026", image: "images/news-6.jpg" },
  { id: 7, title: "LASU Cultural Day Lights Up Ojo", excerpt: "Colour, music and tradition took over campus as students celebrated Nigeria's rich cultural heritage.", category: "Culture", date: "May 10, 2026", image: "images/news-7.jpg" },
  { id: 8, title: "LASU Codes Hackathon Crowns Winners", excerpt: "Computer Science students built fintech and ed-tech prototypes in a 48-hour build sprint.", category: "Tech", date: "May 5, 2026", image: "images/news-8.jpg" },
];

/* ========== DOM ELEMENTS ========== */
const navbar = document.getElementById('navbar');
const mobileToggle = document.getElementById('mobileToggle');
const mobileMenu = document.getElementById('mobileMenu');
const liveTime = document.getElementById('liveTime');
const tickerContent = document.getElementById('tickerContent');
const newsGrid = document.getElementById('newsGrid');
const navLinks = document.querySelectorAll('.nav-link');
const mobileLinks = document.querySelectorAll('.mobile-link');
const sections = document.querySelectorAll('section[id]');

/* ========== LIVE CLOCK ========== */
function updateClock() {
  const now = new Date();
  liveTime.textContent = now.toLocaleTimeString('en-NG', {
    hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  });
}
setInterval(updateClock, 1000);
updateClock();

/* ========== TICKER ========== */
const tickerItems = newsData.map(n => `● ${n.title}`);
const tickerHTML = [...tickerItems, ...tickerItems]
  .map(text => `<span>${text}</span>`)
  .join('');
tickerContent.innerHTML = tickerHTML;

/* ========== RENDER NEWS ========== */
function renderNews() {
  newsGrid.innerHTML = newsData.map((item, i) => `
    <article class="news-card reveal" data-delay="${i % 4}">
      <div class="news-image-wrap">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="news-image-overlay"></div>
        <span class="news-category">${item.category}</span>
      </div>
      <div class="news-body">
        <p class="news-date">${item.date}</p>
        <h3 class="news-title">${item.title}</h3>
        <p class="news-excerpt">${item.excerpt}</p>
        <span class="news-read">Read story &rarr;</span>
      </div>
    </article>
  `).join('');
}
renderNews();

/* ========== SCROLL REVEAL ========== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const delay = parseInt(el.dataset.delay || '0') * 80;
      setTimeout(() => el.classList.add('visible'), delay);
      revealObserver.unobserve(el);
    }
  });
}, { threshold: 0.1, rootMargin: '-40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

/* ========== NAVBAR SCROLL EFFECT ========== */
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Background blur on scroll
  if (scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active section highlighting
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.dataset.section === current) {
      link.classList.add('active');
    }
  });

  mobileLinks.forEach(link => {
    link.classList.remove('active');
    if (link.dataset.section === current) {
      link.classList.add('active');
    }
  });

  lastScroll = scrollY;
});

/* ========== MOBILE MENU ========== */
function createOverlay() {
  let overlay = document.getElementById('bodyOverlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'bodyOverlay';
    overlay.className = 'body-overlay';
    document.body.appendChild(overlay);
  }
  return overlay;
}

function openMenu() {
  mobileToggle.classList.add('open');
  mobileMenu.classList.add('open');
  createOverlay().classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMenu() {
  mobileToggle.classList.remove('open');
  mobileMenu.classList.remove('open');
  const overlay = document.getElementById('bodyOverlay');
  if (overlay) overlay.classList.remove('active');
  document.body.style.overflow = '';
}

mobileToggle.addEventListener('click', () => {
  if (mobileMenu.classList.contains('open')) {
    closeMenu();
  } else {
    openMenu();
  }
});

document.addEventListener('click', (e) => {
  if (mobileMenu.classList.contains('open') &&
      !mobileMenu.contains(e.target) &&
      !mobileToggle.contains(e.target)) {
    closeMenu();
  }
});

mobileLinks.forEach(link => {
  link.addEventListener('click', closeMenu);
});

/* ========== SMOOTH SCROLL FOR ANCHORS ========== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ========== NAVBAR ENTRANCE ANIMATION ========== */
window.addEventListener('DOMContentLoaded', () => {
  navbar.style.opacity = '0';
  navbar.style.transform = 'translateY(-80px)';
  setTimeout(() => {
    navbar.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    navbar.style.opacity = '1';
    navbar.style.transform = 'translateY(0)';
  }, 100);
});
