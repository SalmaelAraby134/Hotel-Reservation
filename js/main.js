/* ===========================
   LUXESTAY — Main JavaScript
   =========================== */

// ── Loader ──
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
    // Trigger hero reveals
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
      setTimeout(() => el.classList.add('visible'), 200 + i * 150);
    });
  }, 1600);
});

// ── Custom Cursor ──
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  if (cursor) {
    cursor.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
  }
});

function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  if (follower) {
    follower.style.transform = `translate(${fx - 16}px, ${fy - 16}px)`;
  }
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .cat-card, .room-card, .filter-btn').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursor) cursor.style.transform += ' scale(2)';
    if (follower) { follower.style.width = '56px'; follower.style.height = '56px'; }
  });
  el.addEventListener('mouseleave', () => {
    if (follower) { follower.style.width = '32px'; follower.style.height = '32px'; }
  });
});

// ── Navbar scroll ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 60) navbar.classList.add('scrolled-js');
  else navbar.classList.remove('scrolled-js');
});

// ── Reveal on scroll ──
function initReveal() {
  const els = document.querySelectorAll('.reveal:not(.visible), .reveal-left:not(.visible), .reveal-right:not(.visible)');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });
  els.forEach(el => io.observe(el));
}
initReveal();

// ── Count up numbers ──
function countUp(el) {
  const target = parseInt(el.dataset.target);
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 20);
}

const statNums = document.querySelectorAll('.stat-num');
if (statNums.length) {
  const io2 = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { countUp(e.target); io2.unobserve(e.target); }
    });
  }, { threshold: 0.5 });
  statNums.forEach(el => io2.observe(el));
}

// ── Hero Particles ──
const particleWrap = document.getElementById('particles');
if (particleWrap) {
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 3 + 1;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random() * 100}%;
      animation-duration:${Math.random() * 15 + 10}s;
      animation-delay:-${Math.random() * 20}s;
      opacity:${Math.random() * 0.6 + 0.2};
    `;
    particleWrap.appendChild(p);
  }
}

// ── Contact form ──
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-primary');
  const success = document.getElementById('formSuccess');
  btn.innerHTML = '<span>Sending...</span>';
  setTimeout(() => {
    btn.innerHTML = '<span>Send Message</span><svg viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
    if (success) success.classList.add('show');
    e.target.reset();
    setTimeout(() => { if (success) success.classList.remove('show'); }, 4000);
  }, 1200);
}

// ── Hamburger menu ──
const ham = document.getElementById('hamburger');
if (ham) {
  ham.addEventListener('click', () => {
    const nav = document.querySelector('.nav-links');
    const navCta = document.querySelector('.nav-cta');
    if (nav) {
      const open = nav.style.display === 'flex';
      nav.style.cssText = open ? '' : `
        display:flex; flex-direction:column;
        position:fixed; top:65px; left:0; right:0;
        background:rgba(10,10,15,0.97); backdrop-filter:blur(20px);
        padding:2rem; gap:1.5rem; border-bottom:1px solid rgba(201,168,76,0.15);
        z-index:999; animation:fadeIn 0.3s ease;
      `;
      if (navCta) navCta.style.display = open ? '' : 'block';
    }
  });
}

// ── Add stagger to feature cards & reveal items ──
document.querySelectorAll('.feature-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});
document.querySelectorAll('.cat-card').forEach((card, i) => {
  card.style.transitionDelay = `${i * 0.1}s`;
});
