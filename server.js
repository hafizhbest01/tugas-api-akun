// server.js
// Titik masuk aplikasi: menyiapkan Express dan mendaftarkan semua route.

const express = require("express");
const {
  // ketua
  getUsers,
  getUserById,
  createUser,
  // anggota
} = require("./controller/akunController");
const { errorResponse } = require("./response/response");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json()); // agar body JSON bisa dibaca lewat req.body

// ---------- ROUTES ----------
// --- ketua: GET dan POST ---
app.get("/akun", getUsers); //          READ   (semua)
app.get("/akun/:id", getUserById); //   READ   (satu)
app.post("/akun", createUser); //       CREATE
// --- anggota: PUT, DELETE, dan LOGIN ---

// Route tidak dikenal
app.use((req, res) => errorResponse(res, 404, "Endpoint tidak ditemukan"));

// Penanganan error (mis. JSON body rusak)
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return errorResponse(res, 400, "Format JSON tidak valid");
  }
  console.error(err);
  return errorResponse(res, 500, "Terjadi kesalahan pada server");
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});
