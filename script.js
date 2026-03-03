/* ===================================================
   CHROM · Power BI Consulting · script.js
   =================================================== */

/* =========  NAVBAR SCROLL  ========= */
const navbar    = document.getElementById('navbar');
const scrollTop = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  const y = window.scrollY;

  // Sticky nav
  navbar.classList.toggle('scrolled', y > 40);

  // Scroll-to-top button
  scrollTop.classList.toggle('visible', y > 400);
});

scrollTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* =========  HAMBURGER MENU  ========= */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
  document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
});

// Close on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
    document.body.style.overflow = '';
  });
});

/* =========  SMOOTH SCROLL for anchor links  ========= */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* =========  REVEAL ON SCROLL  ========= */
const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

// Assign reveal class to section children
const revealTargets = document.querySelectorAll(
  '.service-card, .step, .portfolio-card, .testimonial-card, ' +
  '.contact-info, .contact-form, .section-header, .cta-content'
);

revealTargets.forEach((el, i) => {
  el.classList.add('reveal');
  el.style.transitionDelay = `${(i % 4) * 80}ms`;
  revealObserver.observe(el);
});

/* =========  ANIMATED COUNTER  ========= */
function animateCounter(element, target, duration = 1800) {
  const isFloat   = target.toString().includes('.');
  const isPercent = element.dataset.suffix === '%';
  const isPlus    = element.dataset.suffix === '+';
  const start     = 0;
  const startTime = performance.now();

  function update(currentTime) {
    const elapsed  = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    // Ease-out-cubic
    const ease = 1 - Math.pow(1 - progress, 3);
    const value = start + (target - start) * ease;

    element.textContent =
      (isPlus ? '+' : '') +
      (isFloat ? value.toFixed(1) : Math.round(value)) +
      (isPercent ? '%' : '');

    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// Parse stat values
const heroStats = document.querySelectorAll('.stat-value');

const statObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el  = entry.target;
      const raw = el.textContent.replace(/[+%$KMk]/g, '').trim();

      let numericValue = parseFloat(raw);
      let suffix = '';

      if (el.textContent.includes('+')) {
        el.dataset.suffix = '+';
        suffix = '+';
      } else if (el.textContent.includes('%')) {
        el.dataset.suffix = '%';
      }

      el.textContent = suffix + '0' + (el.dataset.suffix === '%' ? '%' : '');
      animateCounter(el, numericValue);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });

heroStats.forEach(s => statObserver.observe(s));

/* =========  CONTACT FORM  ========= */
const form        = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

form.addEventListener('submit', e => {
  e.preventDefault();

  const btn = form.querySelector('button[type="submit"]');
  btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Enviando...';
  btn.disabled = true;

  // Simulate async send
  setTimeout(() => {
    btn.innerHTML = '<span>Mensaje enviado</span> <i class="fa-solid fa-check"></i>';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    formSuccess.classList.add('show');
    form.reset();

    setTimeout(() => {
      btn.innerHTML = '<span>Enviar mensaje</span> <i class="fa-solid fa-paper-plane"></i>';
      btn.style.background = '';
      btn.disabled = false;
      formSuccess.classList.remove('show');
    }, 5000);
  }, 1500);
});

/* =========  NEWSLETTER (footer)  ========= */
const nlBtn = document.querySelector('.newsletter button');
if (nlBtn) {
  nlBtn.addEventListener('click', () => {
    const input = nlBtn.previousElementSibling;
    if (input.value && input.checkValidity()) {
      nlBtn.innerHTML = '<i class="fa-solid fa-check"></i>';
      nlBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
      input.value = '';
      setTimeout(() => {
        nlBtn.innerHTML = '<i class="fa-solid fa-arrow-right"></i>';
        nlBtn.style.background = '';
      }, 3000);
    }
  });
}

/* =========  ACTIVE NAV LINK on scroll  ========= */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]:not(.btn-nav)');

const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { threshold: 0.4 });

sections.forEach(s => sectionObserver.observe(s));

/* =========  BAR CHART ANIMATION  ========= */
const bars = document.querySelectorAll('.bar');
const barObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      bars.forEach((bar, i) => {
        setTimeout(() => {
          bar.style.opacity = '1';
          bar.style.transform = 'scaleY(1)';
        }, i * 80);
      });
      barObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const chartEl = document.querySelector('.chart-bars');
if (chartEl) {
  bars.forEach(b => {
    b.style.opacity = '0';
    b.style.transform = 'scaleY(0)';
    b.style.transformOrigin = 'bottom';
    b.style.transition = 'opacity .4s ease, transform .5s cubic-bezier(.4,0,.2,1)';
  });
  barObserver.observe(chartEl);
}

/* =========  SPARKLINE BARS ANIMATION  ========= */
const spiItems = document.querySelectorAll('.spi-bar');
const spiObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      spiItems.forEach((bar, i) => {
        const w = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
          bar.style.transition = 'width .7s cubic-bezier(.4,0,.2,1)';
          bar.style.width = w;
        }, i * 100);
      });
      spiObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const spiContainer = document.querySelector('.sparkline-row');
if (spiContainer) spiObserver.observe(spiContainer);

/* =========  TOOLTIP on KPI cards (hover) ========= */
document.querySelectorAll('.kpi-card').forEach(card => {
  card.style.cursor = 'default';
  card.addEventListener('mouseenter', () => {
    card.style.borderColor = 'rgba(245,197,24,.35)';
    card.style.transform = 'scale(1.03)';
    card.style.transition = 'all .25s';
  });
  card.addEventListener('mouseleave', () => {
    card.style.borderColor = '';
    card.style.transform = '';
  });
});

/* =========  INIT  ========= */
console.log('%cChrom · Power BI Consulting', 'color:#f5c518;font-size:1.2rem;font-weight:bold;');
console.log('%c¿Quieres un dashboard como este? hola@chrom.consultoria', 'color:#8890b0');
