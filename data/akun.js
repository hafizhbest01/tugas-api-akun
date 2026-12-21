// data/akun.js
// "Database" sementara berupa ARRAY OF OBJECT di memori.
// Data akan kembali ke kondisi awal setiap server di-restart.
//
// Field: id, nama, email, password (HASH bcrypt, bukan teks asli), role

const bcrypt = require("bcrypt");

const SALT_ROUNDS = 10; // tingkat "kekuatan" hashing (makin besar makin lambat & aman)

const akun = [
  {
    id: 1,
    nama: "Admin Utama",
    email: "admin@mail.com",
    password: bcrypt.hashSync("admin123", SALT_ROUNDS), // password asli: admin123
    role: "admin",
  },
  {
    id: 2,
    nama: "Budi Santoso",
    email: "budi@mail.com",
    password: bcrypt.hashSync("budi12345", SALT_ROUNDS), // password asli: budi12345
    role: "user",
  },
];

// Penghitung id otomatis supaya id tidak pernah dipakai ulang setelah data dihapus
let idTerakhir = akun.length;
const buatIdBaru = () => ++idTerakhir;

module.exports = { akun, buatIdBaru, SALT_ROUNDS };
