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

// Contact form: sends submissions by email through FormSubmit (formsubmit.co).
// The first submission triggers a one-time activation email to the address below.
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/sukru@linkmakine.com';
const form = document.getElementById('contact-form');
const note = document.getElementById('form-note');
const tr = document.documentElement.lang === 'tr';
const L = tr
  ? { subj: 'Web sitesi talebi', sending: 'Gönderiliyor…',
      done: 'Teşekkürler! Mesajınız bize ulaştı, en kısa sürede dönüş yapacağız.',
      fail: 'Mesaj gönderilemedi. Lütfen daha sonra tekrar deneyin veya bize doğrudan e-posta gönderin.' }
  : { subj: 'Website enquiry', sending: 'Sending…',
      done: 'Thank you! Your message has been sent and we will get back to you soon.',
      fail: 'Sorry, the message could not be sent. Please try again later or email us directly.' };
form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = new FormData(form);
  if (d.get('_honey')) return; // bot trap
  const btn = form.querySelector('button[type=submit]');
  btn.disabled = true;
  note.style.color = '';
  note.textContent = L.sending;
  const payload = {
    name: d.get('name'),
    company: d.get('company') || '-',
    email: d.get('email'),
    phone: d.get('phone') || '-',
    topic: d.get('topic'),
    message: d.get('message'),
    language: tr ? 'Türkçe' : 'English',
    _subject: `${L.subj}: ${d.get('topic')} (${d.get('name')})`,
    _template: 'table'
  };
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok || String(out.success) !== 'true') throw new Error(out.message || res.status);
    note.textContent = L.done;
    form.reset();
  } catch (err) {
    note.style.color = '#B42318';
    note.textContent = L.fail;
  } finally {
    btn.disabled = false;
  }
});
