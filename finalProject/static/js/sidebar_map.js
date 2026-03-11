(() => {
  function formatCoord(value) {
    return Number.isFinite(value) ? value.toFixed(5) : "-";
  }

  function setStatus(el, text, isError = false) {
    if (!el) return;
    el.textContent = text;
    el.style.color = isError ? "#dc3545" : "#6c757d";
  }

  function initSidebarMap() {
    const mapEl = document.getElementById("sidebar-map");
    if (!mapEl) return;

    const statusEl = document.getElementById("sidebar-map-status");
    const locateBtn = document.getElementById("sidebar-map-locate");

    if (!window.L) {
      setStatus(statusEl, "Map failed to load (Leaflet missing).", true);
      return;
    }

    const map = window.L.map(mapEl, {
      center: [0, 0],
      zoom: 2,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: false,
    });

    window.L.control
      .attribution({ prefix: false })
      .addTo(map);

    window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    const marker = window.L.marker([0, 0], { keyboard: false });
    const accuracyCircle = window.L.circle([0, 0], { radius: 0 });

    function setLocation(lat, lng, accuracyMeters) {
      marker.setLatLng([lat, lng]).addTo(map);
      accuracyCircle.setLatLng([lat, lng]).setRadius(Math.max(0, accuracyMeters || 0)).addTo(map);
      map.setView([lat, lng], 15, { animate: true });
      setStatus(
        statusEl,
        `Lat ${formatCoord(lat)}, Lng ${formatCoord(lng)}${accuracyMeters ? ` (+/-${Math.round(accuracyMeters)}m)` : ""}`
      );
    }

    function requestLocation() {
      if (!navigator.geolocation) {
        setStatus(statusEl, "Geolocation is not supported by this browser.", true);
        return;
      }

      setStatus(statusEl, "Requesting location...");

      const options = {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 30000,
      };

      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude, accuracy } = pos.coords || {};
          setLocation(latitude, longitude, accuracy);
        },
        (err) => {
          const msg =
            err && err.code === 1
              ? "Location permission denied."
              : err && err.code === 2
                ? "Location unavailable."
                : "Location request timed out.";
          setStatus(statusEl, msg + " (Tip: geolocation usually requires HTTPS.)", true);
        },
        options
      );

      navigator.geolocation.watchPosition(
        (pos) => {
          const { latitude, longitude, accuracy } = pos.coords || {};
          setLocation(latitude, longitude, accuracy);
        },
        () => {},
        { ...options, maximumAge: 0 }
      );
    }

    if (locateBtn) locateBtn.addEventListener("click", requestLocation);
    requestLocation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSidebarMap);
  } else {
    initSidebarMap();
  }
})();
