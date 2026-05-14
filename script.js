const skillBars = document.querySelectorAll('.skill-fill');

window.addEventListener('load', () => {

  skillBars.forEach(bar => {
    bar.style.width = bar.dataset.width;
  });

});

window.addEventListener('scroll', () => {

  const header = document.querySelector('header');

  if (window.scrollY > 50) {

    header.style.boxShadow =
      '0 5px 20px rgba(0,0,0,0.08)';

  } else {

    header.style.boxShadow = 'none';

  }

});