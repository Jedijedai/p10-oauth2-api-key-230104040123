README – Praktikum Web Service Engineering (API Key & OAuth 2.0)

Nama: Husni Majedi
NIM: 230104040123

📌 Deskripsi Proyek

Proyek ini merupakan implementasi simulasi keamanan API menggunakan API Key untuk akses publik (read-only) dan OAuth 2.0 (JWT) untuk akses privat (CRUD). Tujuan utama proyek ini adalah menerapkan lapisan keamanan pada REST API menggunakan Express.js dan MongoDB.

API menyediakan dua jenis akses:

Akses Publik (API Key) → Hanya dapat melihat daftar produk.

Akses Privat (JWT) → Dapat membuat, memperbarui, dan menghapus produk, khusus untuk pengguna yang sudah login dan memiliki role tertentu (admin/user).

🛠 Teknologi yang Digunakan

Node.js + Express.js

MongoDB Atlas

Mongoose

dotenv

bcryptjs

jsonwebtoken

Postman / Insomnia (pengujian)

📁 Struktur Folder
p10-oauth2-api-key-nimanda/
│
├── controllers/
├── middleware/
├── models/
├── routes/
├── seeders/
├── utils/
│
├── .env
├── server.js
└── package.json

🔑 Fitur Utama
✔ API Key (Akses Publik)

Middleware validateApiKey

Endpoint publik:

GET /api/v1/products/public

✔ OAuth 2.0 + JWT (Akses Privat)

Endpoint login:

POST /api/v1/auth/token


Middleware validateToken

Endpoint CRUD privat:

POST   /api/v1/products/private
PUT    /api/v1/products/private/:id
DELETE /api/v1/products/private/:id

✔ Role-Based Authorization

Role admin: full access (Create, Update, Delete)

Role user: hanya akses terbatas

🧪 Pengujian dengan Postman

Test API Key (valid, tanpa key, key palsu).

Login untuk mendapatkan JWT (admin / user).

Akses endpoint privat menggunakan Bearer Token.

Verifikasi role admin untuk operasi DELETE.

🚀 Cara Menjalankan Proyek
1. Instal dependency
npm install

2. Jalankan seeder
node seeders/seed.js

3. Jalankan server
node server.js


Server aktif di:

http://localhost:3000

👨‍🎓 Dibuat Oleh

Husni Majedi
NIM: 230104040123
Program Studi Sistem Informasi