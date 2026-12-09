// Automatic slideshow
const slides = document.querySelectorAll('.slide');
const dotsBox = document.getElementById('dots');
let current = 0, timer;
slides.forEach((_, i) => {
  const d = document.createElement('span');
  d.addEventListener('click', () => { show(i); restart(); });
  dotsBox.appendChild(d);
});
function show(n) {
  current = (n + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === current));
  dotsBox.querySelectorAll('span').forEach((d, i) => d.classList.toggle('on', i === current));
}
function restart() { clearInterval(timer); timer = setInterval(() => show(current + 1), 3500); }
document.querySelector('.next').addEventListener('click', () => { show(current + 1); restart(); });
document.querySelector('.prev').addEventListener('click', () => { show(current - 1); restart(); });
show(0); restart();

// Progress bars: animate when scrolled into view, and on Replay
const fills = document.querySelectorAll('.fill');
function fillBars() { fills.forEach(f => f.style.width = f.dataset.value + '%'); }
function replay() { fills.forEach(f => f.style.width = '0'); setTimeout(fillBars, 100); }
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { fillBars(); o.disconnect(); } }, { threshold: .4 })
  .observe(document.getElementById('skills'));
document.getElementById('replay').addEventListener('click', replay);

// Collapsible sections
document.querySelectorAll('.collapsible').forEach(btn => {
  btn.addEventListener('click', () => {
    const panel = btn.nextElementSibling;
    const open = btn.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
    panel.style.maxHeight = open ? panel.scrollHeight + 'px' : null;
  });
});

// Side navigation: highlight current section, mobile toggle
const links = document.querySelectorAll('.sidenav a');
const sideNav = document.getElementById('sidenav');
const toggle = document.getElementById('navToggle');
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', sideNav.classList.toggle('open'));
});
links.forEach(a => a.addEventListener('click', () => sideNav.classList.remove('open')));
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle('current', a.getAttribute('href') === '#' + en.target.id));
  });
}, { threshold: .5 });
document.querySelectorAll('main section').forEach(s => spy.observe(s));

// Form validation
document.getElementById('joinForm').addEventListener('submit', e => {
  e.preventDefault();
  const msg = document.getElementById('formMsg');
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const pw = document.getElementById('pw').value;
  msg.className = 'msg err';
  if (!name) msg.textContent = 'Enter your name.';
  else if (!/^\S+@\S+\.\S+$/.test(email)) msg.textContent = 'Enter a valid email address.';
  else if (pw.length < 6) msg.textContent = 'Password must be at least 6 characters.';
  else { msg.className = 'msg ok'; msg.textContent = 'Thanks, ' + name + '. You are signed up.'; e.target.reset(); }
});
