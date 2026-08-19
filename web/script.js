const menuToggle = document.querySelector('#menu-toggle');
const mainNav = document.querySelector('#main-nav');
const dialog = document.querySelector('#quote-dialog');
const closeDialog = document.querySelector('#dialog-close');
const quoteButtons = document.querySelectorAll('.open-quote');
const quoteForm = document.querySelector('#quote-form');
const formSuccess = document.querySelector('#form-success');

menuToggle.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', isOpen);
  menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
});

document.querySelectorAll('.main-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  });
});

quoteButtons.forEach((button) => {
  button.addEventListener('click', (event) => {
    event.preventDefault();
    formSuccess.hidden = true;
    quoteForm.hidden = false;
    dialog.showModal();
  });
});

closeDialog.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});

quoteForm.addEventListener('submit', (event) => {
  event.preventDefault();
  quoteForm.hidden = true;
  formSuccess.hidden = false;
});
