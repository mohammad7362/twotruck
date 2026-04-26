const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.site-nav a');
const quoteForm = document.querySelector('.quote-form');
const feedback = document.querySelector('.form-feedback');
const revealItems = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.counter');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = siteNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      siteNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.18 }
);

revealItems.forEach((item) => revealObserver.observe(item));

let countersStarted = false;

const animateCounter = (el) => {
  const target = Number(el.dataset.target || 0);
  let current = 0;
  const duration = 1300;
  const stepTime = 16;
  const increment = Math.max(1, Math.round((target * stepTime) / duration));

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = String(current);
  }, stepTime);
};

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersStarted) {
        counters.forEach((counter) => animateCounter(counter));
        countersStarted = true;
      }
    });
  },
  { threshold: 0.4 }
);

if (counters.length) {
  counterObserver.observe(counters[0]);
}

if (quoteForm && feedback) {
  quoteForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const name = String(formData.get('name') || '').trim();
    const phone = String(formData.get('phone') || '').trim();
    const pickup = String(formData.get('pickup') || '').trim();
    const dropoff = String(formData.get('dropoff') || '').trim();

    if (!name || !phone || !pickup || !dropoff) {
      feedback.textContent = 'Please fill in all required fields before sending your request.';
      feedback.classList.add('error');
      feedback.classList.remove('success');
      return;
    }

    feedback.textContent = 'Thanks. Your quote request has been prepared. We will contact you shortly.';
    feedback.classList.add('success');
    feedback.classList.remove('error');
    quoteForm.reset();
  });
}

const year = document.getElementById('year');
if (year) {
  year.textContent = String(new Date().getFullYear());
}
