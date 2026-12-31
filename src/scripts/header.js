// Header and mobile menu, on every page
const $ = (s) => document.querySelector(s);
const nav = $('#nav'), menu = $('#mpanel'), burger = $('.burger'), stack = $('.stack');
const hero = $('.skh') || $('.ost') || $('.hero');

// Dark header text once you scroll past the hero; hide the header while the stacked cards pass under it
const pastHero = () => scrollY > hero.offsetHeight - 80;
const onScroll = () => {
  nav.classList.toggle('d', pastHero());
  if (!stack) return;
  const r = stack.getBoundingClientRect();
  nav.classList.toggle('hide', r.top <= 2 && r.bottom > innerHeight * .5 && !menu.classList.contains('open'));
};
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Mobile menu
const setMenu = (open) => {
  burger.setAttribute('aria-expanded', open);
  menu.classList.toggle('open', open);
  nav.classList.toggle('d', open || pastHero());
  document.body.style.overflow = open ? 'hidden' : '';
};
burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// Personal / Business switch
const sides = [...document.querySelectorAll('.seg button')];
sides.forEach((b) => b.addEventListener('click', () => {
  sides.forEach((x) => x.setAttribute('aria-pressed', x === b));
  if (b.dataset.href) location.href = b.dataset.href;
}));
