(function () {
  "use strict";

  /* ===== Mobile nav ===== */
  var navToggle = document.querySelector("[data-nav-toggle]");
  var navPanelWrap = document.querySelector("[data-nav-panel-wrap]");

  function openNav() {
    navPanelWrap.hidden = false;
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "關閉選單");
    document.body.style.overflow = "hidden";
  }
  function closeNav() {
    navPanelWrap.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "開啟選單");
    document.body.style.overflow = "";
  }
  if (navToggle && navPanelWrap) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      if (isOpen) closeNav(); else openNav();
    });
    navPanelWrap.querySelectorAll("a, [data-nav-backdrop]").forEach(function (el) {
      el.addEventListener("click", closeNav);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 900) closeNav();
    });
  }

  /* ===== Video lightbox ===== */
  var videoCover = document.querySelector("[data-open-video]");
  var videoLightbox = document.querySelector("[data-video-lightbox]");
  var videoCloseEls = document.querySelectorAll("[data-close-video]");
  var videoIframe = videoLightbox ? videoLightbox.querySelector("iframe") : null;
  var YT_SRC = "https://www.youtube-nocookie.com/embed/SqNU4xKMAgI?autoplay=1&rel=0&playsinline=1";

  function openVideo() {
    if (!videoLightbox) return;
    if (videoIframe) videoIframe.src = YT_SRC;
    videoLightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeVideo() {
    if (!videoLightbox) return;
    videoLightbox.hidden = true;
    if (videoIframe) videoIframe.src = "";
    document.body.style.overflow = "";
  }
  if (videoCover) videoCover.addEventListener("click", openVideo);
  videoCloseEls.forEach(function (el) { el.addEventListener("click", closeVideo); });
  if (videoLightbox) {
    videoLightbox.querySelector("[data-video-frame]").addEventListener("click", function (e) {
      e.stopPropagation();
    });
  }

  /* ===== Life / events scroller ===== */
  var lifeScroller = document.querySelector("[data-life-scroller]");
  var lifePrev = document.querySelector("[data-life-prev]");
  var lifeNext = document.querySelector("[data-life-next]");
  function scrollLife(dir) {
    if (!lifeScroller) return;
    lifeScroller.scrollBy({ left: dir * Math.round(lifeScroller.clientWidth * 0.8), behavior: "smooth" });
  }
  if (lifePrev) lifePrev.addEventListener("click", function () { scrollLife(-1); });
  if (lifeNext) lifeNext.addEventListener("click", function () { scrollLife(1); });
})();
