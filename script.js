// ─── EASTER EGG NO CONSOLE ─────────────────────────────────────
console.log(
  '%c' +
  '  ██████╗ ██████╗ ██╗  ██╗\n' +
  ' ██╔════╝ ██╔══██╗██║ ██╔╝\n' +
  ' ██║  ███╗██████╔╝█████╔╝ \n' +
  ' ██║   ██║██╔═══╝ ██╔═██╗ \n' +
  ' ╚██████╔╝██║     ██║  ██╗\n' +
  '  ╚═════╝ ╚═╝     ╚═╝  ╚═╝\n',
  'color: #a78bfa; font-family: monospace; font-size: 12px;'
);
console.log(
  '%c👋Opa dev, você é curioso que nem eu, sempre do um F12 > Console kkkkkk\n\n' +
  '%c📌 Gabriel Pacheco Kiesel\n' +
  '💼 Atualmente trabalhando com T.I.\n' +
  '💻 Foco em back-end: Java, SQL, APIs REST\n' +
  '📱 WhatsApp: (48) 98871-1607\n' +
  '📧 gabriellpacheco.k@gmail.com\n' +
  '🔗 linkedin.com/in/gabriel-pacheco-3b637a362\n\n' +
  '%c→ Bora conversar? 🚀',
  'color: #e8edf5; font-size: 13px; font-weight: bold;',
  'color: #6b7a99; font-size: 12px; line-height: 1.8;',
  'color: #a78bfa; font-size: 13px; font-weight: bold;'
);
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a[href^="#"]');

function updateActiveNav() {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

// ─── HEADER MUDA AO SCROLLAR ───────────────────────────────────
const header = document.querySelector('header');

let ultimaPosicao = window.scrollY;

window.addEventListener('scroll', () => {
  const posicao = window.scrollY;
  header.classList.toggle('scrolled', posicao > 50);
  const menuAberto = document.getElementById('menu')?.classList.contains('open');
  const descendo = posicao > ultimaPosicao + 4;
  const subindo = posicao < ultimaPosicao - 4;
  if (menuAberto || posicao < 120 || subindo) header.classList.remove('recolhido');
  else if (descendo) header.classList.add('recolhido');
  if (descendo || subindo) ultimaPosicao = posicao;
}, { passive: true });

header.addEventListener('focusin', () => header.classList.remove('recolhido'));

// ─── ANIMAÇÃO DE ENTRADA AO SCROLLAR (INTERSECTION OBSERVER) ───
// A classe .reveal só é aplicada aqui: sem JavaScript, tudo continua visível.
const animElements = document.querySelectorAll(
  '.skill-card, .featured-card, .projeto-card, .stat, .contato-item, .sobre-content'
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

animElements.forEach((el, index) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(index % 3) * 80}ms`;
  observer.observe(el);
});

// ─── MENU NO CELULAR ───────────────────────────────────────────
const menuToggle = document.querySelector('.menu-toggle');
const menu = document.getElementById('menu');

if (menuToggle && menu) {
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };

  menuToggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));
}

// ─── SMOOTH SCROLL COM OFFSET DO HEADER ────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = 70;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ─── EFEITO DE TYPING NO EYEBROW ───────────────────────────────
const eyebrow = document.querySelector('.eyebrow');
if (eyebrow) {
  const text = eyebrow.textContent.trim();
  eyebrow.textContent = '';
  eyebrow.style.opacity = '1';

  let i = 0;
  const type = () => {
    if (i < text.length) {
      eyebrow.textContent += text[i++];
      setTimeout(type, 55);
    }
  };
  setTimeout(type, 600);
}

// ─── TOOLTIP NO BADGE DA FOTO ──────────────────────────────────
const badge = document.querySelector('.photo-badge');
if (badge) {
  badge.setAttribute('title', 'Atualmente trabalhando com T.I.');
}

// Demonstrações dos projetos: só tocam quando aparecem na tela, e não tocam para quem prefere menos movimento
const demos = document.querySelectorAll('.card-demo');
const reduzMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (demos.length && 'IntersectionObserver' in window && !reduzMovimento) {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    });
  }, { threshold: 0.4 });
  demos.forEach((v) => obs.observe(v));
}
