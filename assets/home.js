const examples = {
  research: [
    'wzdsh run wzd-scan "Compare the brands in brief.md"',
    'Compare prices, offers, and customer complaints across competing stores.',
    'market-scan.md',
  ],
  ads: [
    'wzdsh run wzd-meta-ads "Draft ads from brief.md"',
    'Write three ad concepts, each with a hook, a visual direction, and a call to action.',
    'ad-concepts.md',
  ],
  email: [
    'wzdsh run wzd-email-audit "Audit example.com"',
    'Review the signup flow and welcome emails, then prioritize fixes for the next campaign.',
    'email-audit.md',
  ],
};

const choices = document.querySelectorAll('[data-example]');
for (const button of choices) {
  button.addEventListener('click', () => {
    for (const choice of choices) choice.setAttribute('aria-pressed', String(choice === button));
    const [command, result, file] = examples[button.dataset.example];
    document.querySelector('#command').textContent = command;
    document.querySelector('#result').textContent = result;
    document.querySelector('#draft').textContent = 'Draft → ' + file;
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
