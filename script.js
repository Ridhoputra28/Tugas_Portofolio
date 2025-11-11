window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const section1 = document.querySelector('.section1');
  const section2 = document.querySelector('.section2');

  if (scrollY > window.innerHeight / 2) {
    section1.classList.add('hide');
    section2.classList.add('show');
  } else {
    section1.classList.remove('hide');
    section2.classList.remove('show');
  }
});
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const section1 = document.querySelector('.section1');
  const section2 = document.querySelector('.section2');
  const footer = document.querySelector('.footer');

  if (scrollY > window.innerHeight / 2) {
    section1.classList.add('hide');
    section2.classList.add('show');
  } else {
    section1.classList.remove('hide');
    section2.classList.remove('show');
  }

  // Saat hampir di bawah halaman, tampilkan footer
  const nearBottom =
    window.innerHeight + window.scrollY >= document.body.offsetHeight - 100;

  if (nearBottom) {
    footer.classList.add('show');
  } else {
    footer.classList.remove('show');
  }
});
