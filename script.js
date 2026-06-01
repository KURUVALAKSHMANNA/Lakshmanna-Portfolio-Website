/* ============================================
   LAKSHMANNA K - Portfolio JavaScript
   Handles: Navigation, Scroll, Typing Effect,
   Animations, Contact Form, Canvas Particles, Resume
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ================================================
     1. NAVIGATION — scroll glass effect + active link
  ================================================ */
  const nav       = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');
  const navItems  = document.querySelectorAll('.nav-links a');
  const sections  = document.querySelectorAll('section[id]');

  // Add "scrolled" glass-nav when page is scrolled
  function handleNavScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll(); // run on load in case page is already scrolled

  // Open / close mobile menu
  function openMenu() {
    hamburger.classList.add('open');
    navLinks.classList.add('open');
    navOverlay.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
  }

  // Close mobile menu
  function closeMenu() {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    navOverlay.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
  }

  hamburger.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });

  // Close menu when clicking the overlay (outside the panel)
  navOverlay.addEventListener('click', closeMenu);

  // Close menu and scroll to section when a nav link is clicked
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

  // Keyboard accessibility: close menu on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu();
      hamburger.focus();
    }
  });

  // Highlight active nav link based on scroll position
  function highlightNav() {
    const scrollY = window.scrollY + 100;
    let currentId = '';

    sections.forEach(section => {
      if (scrollY >= section.offsetTop) {
        currentId = section.getAttribute('id');
      }
    });

    navItems.forEach(link => {
      link.classList.toggle(
        'active',
        link.getAttribute('href') === `#${currentId}`
      );
    });
  }
  window.addEventListener('scroll', highlightNav, { passive: true });
  highlightNav(); // run on load


  /* ================================================
     2. SCROLL PROGRESS BAR
  ================================================ */
  const progressBar = document.getElementById('scrollProgress');

  window.addEventListener('scroll', () => {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const progress   = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  }, { passive: true });


  /* ================================================
     3. BACK TO TOP BUTTON
  ================================================ */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });


  /* ================================================
     4. TYPING EFFECT for Hero Role
  ================================================ */
  const roles = [
    'Java Full Stack Developer',
    'Spring Boot Enthusiast',
    'React Developer',
    'Problem Solver',
    'B.Tech CSE Graduate'
  ];

  let roleIndex  = 0;
  let charIndex  = 0;
  let isDeleting = false;
  const typedEl  = document.getElementById('typedRole');

  function typeEffect() {
    const current = roles[roleIndex];

    if (!isDeleting) {
      typedEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        // Pause before deleting
        setTimeout(() => { isDeleting = true; typeEffect(); }, 2000);
        return;
      }
    } else {
      typedEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex  = (roleIndex + 1) % roles.length;
      }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 100);
  }

  setTimeout(typeEffect, 800);


  /* ================================================
     5. SCROLL REVEAL — generic ".reveal" elements
  ================================================ */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  revealEls.forEach(el => revealObserver.observe(el));


  /* ================================================
     6. SKILL CARDS — staggered fade-in
  ================================================ */
  const skillCards = document.querySelectorAll('.skill-card');

  skillCards.forEach((card, index) => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            card.style.opacity   = '1';
            card.style.transform = 'translateY(0)';
          }, index * 70);
          obs.unobserve(card);
        }
      });
    }, { threshold: 0.1 });

    obs.observe(card);
  });


  /* ================================================
     7. PROJECT CARDS — staggered fade-in
  ================================================ */
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach((card, index) => {
    card.style.opacity   = '0';
    card.style.transform = 'translateY(40px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease, border-color 0.3s ease, box-shadow 0.3s ease';

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            card.style.opacity   = '1';
            card.style.transform = 'translateY(0)';
          }, index * 100);
          obs.unobserve(card);
        }
      });
    }, { threshold: 0.05 });

    obs.observe(card);
  });


  /* ================================================
     8. CONTACT FORM — validation + submission
  ================================================ */
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameEl    = document.getElementById('name');
      const emailEl   = document.getElementById('email');
      const messageEl = document.getElementById('message');

      const name    = nameEl.value.trim();
      const email   = emailEl.value.trim();
      const message = messageEl.value.trim();

      // Validation
      if (!name) {
        showToast('⚠️ Please enter your name.', 'warning');
        nameEl.focus();
        return;
      }
      if (!email) {
        showToast('⚠️ Please enter your email address.', 'warning');
        emailEl.focus();
        return;
      }
      if (!isValidEmail(email)) {
        showToast('⚠️ Please enter a valid email address.', 'warning');
        emailEl.focus();
        return;
      }
      if (!message) {
        showToast('⚠️ Please enter your message.', 'warning');
        messageEl.focus();
        return;
      }

      // Simulate sending
      const submitBtn = document.getElementById('submitBtn');
      submitBtn.textContent = 'Sending…';
      submitBtn.disabled    = true;

      setTimeout(() => {
        submitBtn.innerHTML  = '✅ <span>Message Sent!</span>';
        showToast("🎉 Thanks for reaching out! I'll get back to you soon.", 'success');
        contactForm.reset();

        setTimeout(() => {
          submitBtn.innerHTML  = '🚀 <span>Send Message</span>';
          submitBtn.disabled   = false;
        }, 3000);
      }, 1500);
    });
  }

  // Email validation helper
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Toast helper
  function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent        = message;
    toast.style.borderColor  = type === 'success'
      ? 'var(--primary)'
      : 'var(--accent)';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }


  /* ================================================
     9. HERO CANVAS — particle dots background
  ================================================ */
  function initCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      canvas.width  = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    }
    resizeCanvas();

    const PARTICLE_COUNT = 40;
    const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
      x    : Math.random() * canvas.width,
      y    : Math.random() * canvas.height,
      r    : Math.random() * 1.5 + 0.5,
      dx   : (Math.random() - 0.5) * 0.4,
      dy   : (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.4 + 0.1
    }));

    let animId;

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(108, 99, 255, ${p.alpha})`;
        ctx.fill();

        p.x += p.dx;
        p.y += p.dy;

        if (p.x < 0 || p.x > canvas.width)  p.dx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
      });
      animId = requestAnimationFrame(draw);
    }

    draw();

    window.addEventListener('resize', () => {
      resizeCanvas();
    }, { passive: true });
  }

  // Use requestAnimationFrame to defer until after first paint
  requestAnimationFrame(initCanvas);


  /* ================================================
     10. FOOTER YEAR — auto-update
  ================================================ */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

});
