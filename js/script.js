const burger = document.querySelector('.header__burger');
const nav = document.querySelector('.header__nav');
const overlay = document.querySelector('.overlay');
const navLinks = document.querySelectorAll('.header__nav-link');

function closeMenu() {
  burger.classList.remove('header__burger--active');
  nav.classList.remove('header__nav--active');
  overlay.classList.remove('overlay--active');
}

burger.addEventListener('click', function () {
  burger.classList.toggle('header__burger--active');
  nav.classList.toggle('header__nav--active');
  overlay.classList.toggle('overlay--active');
});

overlay.addEventListener('click', closeMenu);

navLinks.forEach(function (link) {
  link.addEventListener('click', closeMenu);
});