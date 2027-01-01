// Clicking the sun switches the city between day and night.
document.addEventListener('DOMContentLoaded', function () {
  var b = document.querySelector('.sun');
  if (!b) return;
  b.addEventListener('click', function () {
    var on = document.documentElement.classList.toggle('night');
    b.setAttribute('aria-pressed', on);
  });
});
