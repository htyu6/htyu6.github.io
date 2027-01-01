// The sun switches the whole site between day and night. The choice is kept for the other pages.
document.addEventListener('DOMContentLoaded', function () {
  var b = document.querySelector('.sun');
  if (!b) return;
  b.addEventListener('click', function () {
    var on = document.documentElement.classList.toggle('night');
    try { localStorage.sky = on ? 'night' : 'day'; } catch (e) {}
  });
});
