const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// เสิร์ฟไฟล์ static
app.use(express.static(path.join(__dirname, 'public')));

// หน้าเว็บหลัก
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// API ISS
app.get('/api/iss', async (req, res) => {
  try {
    const url = 'https://api.wheretheiss.at/v1/satellites/25544';
    const response = await fetch(url); // ✅ ใช้ fetch ที่มากับ Node ได้เลย
    if (!response.ok) {
      console.error('ISS API error:', response.status);
      return res.status(500).json({ error: 'Failed to fetch ISS data' });
    }

    const data = await response.json();
    console.log('✅ ISS API Data:', data);

    if (!data.latitude || !data.longitude) {
      return res.status(502).json({ error: 'Invalid ISS data received' });
    }

    res.json({
      latitude: data.latitude,
      longitude: data.longitude,
      altitude: data.altitude,
      velocity: data.velocity
    });
  } catch (error) {
    console.error('❌ Error fetching ISS API:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
