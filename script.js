// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Reveal sections on scroll
const revealTargets = document.querySelectorAll('.card, .panel, .why-grid > div, .product-list > div');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach(el => { el.classList.add('reveal'); io.observe(el); });
}

// Contact form: opens the visitor's email app with the message filled in.
// Replace with a form service or backend endpoint when the site goes live.
const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(form);
  const tr = document.documentElement.lang === 'tr';
  const L = tr
    ? { subj: 'Web sitesi talebi', name: 'Ad Soyad', company: 'Firma', email: 'E-posta', phone: 'Telefon',
        done: 'Teşekkürler! E-posta uygulamanız mesajınız hazır olarak açılacaktır.' }
    : { subj: 'Website enquiry', name: 'Name', company: 'Company', email: 'Email', phone: 'Phone',
        done: 'Thank you! Your email app should now open with your message ready to send.' };
  const subject = `${L.subj}: ${d.get('topic')}`;
  const body = [
    `${L.name}: ${d.get('name')}`,
    `${L.company}: ${d.get('company') || '-'}`,
    `${L.email}: ${d.get('email')}`,
    `${L.phone}: ${d.get('phone') || '-'}`,
    '',
    d.get('message')
  ].join('\n');
  window.location.href = `mailto:info@linkmach.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  note.textContent = L.done;
});
