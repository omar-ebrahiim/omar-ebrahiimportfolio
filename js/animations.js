/* ==========================================================================
   animations.js — AOS init + image lightbox (used on the case study page)
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- AOS init (library loaded via CDN in <head>/before </body>) ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 700,
      easing: "ease-out-cubic",
      once: true,
      offset: 60,
    });
  }

  /* ---------- Lightbox for gallery images ---------- */
  var galleryImgs = document.querySelectorAll("[data-lightbox]");
  if (!galleryImgs.length) return;

  var overlay = document.createElement("div");
  overlay.className = "lightbox-overlay";
  overlay.innerHTML =
    '<button class="lightbox-close" aria-label="Close image">&times;</button>' +
    '<img class="lightbox-img" alt="">' +
    '<div class="lightbox-caption"></div>';
  document.body.appendChild(overlay);

  var img = overlay.querySelector(".lightbox-img");
  var caption = overlay.querySelector(".lightbox-caption");
  var closeBtn = overlay.querySelector(".lightbox-close");

  function openLightbox(src, alt) {
    img.src = src;
    img.alt = alt || "";
    caption.textContent = alt || "";
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  galleryImgs.forEach(function (el) {
    el.style.cursor = "zoom-in";
    el.addEventListener("click", function () {
      openLightbox(el.getAttribute("src"), el.getAttribute("alt"));
    });
  });
  closeBtn.addEventListener("click", closeLightbox);
  overlay.addEventListener("click", function (e) {
    if (e.target === overlay) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });
})();
