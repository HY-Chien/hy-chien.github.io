const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
menu.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('open');
  menu.setAttribute('aria-expanded','false');
}));
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ links.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }});
const topButton = document.querySelector('#top');
function updateTop(){ topButton.classList.toggle('show', window.scrollY > 350); }
window.addEventListener('scroll', updateTop, {passive:true}); updateTop();
document.querySelector('#year').textContent = new Date().getFullYear();
// 預留圖檔：放入指定路徑後，圖片將自動取代佔位文字。
document.querySelectorAll('[data-image]').forEach(frame => {
  const img = new Image();
  img.alt = (frame.querySelector('small')?.textContent || '圖片').replace('預留區','');
  img.onload = () => { frame.replaceChildren(img); };
  img.src = frame.dataset.image;
});
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if(entry.isIntersecting){ entry.target.classList.add('reveal-ready'); observer.unobserve(entry.target); }
  }), {threshold:.12});
  document.querySelectorAll('.section-head,.project,.timeline,.skills,.certificate').forEach(el => observer.observe(el));
}

// Highlight the section currently in view.
const sectionLinks = [...links.querySelectorAll('a')];
function updateNav() {
  let active = sectionLinks[0];
  for (const link of sectionLinks) {
    const target = document.querySelector(link.getAttribute('href'));
    if (target && target.getBoundingClientRect().top <= 145) active = link;
  }
  sectionLinks.forEach(link => { if (link === active) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
}
window.addEventListener('scroll', updateNav, { passive: true });
updateNav();
