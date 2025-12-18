### 1. Desain Endpoint (RESTful)

| Method | Endpoint | Deskripsi | Status Code |
| :--- | :--- | :--- | :--- |
| GET | /api/products | Ambil semua produk | 200 |
| GET | /api/products/:id | Ambil produk berdasarkan ID | 200 / 404 |
| POST | /api/products | Tambah produk baru | 201 / 400 |
| PUT | /api/products/:id | Update penuh data produk | 200 / 400 / 404 |
| PATCH | /api/products/:id | Update sebagian data produk | 200 / 404 |
| DELETE | /api/products/:id | Hapus produk | 200 / 404 |
| GET | /api/health | Cek status API | 200 |

### 2. Penjelasan Prinsip dan Kesulitan

#### (1) Apakah sudah menerapkan 7 RESTful Principles?

Ya, sudah diterapkan sepenuhnya, meliputi: Resource-Oriented URI, Proper HTTP Methods, Consistent HTTP Status Codes, Statelessness, Content Negotiation (JSON), Validation & Error Handling, serta Discoverability (melalui /api/health).

#### (2) Apa kesulitan yang ditemui?

Kesulitan implementasi terfokus pada tiga area utama konfigurasi: detail sintaks (SyntaxError), sinkronisasi path antar modul (404 Not Found), dan format request Postman (kesalahan parsing JSON yang menyebabkan 500 Internal Server Error). Tantangan ini, yang umum dalam setup awal Node.js/Express, berhasil diatasi. Setelah konfigurasi file dan request diselesaikan, fungsionalitas utama API RESTful, termasuk operasi CRUD, validasi, dan error handling global, berhasil diverifikasi.