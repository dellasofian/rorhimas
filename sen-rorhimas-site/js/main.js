/* ============ EDIT THESE ============ */
const CONFIG = {
  // WhatsApp number in international format, digits only. Cambodia = 855, drop the leading 0.
  // PLACEHOLDER: confirm which number is on WhatsApp (e.g. 010 915 009 -> 85510915009).
  whatsapp: "855XXXXXXXX",
  // Number shown for normal phone calls (digits only, international format).
  phone: "855XXXXXXXX",
  // PLACEHOLDER: paste your Facebook page link.
  facebook: "https://www.facebook.com/",
  // Prices: leave a product empty to show "ask us". Example: "dried-fish": "$5 / kg"
  prices: {
    "dried-fish": "",
    "marinated-fish": "",
    "crispy-fish": "",
    "fish-eggs": "",
    "beef": "",
    "vacuum-packs": ""
  }
};
/* ====================================== */

const PRICE_ASK = { en: "Price: ask us", km: "សួរតម្លៃ" };
const PRICE_LABEL = { en: "Price: ", km: "តម្លៃ៖ " };
let currentLang = "en";

function waUrl(message) {
  return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(message || "Hello");
}

function setupLinks() {
  document.querySelectorAll(".js-wa").forEach(function (a) {
    a.href = waUrl(a.dataset.waMessage);
    a.target = "_blank";
    a.rel = "noopener";
  });
  document.querySelectorAll(".js-phone").forEach(function (a) {
    a.href = "tel:+" + CONFIG.phone;
    a.textContent = "+" + CONFIG.phone;
  });
  document.querySelectorAll(".js-facebook").forEach(function (a) {
    a.href = CONFIG.facebook;
  });
}

function renderPrices(lang) {
  document.querySelectorAll(".js-price").forEach(function (el) {
    var value = CONFIG.prices[el.dataset.product];
    el.textContent = value ? PRICE_LABEL[lang] + value : PRICE_ASK[lang];
  });
}

function setLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "km" ? "km" : "en";
  document.querySelectorAll("[data-en]").forEach(function (el) {
    var text = el.getAttribute("data-" + lang);
    if (text) el.innerHTML = text;
  });
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.classList.toggle("is-active", b.dataset.lang === lang);
  });
  renderPrices(lang);
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

function setupGallery() {
  var track = document.getElementById("gallery-track");
  var prev = document.getElementById("gal-prev");
  var next = document.getElementById("gal-next");
  if (!track || !prev || !next) return;
  var step = function () { return Math.min(track.clientWidth * 0.8, 380); };
  prev.addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
  next.addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
}

document.addEventListener("DOMContentLoaded", function () {
  setupLinks();
  setupGallery();
  document.getElementById("year").textContent = new Date().getFullYear();
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.dataset.lang); });
  });
  var saved = "en";
  try { saved = localStorage.getItem("lang") || "en"; } catch (e) {}
  setLang(saved === "km" ? "km" : "en");
});
