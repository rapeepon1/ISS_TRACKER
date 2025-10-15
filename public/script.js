async function fetchISSData() {
  try {
    const resp = await fetch('/api/iss');
    const data = await resp.json();

    const lat = data.latitude;
    const lon = data.longitude;
    const alt = data.altitude;
    const vel = data.velocity;

    document.getElementById('lat').textContent = lat.toFixed(4);
    document.getElementById('lon').textContent = lon.toFixed(4);
    document.getElementById('alt').textContent = alt.toFixed(2);
    document.getElementById('vel').textContent = vel.toFixed(2);

    // อัปเดตตำแหน่งบนแผนที่
    if (window.issMarker) {
      window.issMarker.setLatLng([lat, lon]);
    } else {
      window.issMarker = L.marker([lat, lon]).addTo(window.map);
    }

    // ตั้ง center ถ้ายังไม่เคยตั้ง
    if (!window.mapViewed) {
      window.map.setView([lat, lon], 3);
      window.mapViewed = true;
    }

  } catch (err) {
    console.error('Error fetching ISS data:', err);
  }
}

window.onload = function() {
  // สร้างแผนที่
  window.map = L.map('map').setView([0, 0], 2);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(window.map);

  // เรียกครั้งแรก + ตั้ง interval
  fetchISSData();
  setInterval(fetchISSData, 5000);
};
