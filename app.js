const express = require('express');
const employeeRoutes = require('./routes/employeeRoutes');

const app = express();
const PORT = 3000;

// Middleware untuk parsing JSON
app.use(express.json());

// Route untuk /api/info (Prinsip 7: Discoverability)
app.get('/api/info', (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Employee Management API",
    version: "1.0.0",
    author: "Muhammad Nur Ihsan",
    nim: "23010404024",
    endpoints: {
      "GET /api/employees": "Mengambil semua data pegawai",
      "GET /api/employees/:id": "Mengambil data pegawai berdasarkan id",
      "POST /api/employees": "Menambah data pegawai baru",
      "PUT /api/employees/:id": "Mengupdate data pegawai",
      "DELETE /api/employees/:id": "Menghapus data pegawai"
    }
  });
});

// Routes untuk employees
app.use('/api/employees', employeeRoutes);

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
  console.log(`API Info: http://localhost:${PORT}/api/info`);
});