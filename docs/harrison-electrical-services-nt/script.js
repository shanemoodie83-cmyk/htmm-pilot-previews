document.getElementById('year').textContent = new Date().getFullYear();
window.addEventListener('scroll', function () {
  var h = document.querySelector('.head');
  if (h) h.classList.toggle('scrolled', window.scrollY > 8);
});

/* Quote form (site-standard v1) — Web3Forms */
(function () {
  var qf = document.getElementById('quote-form');
  if (!qf) return;
  qf.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var status = qf.querySelector('.q-status');
    var btn = qf.querySelector('button[type="submit"]');
    if (!status || !btn) return;
    status.textContent = 'Sending…';
    status.className = 'q-status sending';
    btn.disabled = true;
    fetch(qf.action || 'https://api.web3forms.com/submit', {
      method: 'POST',
      body: new FormData(qf),
      headers: { 'Accept': 'application/json' }
    }).then(function (res) {
      if (!res.ok) throw new Error('HTTP ' + res.status);
      status.textContent = "Thanks — your enquiry has been sent. We'll be in touch shortly.";
      status.className = 'q-status success';
      qf.reset();
    }).catch(function () {
      status.textContent = 'Sorry — something went wrong. Please call us instead.';
      status.className = 'q-status error';
    }).finally(function () {
      btn.disabled = false;
    });
  });
})();
