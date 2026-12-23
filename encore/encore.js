const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
});
nav.addEventListener('click', event => {
  if (event.target.closest('a')) {
    menu.setAttribute('aria-expanded', 'false');
    nav.classList.remove('open');
  }
});
const stages = [
  ['Assess & document', 'We inspect accessible areas, take photos and moisture readings, and explain the proposed work before you approve it.', 'media/moisture-assessment.webp', 'Thermal camera used during a moisture assessment'],
  ['Extract water', 'Once the source is controlled and access is agreed, we remove accessible water and discuss which materials can be dried or may need removal.', 'media/water-extraction.webp', 'Technician removing standing water with an extraction wand'],
  ['Dry & monitor', 'We place drying equipment as needed and return to check readings. The drying plan changes with the conditions we find.', 'media/everett-project.webp', 'Drying equipment at the documented Everett bar project'],
  ['Plan repairs', 'After mitigation, we review the remaining damage and discuss an approved repair scope for affected finishes or building materials.', 'media/repair-plan.svg', 'Illustration of a floor plan with a marked repair area']
];
const stepButtons = [...document.querySelectorAll('[data-step]')];
stepButtons.forEach(button => button.addEventListener('click', () => {
  const index = Number(button.dataset.step);
  const [title, description, image, alt] = stages[index];
  stepButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  document.querySelector('#step-count').textContent = 'Stage 0' + (index + 1) + ' of 04';
  document.querySelector('#step-title').textContent = title;
  document.querySelector('#step-description').textContent = description;
  const picture = document.querySelector('#step-image');
  picture.src = image;
  picture.alt = alt;
}));
const dialog = document.querySelector('#request-dialog');
const form = document.querySelector('#request-form');
const preview = document.querySelector('#request-preview');
document.querySelectorAll('[data-request]').forEach(button => button.addEventListener('click', () => {
  form.hidden = false;
  preview.hidden = true;
  dialog.showModal();
}));
dialog.querySelectorAll('.close').forEach(button => button.addEventListener('click', () => dialog.close()));
dialog.addEventListener('click', event => {
  if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const fields = document.querySelector('#preview-fields');
  fields.replaceChildren();
  for (const [key, label] of [['name','Name'], ['phone','Phone'], ['zip','ZIP code'], ['details','Situation']]) {
    const term = document.createElement('dt');
    const value = document.createElement('dd');
    term.textContent = label;
    value.textContent = data.get(key);
    fields.append(term, value);
  }
  form.hidden = true;
  preview.hidden = false;
  preview.querySelector('button').focus();
});
document.querySelector('#edit-request').addEventListener('click', () => {
  preview.hidden = true;
  form.hidden = false;
  form.querySelector('input').focus();
});
