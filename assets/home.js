const choices = document.querySelectorAll('[data-example]');
const samples = document.querySelectorAll('[data-sample]');
for (const button of choices) {
  button.addEventListener('click', () => {
    for (const choice of choices) choice.setAttribute('aria-pressed', String(choice === button));
    for (const sample of samples) sample.hidden = sample.dataset.sample !== button.dataset.example;
  });
}

const menu = document.querySelector('#menu');
const toggle = document.querySelector('#toggle');
function setMenu(open) {
  menu.hidden = !open;
  toggle.setAttribute('aria-expanded', String(open));
}
toggle.addEventListener('click', () => setMenu(menu.hidden));
document.addEventListener('click', event => {
  if (!toggle.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (!menu.hidden && event.key === 'Escape') {
    setMenu(false);
    toggle.focus();
  }
});
document.querySelector('header').addEventListener('focusout', event => {
  if (!event.currentTarget.contains(event.relatedTarget)) setMenu(false);
});
