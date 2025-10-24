# Daily Finds Dashboard

Dashboard admin modern yang dibangun menggunakan **Next.js**, **Firebase Authentication**, dan **Ant Design**.  
Proyek ini memungkinkan admin untuk login, melihat dashboard, dan mengelola produk dengan fitur **CRUD** lengkap.

---

## Demo Login

- **Email:** `admin@example.com`
- **Password:** `123456`

---

## Fitur

- **Autentikasi**
  - Login menggunakan email & password Firebase
  - Sesi aman untuk setiap user
- **Dashboard**
  - Halaman selamat datang setelah login
  - Navigasi ke halaman produk
- **Manajemen Produk**
  - **Create**: Menambahkan produk baru
  - **Read**: Melihat daftar produk dengan fitur pencarian & paginasi
  - **Update**: Mengubah produk yang sudah ada
  - **Delete**: Menghapus produk
  - Kolom produk:
    - Judul
    - Harga
    - Kategori
    - Deskripsi
    - URL Gambar

---

## Teknologi yang Digunakan

- [Next.js](https://nextjs.org/)
- [React](https://reactjs.org/)
- [Firebase Authentication](https://firebase.google.com/docs/auth)
- [Ant Design](https://ant.design/)
- [Axios](https://axios-http.com/) untuk API request
- Tailwind CSS untuk styling

---

## Cara Menjalankan

1. **Clone repository**
   ```bash
   git clone <repo-url>
   cd <folder-proyek>
