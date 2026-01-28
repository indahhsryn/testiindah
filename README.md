# Jawaban Teori Backend & API

## 1. Jelaskan apa itu REST API

REST API (Representational State Transfer Application Programming Interface) adalah sebuah arsitektur komunikasi yang digunakan client dan server saling bertukar data melalui protokol HTTP. REST API menggunakan metode HTTP standar yaitu GET, POST, PUT, dan DELETE untuk melakukan operasi terhadap resource.


---

## 2. Apa itu CORS dan bagaimana cara menanganinya di backend

CORS (Cross-Origin Resource Sharing) adalah mekanisme keamanan pada browser yang membatasi permintaan HTTP dari satu domain ke domain lain. Secara default, browser akan memblokir request dari origin yang berbeda demi mencegah potensi serangan keamanan.

Masalah CORS biasanya muncul ketika frontend dan backend berjalan pada domain atau port yang berbeda, misalnya frontend di [http://localhost:3001](http://localhost:3001) dan backend di [http://localhost:3000](http://localhost:3000).

Penanganan CORS dilakukan di sisi backend dengan cara mengatur header HTTP yang mengizinkan origin tertentu. Pada backend seperti NestJS atau Express, CORS dapat diaktifkan dengan middleware atau konfigurasi built-in, misalnya dengan mengizinkan origin tertentu, method tertentu, serta header tertentu agar frontend dapat mengakses API dengan aman.

---

## 3. Jelaskan perbedaan antara SQL dan NoSQL database

SQL dan NoSQL merupakan dua jenis sistem manajemen basis data dengan karakteristik yang berbeda.

Database SQL menggunakan struktur tabel dengan skema yang terdefinisi (relational database). Contoh database SQL adalah MySQL, PostgreSQL, dan SQL Server. SQL cocok digunakan untuk data yang terstruktur, memiliki relasi antar tabel, serta membutuhkan konsistensi data yang tinggi.

Database NoSQL tidak menggunakan struktur tabel relasional dan umumnya bersifat schema-less. Contoh database NoSQL adalah MongoDB, Redis, dan Cassandra. NoSQL cocok digunakan untuk data yang tidak terstruktur, data dengan volume sangat besar, serta aplikasi yang membutuhkan skalabilitas tinggi dan fleksibilitas struktur data.

Secara umum, SQL lebih unggul dalam konsistensi dan relasi data, sedangkan NoSQL lebih unggul dalam fleksibilitas dan skalabilitas.

---

## 4. Apa yang Anda ketahui tentang middleware

Middleware adalah komponen perangkat lunak yang berada di antara request dari client dan response dari server. Middleware digunakan untuk memproses, memodifikasi, atau memvalidasi request sebelum diteruskan ke controller, serta dapat memproses response sebelum dikirim kembali ke client.

Contoh penggunaan middleware antara lain untuk autentikasi, loging, validasi request, handling CORS, parsing body request, dan error handling. Dengan menggunakan middleware, kode aplikasi menjadi lebih terstruktur, modular, dan mudah untuk dikelola.

Middleware membantu memisahkan tanggung jawab (separation of concerns) sehingga logic utama aplikasi tetap bersih dan fokus pada business logic.
