'use strict';
const form = document.querySelector('#contact-form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const fields = new FormData(form);
  document.querySelector('#contact-preview').textContent =
    `Preview only — from ${fields.get('name')} (${fields.get('email')}): ${fields.get('message')}`;
});
