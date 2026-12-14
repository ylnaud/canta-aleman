/* AdSense solo se carga con un ID real configurado y consentimiento previo. */
(function () {
  "use strict";
  var configEl = document.getElementById("monetization-config");
  if (!configEl) return;
  var config;
  try { config = JSON.parse(configEl.textContent); } catch (e) { return; }
  if (!config.adsensePublisherId) return;
  var KEY = "canta-aleman:ads-consent";
  function loadAds() {
    document.querySelectorAll("[data-ad-slot]").forEach(function (box) {
      if (box.dataset.loaded) return;
      box.dataset.loaded = "1";
      box.hidden = false;
      var ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.dataset.adClient = config.adsensePublisherId;
      ins.dataset.adSlot = box.dataset.adSlot;
      ins.dataset.adFormat = "auto";
      ins.dataset.fullWidthResponsive = "true";
      box.appendChild(ins);
    });
    var script = document.createElement("script");
    script.async = true;
    script.crossOrigin = "anonymous";
    script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(config.adsensePublisherId);
    script.onload = function () {
      document.querySelectorAll(".adsbygoogle").forEach(function () {
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
      });
    };
    document.head.appendChild(script);
  }
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) {}
  if (choice === "accepted") { loadAds(); return; }
  if (choice === "rejected") return;
  var banner = document.createElement("section");
  banner.className = "consent";
  banner.setAttribute("aria-label", "Consentimiento de publicidad");
  banner.innerHTML = "<p>Usamos publicidad de Google AdSense para mantener la versión gratuita. Solo se cargará si aceptas. <a href=\"privacidad/\">Privacidad</a></p>" +
    "<div class=\"actions\"><button type=\"button\" data-consent=\"accepted\" class=\"primary\">Aceptar anuncios</button>" +
    "<button type=\"button\" data-consent=\"rejected\">Rechazar</button></div>";
  document.body.appendChild(banner);
  banner.addEventListener("click", function (event) {
    var value = event.target && event.target.dataset && event.target.dataset.consent;
    if (!value) return;
    try { localStorage.setItem(KEY, value); } catch (e) {}
    banner.remove();
    if (value === "accepted") loadAds();
  });
})();
