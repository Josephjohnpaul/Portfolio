/* ====================================================
   PORTFOLIO — Main Script
   ==================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Matrix Rain Background ---------- */
  const canvas = document.getElementById('matrix-bg');
  const ctx = canvas.getContext('2d');

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  const chars = '01アイウエオカキクケコサシスセソタチツテト{}[]<>/=;:+-*&@#$%';
  const fontSize = 14;
  let columns = Math.floor(canvas.width / fontSize);
  let drops = Array.from({ length: columns }, () => Math.random() * -100);

  function drawMatrix() {
    ctx.fillStyle = 'rgba(10, 14, 23, 0.06)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#58a6ff';
    ctx.font = `${fontSize}px monospace`;

    for (let i = 0; i < drops.length; i++) {
      const char = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(char, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }
  setInterval(drawMatrix, 50);

  window.addEventListener('resize', () => {
    columns = Math.floor(canvas.width / fontSize);
    drops = Array.from({ length: columns }, () => Math.random() * -100);
  });


  /* ---------- Typing Effect ---------- */
  function typeWriter(element, text, speed = 80) {
    return new Promise(resolve => {
      let i = 0;
      element.textContent = '';
      function type() {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(type, speed);
        } else {
          resolve();
        }
      }
      type();
    });
  }

  async function startTyping() {
    const nameEl = document.getElementById('typed-name');
    const roleEl = document.getElementById('typed-role');
    await typeWriter(nameEl, 'Joseph John Paul', 70);
    await typeWriter(roleEl, 'Full-Stack Developer | Problem Solver | Code Enthusiast', 40);
  }
  startTyping();


  /* ---------- Navbar Scroll Effect ---------- */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  });


  /* ---------- Mobile Menu Toggle ---------- */
  const navToggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close on link click
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });


  /* ---------- Active Nav Highlighting ---------- */
  const sections = document.querySelectorAll('.section, #hero');
  const navLinkEls = document.querySelectorAll('.nav-link');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinkEls.forEach(link => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(sec => observer.observe(sec));


  /* ---------- Scroll Reveal ---------- */
  const revealEls = [
    ...document.querySelectorAll('.about-grid, .about-stats, .code-block'),
    ...document.querySelectorAll('.skill-category'),
    ...document.querySelectorAll('.project-card'),
    ...document.querySelectorAll('.contact-info, .contact-form'),
  ];

  revealEls.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));


  /* ---------- Stat Counter Animation ---------- */
  const statCards = document.querySelectorAll('.stat-card');

  const countObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const card = entry.target;
        const target = parseInt(card.dataset.count, 10);
        const numEl = card.querySelector('.stat-number');
        let current = 0;
        const increment = Math.max(1, Math.ceil(target / 40));
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          numEl.textContent = current;
        }, 30);
        countObserver.unobserve(card);
      }
    });
  }, { threshold: 0.5 });

  statCards.forEach(card => countObserver.observe(card));


  /* ---------- Contact Form (demo handler) ---------- */
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('.btn-submit');
    const loader = document.getElementById('btn-loader');
    btn.disabled = true;
    loader.style.display = 'inline-block';

    // Simulate send
    setTimeout(() => {
      loader.style.display = 'none';
      btn.disabled = false;
      btn.querySelector('span').textContent = '✓ sent!';
      setTimeout(() => {
        btn.querySelector('span').textContent = 'submit()';
      }, 2500);
      form.reset();
    }, 1500);
  });


  /* ---------- Staggered Reveal for Project Cards ---------- */
  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.12}s`;
  });

  document.querySelectorAll('.skill-category').forEach((cat, i) => {
    cat.style.transitionDelay = `${i * 0.15}s`;
  });
});
