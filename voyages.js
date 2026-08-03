/* ============================================================================
   AMANA TRIPS — Pages voyages : carte interactive + export PDF
   ----------------------------------------------------------------------------
   Chaque page voyage définit, AVANT de charger ce script :
     window.AMANA_TRIP = {
       center: [lat, lng], zoom: 11,
       places: [{ name, cat, day, coords:[lat,lng], note }]
     }
   cat ∈ "activite" | "mosquee" | "restaurant"
   La carte utilise Leaflet + OpenStreetMap (aucune clé requise).
   ============================================================================ */
(function () {
  "use strict";

  /* ---- Export PDF (impression navigateur) ------------------------------- */
  document.querySelectorAll("[data-pdf]").forEach(btn =>
    btn.addEventListener("click", () => window.print())
  );

  /* ---- Carte ------------------------------------------------------------ */
  const trip = window.AMANA_TRIP;
  const mapEl = document.getElementById("tripMap");
  if (!mapEl || !trip) return;

  // Leaflet indisponible (hors-ligne / CDN bloqué) : message de repli.
  if (typeof L === "undefined") {
    mapEl.innerHTML =
      '<div class="map-fallback">La carte a besoin d\'une connexion internet ' +
      'pour s\'afficher. Tous les lieux restent listés ci-dessous.</div>';
    return;
  }

  const COLORS = { activite: "#3D666A", mosquee: "#758A64", restaurant: "#C1652F" };
  const LABELS = { activite: "Activité", mosquee: "Mosquée", restaurant: "Restaurant" };

  const map = L.map(mapEl, { scrollWheelZoom: false }).setView(trip.center, trip.zoom || 11);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
    maxZoom: 18,
  }).addTo(map);

  const bounds = [];
  (trip.places || []).forEach(p => {
    if (!p.coords) return;
    bounds.push(p.coords);
    const color = COLORS[p.cat] || "#3D666A";
    const badge = p.cat === "activite" && p.day ? p.day : "•";
    const icon = L.divIcon({
      className: "trip-marker",
      html: `<span class="trip-pin" style="background:${color}">${badge}</span>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
      popupAnchor: [0, -14],
    });
    L.marker(p.coords, { icon })
      .addTo(map)
      .bindPopup(
        `<strong>${p.name}</strong><br>` +
        `<span style="color:${color};font-weight:600">${LABELS[p.cat] || ""}` +
        `${p.day ? " · Jour " + p.day : ""}</span>` +
        (p.note ? `<br>${p.note}` : "")
      );
  });

  if (bounds.length) map.fitBounds(bounds, { padding: [40, 40] });

  // Activer le zoom molette seulement après un clic (évite les scrolls piégés)
  map.on("click", () => map.scrollWheelZoom.enable());
  map.on("mouseout", () => map.scrollWheelZoom.disable());
})();
