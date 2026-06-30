require('dotenv').config();
const express = require('express');
const cors = require('cors');

const dashboardRoutes = require('./routes/dashboard');
const vendorRoutes = require('./routes/vendors');

const app = express();

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Vendor Archive API jalan normal.' });
});

app.use('/api/dashboard', dashboardRoutes);
app.use('/api/vendors', vendorRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint tidak ditemukan.' });
});

// Error handler global
app.use((err, req, res, next) => {
  console.error('[unhandled error]', err);
  res.status(500).json({ success: false, message: 'Terjadi kesalahan pada server.' });
});

const PORT = process.env.PORT || 3000;

// Untuk lokal: jalan sebagai server biasa.
// Untuk Vercel: app di-export, Vercel yang handle listening (lihat vercel.json).
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Vendor Archive API berjalan di http://localhost:${PORT}`);
  });
}

module.exports = app;
