(function () {
  var hero = document.querySelector('.hero');
  var heat = document.getElementById('heat');
  var stage = document.querySelector('.stage');
  var tip = document.querySelector('.tip');

  // three stops, so that blue turns into orange through a pale haze
  var stops = {
    sky1: [[118, 190, 217], [221, 228, 216], [239, 126, 60]],
    sky2: [[230, 243, 244], [255, 238, 200], [255, 224, 156]],
    sun: [[255, 226, 138], [255, 212, 88], [255, 192, 40]]
  };

  function setHeat(v) {
    document.documentElement.style.setProperty('--h', v);
    var n = v < .5 ? 0 : 1, t = v * 2 - n;
    Object.keys(stops).forEach(function (k) {
      var c = stops[k][n].map(function (a, i) { return Math.round(a + (stops[k][n + 1][i] - a) * t); });
      hero.style.setProperty('--' + k, 'rgb(' + c.join(',') + ')');
    });
  }
  heat.addEventListener('input', function () { setHeat(heat.value / 100); });
  setHeat(heat.value / 100);

  function show(a) {
    var box = a.getBoundingClientRect();
    var s = stage.getBoundingClientRect();
    var paper = document.querySelector(a.getAttribute('href'));
    tip.innerHTML = '<strong></strong>';
    tip.firstChild.textContent = paper.querySelector('h3').textContent;
    tip.appendChild(document.createTextNode(paper.querySelector('.status').textContent));
    tip.hidden = false;
    var half = tip.offsetWidth / 2 + 12;
    var x = box.left - s.left + box.width / 2 + stage.scrollLeft;
    tip.style.left = Math.min(Math.max(x, half + stage.scrollLeft), stage.scrollLeft + s.width - half) + 'px';
    tip.style.top = box.bottom - s.top + 10 + 'px';
  }
  stage.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') show(a); });
    a.addEventListener('focus', function () { if (a.matches(':focus-visible')) show(a); });
    a.addEventListener('pointerleave', function () { tip.hidden = true; });
    a.addEventListener('blur', function () { tip.hidden = true; });
  });
  stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) * 0.6;
})();
