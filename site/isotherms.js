// Draws isotherms behind the page header. The warm spot follows the pointer.
(function () {
  var c = document.querySelector('.iso');
  if (!c || !c.getContext) return;
  var g = c.getContext('2d'), host = c.parentElement, W, H, cell = 11, raf = 0;
  // fixed cool and warm areas: x, y, radius (share of width), strength
  var areas = [[.05, .15, .17, .75], [.27, .95, .2, -.7], [.42, .1, .13, .5], [.58, .9, .15, .65], [.98, .95, .2, -.6], [.9, .05, .12, .45], [.16, .6, .1, -.35]];
  var home = { x: .64, y: .34 }, spot = { x: home.x, y: home.y }, goal = { x: home.x, y: home.y };

  function size() {
    var r = host.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 2);
    W = r.width; H = r.height;
    c.width = W * d; c.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    draw();
  }
  function heat(x, y) {
    var v = .12 * Math.sin(x / W * 7 + y / W * 5), R = Math.max(W, 900), i, dx, dy, a;
    for (i = 0; i < areas.length; i++) {
      a = areas[i]; dx = (x - a[0] * W) / (a[2] * R); dy = (y - a[1] * H) / (a[2] * R);
      v += a[3] * Math.exp(-dx * dx - dy * dy);
    }
    dx = (x - spot.x * W) / (.13 * R); dy = (y - spot.y * H) / (.13 * R);
    return v + 1.35 * Math.exp(-dx * dx - dy * dy);
  }
  function draw() {
    var nx = Math.ceil(W / cell) + 1, ny = Math.ceil(H / cell) + 1, f = new Float32Array(nx * ny), i, j, L;
    for (j = 0; j < ny; j++) for (i = 0; i < nx; i++) f[j * nx + i] = heat(i * cell, j * cell);
    g.clearRect(0, 0, W, H);
    var r = .2 * Math.max(W, 900), glow = g.createRadialGradient(spot.x * W, spot.y * H, 0, spot.x * W, spot.y * H, r);
    glow.addColorStop(0, 'rgba(244,176,84,.30)'); glow.addColorStop(.5, 'rgba(244,176,84,.10)'); glow.addColorStop(1, 'rgba(244,176,84,0)');
    g.fillStyle = glow;
    g.fillRect(0, 0, W, H);
    for (L = -.7; L < 1.9; L += .1) {
      g.beginPath();
      for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
        var a = f[j * nx + i] - L, b = f[j * nx + i + 1] - L, d = f[(j + 1) * nx + i] - L, e = f[(j + 1) * nx + i + 1] - L;
        var p = [];
        if (a * b < 0) p.push((i + a / (a - b)) * cell, j * cell);
        if (b * e < 0) p.push((i + 1) * cell, (j + b / (b - e)) * cell);
        if (d * e < 0) p.push((i + d / (d - e)) * cell, (j + 1) * cell);
        if (a * d < 0) p.push(i * cell, (j + a / (a - d)) * cell);
        for (var k = 0; k + 3 < p.length; k += 4) { g.moveTo(p[k], p[k + 1]); g.lineTo(p[k + 2], p[k + 3]); }
      }
      var t = Math.min(Math.max((L - .35) / .95, 0), 1);
      g.strokeStyle = 'rgba(' + Math.round(150 + 98 * t) + ',' + Math.round(208 - 20 * t) + ',' + Math.round(218 - 118 * t) + ',' + (.26 + .5 * t).toFixed(2) + ')';
      g.lineWidth = 1.1;
      g.stroke();
    }
  }
  function step() {
    spot.x += (goal.x - spot.x) * .09; spot.y += (goal.y - spot.y) * .09;
    draw();
    raf = Math.abs(goal.x - spot.x) + Math.abs(goal.y - spot.y) > .002 ? requestAnimationFrame(step) : 0;
  }
  function move(x, y) { goal.x = x; goal.y = y; if (!raf) raf = requestAnimationFrame(step); }

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    host.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch' || (!e.movementX && !e.movementY)) return;
      var r = host.getBoundingClientRect();
      move((e.clientX - r.left) / W, (e.clientY - r.top) / H);
    });
    host.addEventListener('pointerleave', function () { move(home.x, home.y); });
  }
  window.addEventListener('resize', size);
  size();
})();
