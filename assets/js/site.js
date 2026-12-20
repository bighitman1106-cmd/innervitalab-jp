(function () {
  var header = document.getElementById('site-header');
  var btn = document.querySelector('.nav-toggle');
  if (!header || !btn) return;
  function setOpen(open) {
    if (open) header.classList.add('is-open'); else header.classList.remove('is-open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  btn.addEventListener('click', function () {
    setOpen(!header.classList.contains('is-open'));
  });
  document.querySelectorAll('#site-nav a').forEach(function (a) {
    a.addEventListener('click', function () { setOpen(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();
