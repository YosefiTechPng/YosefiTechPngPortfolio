// YosefiTechPng — interactivity
// 1) Mobile nav toggle
// 2) Scroll reveal animations
// 3) Auto year in footer
// 4) WhatsApp integration (floating button + dynamic links)

// ============================================================
// WHATSAPP CONFIG — EDIT THESE TWO VALUES TO GO LIVE
// Number: international format, digits only, NO "+" or spaces.
// Example: '67500000000' for PNG (+675 000 0000)
// ============================================================
window.YTP_WHATSAPP = {

  number: '67581264827',
  message: '',

};

// ============================================================
// SOCIAL LINKS CONFIG — paste your profile URLs below.
// Leave a value as '' to hide that icon everywhere automatically.
// ============================================================
window.YTP_SOCIALS = {

  facebook: 'https://www.facebook.com/1514432245088984',
  instagram: '',
  linkedin: '',

};

// ============================================================
// CONTACT FORM CONFIG
// leadsMode: 'whatsapp' opens WhatsApp with the form details prefilled.
// Switch to 'api' (and set leadsEndpoint) once a POST /api/leads
// backend exists — no other code changes needed.
// ============================================================
window.YTP_CONFIG = {

  leadsMode: 'whatsapp',
  leadsEndpoint: '/api/leads',

};

function buildWaUrl(customMessage) {

  const cfg = window.YTP_WHATSAPP || {};

  const num = (cfg.number || '').replace(/[^\d]/g, '');

  const msg = encodeURIComponent(customMessage || cfg.message || '');

  return `https://wa.me/${num}${msg ? `?text=${msg}` : ''}`;

}

document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');

  const links = document.querySelector('.nav-links');

  if (toggle && links) {

    toggle.addEventListener('click', () => links.classList.toggle('open'));

    links.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => links.classList.remove('open'))

    );

  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('visible');

        observer.unobserve(entry.target);

      }

    });

  },
   { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));
  
  // Project animations: play only while on screen, with a pause button.
  // They wait for a tap if the visitor prefers less motion or is saving data.
  const holdDemos = window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
    !!(navigator.connection && navigator.connection.saveData);

  const demoObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      const video = entry.target;

      if (!entry.isIntersecting) {

        video.pause();

      } else if (video.dataset.hold !== 'true') {

        video.play().catch(() => {});

      }

    });

  }, { threshold: 0.35 });

  document.querySelectorAll('.project-demo').forEach(demo => {

    const video = demo.querySelector('video');
    const button = demo.querySelector('.demo-toggle');

    video.muted = true;
    video.dataset.hold = String(holdDemos);

    const showState = () => {
      demo.classList.toggle('playing', !video.paused);
      button.setAttribute('aria-label', video.paused ? 'Play animation' : 'Pause animation');
    };

    video.addEventListener('play', showState);
    video.addEventListener('pause', showState);

    button.addEventListener('click', () => {

      if (video.paused) {
        video.dataset.hold = 'false';
        video.play().catch(() => {});
      } else {
        video.dataset.hold = 'true';
        video.pause();
      }

    });

    demoObserver.observe(video);

  });

  // Footer year
  document.querySelectorAll('#year, .js-year').forEach(el => {

    el.textContent = new Date().getFullYear();

  });

  // Wire social icons (anything with [data-social]) — hide if no URL configured
  const socials = window.YTP_SOCIALS || {};

  document.querySelectorAll('[data-social]').forEach(el => {

    const platform = el.getAttribute('data-social');

    const url = (socials[platform] || '').trim();

    if (url) {

      el.setAttribute('href', url);

      el.setAttribute('target', '_blank');

      el.setAttribute('rel', 'noopener');

      el.hidden = false;

    } else {

      el.hidden = true;

    }

  });

  // Wire all WhatsApp links (anything with [data-wa])
  document.querySelectorAll('[data-wa]').forEach(el => {

    const msg = el.getAttribute('data-wa-message') || '';

    el.setAttribute('href', buildWaUrl(msg));

    el.setAttribute('target', '_blank');

    el.setAttribute('rel', 'noopener');

  });

  // Inject floating WhatsApp button on every page
  if (!document.querySelector('.wa-float')) {

    const a = document.createElement('a');
    
    a.className = 'wa-float';

    a.href = buildWaUrl();

    a.target = '_blank';

    a.rel = 'noopener';

    a.setAttribute('aria-label', 'Chat with us on WhatsApp');

    a.title = 'Chat on WhatsApp';

    a.innerHTML = `
      <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" focusable="false">
        <path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
      </svg>
    `;
    document.body.appendChild(a);
  }
});

const contactForm = document.getElementById("contactForm");

if (contactForm) {

  // Pre-select the service dropdown from ?service= or ?plan= links
  // (used by the Packages and Services page CTA buttons).
  const params = new URLSearchParams(window.location.search);
  const preset = params.get('service') || params.get('plan');

  if (preset) {

    const serviceField = document.getElementById('service');
    const normalized = preset.replace(/\+/g, ' ').trim().toLowerCase();

    const match = Array.from(serviceField.options).find(opt =>
      opt.value && (opt.value.toLowerCase().includes(normalized) || normalized.includes(opt.value.toLowerCase()))
    );

    if (match) match.selected = true;

  }

  // Quote requests from the Packages page: start the message with the package name
  const plan = params.get('plan');

  if (['Starter', 'Business', 'Premium'].includes(plan)) {

    const detailsField = document.getElementById('details');

    if (!detailsField.value) detailsField.value = `I'd like a quote for the ${plan} Website package.\n\n`;

  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[\d+()\s-]{6,}$/;

  function setInvalid(fieldName, isInvalid) {

    const row = contactForm.querySelector(`[data-field="${fieldName}"]`);

    if (row) row.classList.toggle('invalid', isInvalid);

  }

  function validateForm() {

    let valid = true;

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const service = document.getElementById('service').value.trim();
    const details = document.getElementById('details').value.trim();

    const checks = [
      ['name', name.length > 0],
      ['email', emailPattern.test(email)],
      ['phone', phone === '' || phonePattern.test(phone)],
      ['service', service.length > 0],
      ['details', details.length > 0],
    ];

    checks.forEach(([field, ok]) => {
      setInvalid(field, !ok);
      if (!ok) valid = false;
    });

    return valid;

  }

  contactForm.querySelectorAll('input, select, textarea').forEach(el => {
    el.addEventListener('blur', validateForm);
  });

  contactForm.addEventListener("submit", async function(e) {

    e.preventDefault();

    if (!validateForm()) return;

    const data = {
      name: document.getElementById('name').value.trim(),
      email: document.getElementById('email').value.trim(),
      phone: document.getElementById('phone').value.trim(),
      business: document.getElementById('business').value.trim(),
      service: document.getElementById('service').value,
      budget: document.getElementById('budget').value,
      details: document.getElementById('details').value.trim(),
    };

    // Phase 1: 'whatsapp' or 'email' — pure client-side, no backend needed.
    // Phase 2: set YTP_CONFIG.leadsMode = 'api' in script.js to POST to leadsEndpoint instead.
    const mode = (window.YTP_CONFIG && window.YTP_CONFIG.leadsMode) || 'whatsapp';

    if (mode === 'api') {

      const endpoint = (window.YTP_CONFIG && window.YTP_CONFIG.leadsEndpoint) || '/api/leads';

      try {

        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (response.ok) {
          alert("Thanks! Your message has been sent — I'll respond within 24 hours.");
          contactForm.reset();
        } else {
          alert("Something went wrong sending your message. Please try WhatsApp instead.");
        }

      } catch (error) {

        alert("Server error. Please try WhatsApp instead.");

      }

    } else if (mode === 'email') {

      const subject = encodeURIComponent(`Website Inquiry from ${data.name}`);

      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone || '-'}\nBusiness: ${data.business || '-'}\nService: ${data.service}\nBudget: ${data.budget || '-'}\n\nMessage:\n${data.details}`
      );

      window.location.href = `mailto:immanuelklupi@gmail.com?subject=${subject}&body=${body}`;

    } else {

      const message =
        `Hi, I'd like a quote for a website.\n\n` +
        `Name: ${data.name}\n` +
        `Email: ${data.email}\n` +
        (data.phone ? `Phone: ${data.phone}\n` : '') +
        (data.business ? `Business: ${data.business}\n` : '') +
        `Service: ${data.service}\n` +
        (data.budget ? `Budget: ${data.budget}\n` : '') +
        `\nMessage:\n${data.details}`;

      window.open(buildWaUrl(message), '_blank', 'noopener');

    }

  });

}