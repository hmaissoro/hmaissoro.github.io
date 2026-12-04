/* Curve picture of the home page (_layouts/home.liquid, svg#curves).
   Simulated daily solar production curves: one curve per day, consecutive days related through an AR(1)
   amplitude. Smooth bell-shaped profile, plus one zone around midday where passing clouds make the curves
   rough. Cloud roughness is a random Fourier series whose coefficients decay like k^-(h+1/2), where h is the
   local regularity. The seed is fixed, so the picture is the same on every visit. */
(function () {
  "use strict";
  var s = document.getElementById("curves");
  if (!s) return;

  var seed = 20251;
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function gauss() {
    return Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
  }

  var N = 260,
    K = 14,
    F = 90;
  var T0 = 4,
    T1 = 22; // hours shown on the x axis
  var SR = 6,
    SS = 20.5; // sunrise and sunset
  var Z0 = 10.5,
    Z1 = 15.5; // rough zone around midday
  var HR = 0.25; // local regularity inside the rough zone
  var BLUE = 3; // index of the curve followed closely

  function hour(i) {
    return T0 + ((T1 - T0) * i) / (N - 1);
  }
  function bell(t) {
    return t <= SR || t >= SS ? 0 : Math.pow(Math.sin((Math.PI * (t - SR)) / (SS - SR)), 1.6);
  }
  function range(n, f) {
    var a = [];
    for (var i = 0; i < n; i++) a.push(f(i));
    return a;
  }

  function rough(a) {
    var co = [],
      nrm = 0;
    for (var k = 1; k <= F; k++) {
      var w = Math.pow(k, -(HR + 0.5));
      co.push([gauss() * w, gauss() * w]);
      nrm += w * w;
    }
    nrm = Math.sqrt(nrm);
    return range(N, function (i) {
      var t = hour(i);
      if (t < Z0 || t > Z1) return 0;
      var u = (t - Z0) / (Z1 - Z0),
        v = 0;
      for (var k = 1; k <= F; k++) v += co[k - 1][0] * Math.sin(2 * Math.PI * k * u) + co[k - 1][1] * Math.cos(2 * Math.PI * k * u);
      return ((a * v) / nrm) * Math.pow(Math.sin(Math.PI * u), 0.7);
    });
  }

  var common = rough(0.16);
  var paths = [],
    amp = 0.9;
  for (var k = 0; k < K; k++) {
    amp = Math.min(1, Math.max(0.6, 0.9 + 0.6 * (amp - 0.9) + 0.07 * gauss()));
    var own = rough(0.16);
    paths.push(
      range(N, function (i) {
        var t = hour(i),
          c = 0;
        if (t >= Z0 && t <= Z1) {
          var u = (t - Z0) / (Z1 - Z0);
          c = Math.min(0.7, Math.max(0, 0.15 * Math.pow(Math.sin(Math.PI * u), 0.7) + common[i] + own[i]));
        }
        return amp * bell(t) * (1 - c);
      })
    );
  }
  var mean = range(N, function (i) {
    var m = 0;
    for (var k = 0; k < K; k++) m += paths[k][i];
    return m / K;
  });
  var obs = [];
  for (var j = 0; j < 40; j++) {
    var i = Math.floor((0.06 + 0.88 * rnd()) * (N - 1));
    obs.push([i, paths[BLUE][i] + gauss() * 0.03]);
  }
  var lo = -0.04,
    hi = 0;
  paths.forEach(function (p) {
    p.forEach(function (v) {
      if (v > hi) hi = v;
    });
  });
  hi += 0.03;

  function draw() {
    var W = s.clientWidth,
      H = s.clientHeight;
    if (!W || !H) return;
    var mx = Math.max(16, W * 0.05),
      mt = 14,
      mb = 26;
    function Xt(t) {
      return mx + ((W - 2 * mx) * (t - T0)) / (T1 - T0);
    }
    function X(i) {
      return Xt(hour(i));
    }
    function Y(v) {
      return mt + (H - mt - mb) * (1 - (v - lo) / (hi - lo));
    }
    function line(p) {
      return (
        "M" +
        p
          .map(function (v, i) {
            return X(i).toFixed(1) + "," + Y(v).toFixed(1);
          })
          .join("L")
      );
    }
    var show = W < 520 ? 8 : K;
    var o =
      '<rect x="' +
      Xt(Z0).toFixed(1) +
      '" y="0" width="' +
      (Xt(Z1) - Xt(Z0)).toFixed(1) +
      '" height="' +
      (H - mb + 4) +
      '" fill="var(--acc)" fill-opacity=".1"/>';
    o +=
      '<line x1="' +
      mx +
      '" x2="' +
      (W - mx) +
      '" y1="' +
      Y(0).toFixed(1) +
      '" y2="' +
      Y(0).toFixed(1) +
      '" stroke="var(--ink)" stroke-opacity=".25"/>';
    (W < 520 ? [6, 12, 18] : [6, 9, 12, 15, 18, 21]).forEach(function (h) {
      o += '<text x="' + Xt(h).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="12" fill="var(--mute)">' + h + "h</text>";
    });
    for (var k = 0; k < show; k++) {
      if (k !== BLUE) o += '<path d="' + line(paths[k]) + '" fill="none" stroke="var(--ink)" stroke-opacity=".16" stroke-width="1"/>';
    }
    o += '<path d="' + line(paths[BLUE]) + '" fill="none" stroke="var(--acc)" stroke-width="1.6" stroke-linejoin="round"/>';
    o += '<path d="' + line(mean) + '" fill="none" stroke="var(--ink)" stroke-width="1.8" stroke-opacity=".85" stroke-linejoin="round"/>';
    obs.forEach(function (d) {
      o +=
        '<circle cx="' + X(d[0]).toFixed(1) + '" cy="' + Y(d[1]).toFixed(1) + '" r="2.6" fill="var(--bg)" stroke="var(--acc)" stroke-width="1.3"/>';
    });
    s.innerHTML = o;
  }

  if (window.ResizeObserver) new ResizeObserver(draw).observe(s);
  else window.addEventListener("resize", draw);
  draw();
})();
