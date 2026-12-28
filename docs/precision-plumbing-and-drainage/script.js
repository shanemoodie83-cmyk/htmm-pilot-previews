'use strict';
const form = document.querySelector('#quote form');
const notice = document.querySelector('#form-note');
form.addEventListener('submit', event => {
  event.preventDefault();
  notice.textContent = 'Sample fields complete. No enquiry was sent.';
});
form.querySelector('button[type="submit"]').disabled = false;
