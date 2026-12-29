'use strict';
/* Quote form (site-standard v1) — Web3Forms. Placeholder access key: sends nothing until the real key is added. */
(function () {
  var form = document.querySelector('#quote form');
  var notice = document.querySelector('#form-note');
  var btn = form && form.querySelector('button[type="submit"]');
  if (!form || !notice || !btn) return;
  btn.disabled = false;
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    notice.textContent = 'Sending…';
    notice.className = 'form-note sending';
    btn.disabled = true;
    fetch(form.action || 'https://api.web3forms.com/submit', {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (!res.ok || data.success === false) throw new Error('Web3Forms: ' + (data.message || res.status));
        notice.textContent = "Thanks — your enquiry has been sent. We'll be in touch shortly.";
        notice.className = 'form-note success';
        form.reset();
      });
    }).catch(function () {
      notice.textContent = 'Sorry — something went wrong. Please call us instead.';
      notice.className = 'form-note error';
    }).finally(function () {
      btn.disabled = false;
    });
  });
})();
