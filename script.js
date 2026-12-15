const themeBtn = document.querySelector('#themeBtn');

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  themeBtn.textContent = document.body.classList.contains('dark') ? 'Mode clair' : 'Mode sombre';
});

const form = document.querySelector('#contactForm');

form.addEventListener('submit', event => {
  event.preventDefault();
  document.querySelector('#formMsg').textContent = 'Formulaire validé côté navigateur. Pour envoyer réellement le message, un service backend est nécessaire.';
  form.reset();
});