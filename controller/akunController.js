// controller/akunController.js
// Berisi fungsi-fungsi (logika) untuk setiap endpoint.

const bcrypt = require("bcrypt");
const { akun, buatIdBaru, SALT_ROUNDS } = require("../data/akun");
const { suksesResponse, errorResponse } = require("../response/response");

const ROLE_VALID = ["admin", "user"];

// ---------- fungsi bantu ----------

// Buang field password sebelum data dikirim ke client (jangan pernah bocorkan hash)
const tanpaPassword = (user) => {
  const { password, ...aman } = user;
  return aman;
};

const emailValid = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const cariIndexById = (id) => akun.findIndex((u) => u.id === Number(id));

// ===== BAGIAN KETUA: GET dan POST =====

// ===== BAGIAN ANGGOTA: PUT, DELETE, dan LOGIN =====

module.exports = {
  // ketua
  // anggota
};
