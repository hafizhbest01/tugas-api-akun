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

// PUT: Mengubah data akun berdasarkan ID
const updateAkun = (req, res) => {
  // 1. Ambil ID dari URL
  const { id } = req.params;

  // 2. Cari posisi akun berdasarkan ID
  const index = cariIndexById(id);

  // 3. Jika akun tidak ditemukan
  if (index === -1) {
    return errorResponse(res, 404, "Akun tidak ditemukan");
  }

  // 4. Ambil data dari Postman
  const { nama, email, role } = req.body;

  // 5. Ambil data akun lama
  const akunLama = akun[index];

  // 6. Validasi nama
  if (
    nama !== undefined &&
    (typeof nama !== "string" || nama.trim().length < 3)
  ) {
    return errorResponse(res, 400, "Nama minimal 3 karakter");
  }

  // 7. Validasi email
  if (
    email !== undefined &&
    (typeof email !== "string" || !emailValid(email))
  ) {
    return errorResponse(res, 400, "Format email tidak valid");
  }

  // 8. Validasi role
  if (role !== undefined && !ROLE_VALID.includes(role)) {
    return errorResponse(res, 400, "Role harus admin atau user");
  }

  // 9. Cek email duplikat
  if (email !== undefined) {
    const emailDipakai = akun.some(
      (item, i) => item.email === email && i !== index,
    );

    if (emailDipakai) {
      return errorResponse(res, 409, "Email sudah digunakan");
    }
  }

  // 10. Perbarui data akun
  akun[index] = {
    ...akunLama,
    nama: nama !== undefined ? nama.trim() : akunLama.nama,
    email: email !== undefined ? email : akunLama.email,
    role: role !== undefined ? role : akunLama.role,
  };

  // 11. Kirim respons
  return suksesResponse(
    res,
    200,
    "Akun berhasil diperbarui",
    tanpaPassword(akun[index]),
  );
};

// DELETE: Menghapus akun berdasarkan ID
const deleteAkun = (req, res) => {
  // 1. Ambil ID dari URL
  const { id } = req.params;

  // 2. Cari akun berdasarkan ID
  const index = cariIndexById(id);

  // 3. Jika akun tidak ditemukan
  if (index === -1) {
    return errorResponse(res, 404, "Akun tidak ditemukan");
  }

  // 4. Hapus akun dari array
  akun.splice(index, 1);

  // 5. Kirim respons berhasil
  return suksesResponse(res, 200, "Akun berhasil dihapus");
};

// POST: Login akun
const loginAkun = async (req, res) => {
  try {
    // 1. Ambil email dan password dari request
    const { email, password } = req.body;

    // 2. Validasi input kosong
    if (!email || !password) {
      return errorResponse(res, 400, "Email dan password wajib diisi");
    }

    // 3. Cari akun berdasarkan email
    const user = akun.find((item) => item.email === email);

    // 4. Jika email tidak ditemukan
    if (!user) {
      return errorResponse(res, 401, "Email atau password salah");
    }

    // 5. Cocokkan password dengan hash menggunakan bcrypt
    const passwordCocok = await bcrypt.compare(password, user.password);

    // 6. Jika password salah
    if (!passwordCocok) {
      return errorResponse(res, 401, "Email atau password salah");
    }

    // 7. Jika login berhasil
    return suksesResponse(res, 200, "Login berhasil", tanpaPassword(user));
  } catch (error) {
    // 8. Tangani jika terjadi kesalahan
    return errorResponse(res, 500, "Terjadi kesalahan pada server");
  }
};

module.exports = {
  // ketua
  // anggota
  updateAkun,
  deleteAkun,
  loginAkun,
};
