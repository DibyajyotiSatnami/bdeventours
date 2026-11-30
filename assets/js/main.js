// BD Eventours — site interactions
(function () {
  var WA_NUMBER = "918822930625";

  // Sticky header background
  var header = document.getElementById("header");
  function onScroll() { header.classList.toggle("scrolled", window.scrollY > 40); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile menu
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  burger.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    burger.setAttribute("aria-expanded", open);
  });
  menu.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      menu.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  // Reveal on scroll
  var els = document.querySelectorAll(".card, .trip, .mini, .why-item, .about-grid > *, .section-head, .review-wrap, .contact-grid > *");
  els.forEach(function (el) { el.classList.add("reveal"); });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("in"); });
  }

  // Gallery lightbox
  document.querySelectorAll(".masonry img").forEach(function (img) {
    img.addEventListener("click", function () {
      var box = document.createElement("div");
      box.className = "lightbox";
      box.innerHTML = '<img alt="">';
      box.firstChild.src = img.src;
      box.firstChild.alt = img.alt;
      box.addEventListener("click", function () { box.remove(); });
      document.body.appendChild(box);
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { var lb = document.querySelector(".lightbox"); if (lb) lb.remove(); }
  });

  // Enquiry form -> WhatsApp
  var form = document.getElementById("enquiry");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form);
    var text =
      "Hi BD Eventours! I'd like to enquire.\n" +
      "Name: " + d.get("name") + "\n" +
      "Interested in: " + d.get("interest") + "\n" +
      "Travellers: " + d.get("people") + "\n" +
      "Preferred dates: " + (d.get("dates") || "Flexible") +
      (d.get("msg") ? "\nMessage: " + d.get("msg") : "");
    window.open("https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text), "_blank", "noopener");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
