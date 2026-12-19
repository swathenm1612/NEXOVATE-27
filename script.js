// NEXOVATE'27 countdown — event begins 21 January 2027, 09:00 IST.
const eventDate = new Date('2027-01-21T09:00:00+05:30').getTime();
const pad = value => String(value).padStart(2, '0');
function updateCountdown(){
  const now = Date.now();
  let diff = Math.max(0, eventDate - now);
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const seconds = Math.floor(diff / 1000);
  document.getElementById('days').textContent = pad(days);
  document.getElementById('hours').textContent = pad(hours);
  document.getElementById('minutes').textContent = pad(minutes);
  document.getElementById('seconds').textContent = pad(seconds);
}
updateCountdown(); setInterval(updateCountdown, 1000);
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
toggle.addEventListener('click', () => { const open = links.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
links.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { links.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); }));
// Placeholder links are intentionally prevented until official URLs are supplied.
document.querySelectorAll('[data-placeholder-link]').forEach(link => link.addEventListener('click', event => { event.preventDefault(); alert('This link will be activated when the official details are provided.'); }));
