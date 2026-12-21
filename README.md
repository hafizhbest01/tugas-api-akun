# Tugas API Akun (Express + bcrypt)

REST API sederhana untuk manajemen akun login. Data disimpan sebagai array of object di memori
(`data/akun.js`), password di-hash memakai **bcrypt**, dan responsnya JSON.

## Struktur proyek

```
.
├── data/akun.js                    # array akun (nama, email, password hash, role)
├── controller/akunController.js    # logika tiap endpoint
├── response/response.js            # format respons sukses & error
├── server.js                       # setup Express + daftar route
└── package.json
```

## Menjalankan

```bash
npm install
npm start          # http://localhost:3000
```

## Endpoint

| Method | URL          | Fungsi                                  |
|--------|--------------|-----------------------------------------|
| GET    | /akun        | Ambil semua akun                        |
| GET    | /akun/:id    | Ambil satu akun                         |
| POST   | /akun        | Buat akun baru (password di-hash)       |
| PUT    | /akun/:id    | Ubah akun (password baru di-hash lagi)  |
| DELETE | /akun/:id    | Hapus akun                              |
| POST   | /login       | Cek email & password (`bcrypt.compare`) |

Body JSON untuk POST/PUT: `{ "nama": "...", "email": "...", "password": "...", "role": "admin|user" }`

Format respons:

```json
{ "success": true, "message": "Data akun", "data": { "id": 1, "nama": "Admin Utama", "email": "admin@mail.com", "role": "admin" } }
```

Password (hash maupun asli) tidak pernah dikirim balik oleh API.

Akun contoh bawaan: `admin@mail.com` / `admin123` dan `budi@mail.com` / `budi12345`.

## Pembagian kerja

| Anggota | Branch            | Tugas                                  |
|---------|-------------------|----------------------------------------|
| Ketua   | `fitur-get-post`  | GET, GET by id, POST (hash bcrypt)     |
| Anggota | `fitur-put-delete`| PUT (hash ulang), DELETE, POST /login  |
