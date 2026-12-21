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

// ---------- GET /akun ----------
function getUsers(req, res) {
  return suksesResponse(res, 200, "Data seluruh akun", akun.map(tanpaPassword));
}

// ---------- GET /akun/:id ----------
function getUserById(req, res) {
  const index = cariIndexById(req.params.id);
  if (index === -1) {
    return errorResponse(res, 404, "Akun tidak ditemukan");
  }
  return suksesResponse(res, 200, "Data akun", tanpaPassword(akun[index]));
}

// ---------- POST /akun ----------
async function createUser(req, res) {
  const { nama, email, password, role } = req.body || {};

  if (!nama || !email || !password) {
    return errorResponse(res, 400, "nama, email, dan password wajib diisi");
  }
  if (!emailValid(email)) {
    return errorResponse(res, 400, "Format email tidak valid");
  }
  if (password.length < 6) {
    return errorResponse(res, 400, "Password minimal 6 karakter");
  }
  if (role && !ROLE_VALID.includes(role)) {
    return errorResponse(res, 400, `Role harus salah satu dari: ${ROLE_VALID.join(", ")}`);
  }
  if (akun.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return errorResponse(res, 409, "Email sudah terdaftar");
  }

  // HASH password dengan bcrypt sebelum disimpan
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const userBaru = {
    id: buatIdBaru(),
    nama,
    email,
    password: passwordHash,
    role: role || "user",
  };
  akun.push(userBaru);

  return suksesResponse(res, 201, "Akun berhasil dibuat", tanpaPassword(userBaru));
}

// ===== BAGIAN ANGGOTA: PUT, DELETE, dan LOGIN =====

module.exports = {
  // ketua
  getUsers,
  getUserById,
  createUser,
  // anggota
};
