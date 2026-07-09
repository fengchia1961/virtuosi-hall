/* Hero driver: scroll-zoom + mouse parallax for the desktop gallery-wall hero.
   rAF loop with lerp smoothing so the zoom/pan settle without jank. */
(function () {
  function lerp(a, b, t) { return a + (b - a) * t; }

  function initHeroZoom() {
    var wall = document.querySelector("[data-hero-wall]");
    var track = document.querySelector("[data-hero-scroll-track]");
    if (!wall || !track) return;

    var p = 0, tp = 0;
    var mx = 0, my = 0, tmx = 0, tmy = 0;
    var raf = null;

    window.addEventListener("mousemove", function (e) {
      if (window.innerWidth < 900) return;
      var w = window.innerWidth || 1200;
      var h = window.innerHeight || 800;
      var nx = (e.clientX / w) * 2 - 1;
      var ny = (e.clientY / h) * 2 - 1;
      tmx = nx * -34;
      tmy = ny * -18;
    }, { passive: true });
    window.addEventListener("mouseleave", function () { tmx = 0; tmy = 0; });

    function frame() {
      raf = requestAnimationFrame(frame);

      var y = window.scrollY || document.documentElement.scrollTop || 0;
      var vh = window.innerHeight || 800;
      tp = Math.max(0, Math.min(y / vh, 1));

      p = lerp(p, tp, 0.14);
      mx = lerp(mx, tmx, 0.08);
      my = lerp(my, tmy, 0.08);
      if (Math.abs(p - tp) < 0.0005) p = tp;

      var damp = 1 - p;
      var scale = 1 + Math.pow(p, 1.12) * 2.4;
      wall.style.transform =
        "translate3d(" + (mx * damp).toFixed(2) + "px," + (my * damp).toFixed(2) + "px,0) scale(" + scale.toFixed(4) + ")";

      var fade = Math.max(0, 1 - p * 2.4);
      var fades = document.querySelectorAll("[data-hero-fade]");
      for (var i = 0; i < fades.length; i++) fades[i].style.opacity = String(fade);
    }
    raf = requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHeroZoom);
  } else {
    initHeroZoom();
  }
})();
