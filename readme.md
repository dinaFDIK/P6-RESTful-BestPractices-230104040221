# Praktikum 6 – Web Service Engineering (WSE)

## 📌 Deskripsi Praktikum

Praktikum 6 berfokus pada penerapan **RESTful API Best Practices** menggunakan **Express.js**. Pada modul ini dibuat **CRUD API lengkap untuk resource `/products`**, dilengkapi dengan **validasi input**, **standarisasi response JSON**, **error handling global**, **logging**, serta **endpoint health check**. Seluruh endpoint diuji menggunakan **Postman** untuk memastikan status code dan response sesuai standar REST.

---

## 🎯 Tujuan Praktikum

1. Menerapkan 7 prinsip RESTful API pada Express.js
2. Menggunakan HTTP Method dan Status Code secara tepat
3. Mengimplementasikan CRUD + PATCH endpoint
4. Menambahkan validasi input menggunakan middleware
5. Menangani error secara terpusat (global error handler)
6. Menguji endpoint menggunakan Postman
7. Menyusun dokumentasi API dalam README.md

---

## 🧰 Tools & Teknologi

* **Node.js 18+**
* **Express.js**
* **Nodemon** (dev dependency)
* **Morgan** (logging)
* **Postman**

---

## 📁 Struktur Project

```
P6-RESTful-BestPractice-230104040221
│
├── src
│   ├── data
│   │   └── products.data.js
│   ├── routes
│   │   └── products.routes.js
│   ├── middlewares
│   │   ├── validateProduct.js
│   │   └── errorHandler.js
│   ├── utils
│   │   └── apiResponse.js
│   └── app.js
│
├── screenshots
│   ├── 01-get-products.png
│   ├── 02-get-product-id.png
│   ├── 03-post-product.png
│   ├── 04-put-product.png
│   ├── 05-patch-product.png
│   ├── 06-delete-product.png
│   ├── 07-validation-error.png
│   ├── 08-error-500.png
│   └── 09-health-check.png
│
├── package.json
├── package-lock.json
└── README.md
```

---

## ▶️ Menjalankan Aplikasi

1. Install dependency

```bash
npm install
```

2. Jalankan server

```bash
npm run dev
```

Server berjalan di:

```
http://localhost:3000
```

---

## 🔗 Daftar Endpoint

| Method | Endpoint          | Keterangan                        |
| ------ | ----------------- | --------------------------------- |
| GET    | /api/products     | Menampilkan semua produk          |
| GET    | /api/products/:id | Menampilkan produk berdasarkan ID |
| POST   | /api/products     | Menambahkan produk baru           |
| PUT    | /api/products/:id | Memperbarui seluruh data produk   |
| PATCH  | /api/products/:id | Memperbarui sebagian data produk  |
| DELETE | /api/products/:id | Menghapus produk                  |
| GET    | /api/health       | Health check API                  |

---

## 🧪 Hasil Pengujian (Postman)

Pengujian dilakukan sesuai langkah pada **Modul Praktikum 6**.

### 1️⃣ GET Semua Produk

Endpoint:

```
GET /api/products
```

Hasil: **200 OK**

![GET Products](./ss_postman/Get_All.png)

---

### 2️⃣ GET Produk Berdasarkan ID

Endpoint:

```
GET /api/products/1
```

Hasil: **200 OK**

![GET Product ID](./ss_postman/Get_byID.png)

---

### 3️⃣ POST Produk Baru

Endpoint:

```
POST /api/products
```

Headers:

```
Content-Type: application/json
```

Body:

```json
{
  "name": "Keyboard",
  "price": 250000
}
```

Hasil: **201 Created**

![POST Product](./ss_postman/Post_NewProduct.png)

---

### 4️⃣ PUT Produk

Endpoint:

```
PUT /api/products/1
```

Hasil: **200 OK**

![PUT Product](./ss_postman/Put_UpdateProduct.png)

---

### 5️⃣ PATCH Produk

Endpoint:

```
PATCH /api/products/1
```

Hasil: **200 OK**

![PATCH Product](./ss_postman/Patch_UpdateProduct.png)

---

### 6️⃣ DELETE Produk

Endpoint:

```
DELETE /api/products/1
```

Hasil: **200 OK**

![DELETE Product](./ss_postman/Delete_Product.png)

---

### 7️⃣ Validasi Input (POST tanpa name / price)

Endpoint:

```
POST /api/products
```

Hasil: **400 Bad Request**

![Validation Error](./ss_postman/Post_NoNamePrice.png)

---

### 8️⃣ Error Handling (Simulasi Error 500)

Endpoint:

```
GET /api/products/crash/test
```

Hasil: **500 Internal Server Error**

![Error 500](./ss_postman/Get_Error.png)

---

### 9️⃣ Health Check API

Endpoint:

```
GET /api/health
```

Hasil: **200 OK**

![Health Check](./ss_postman/Get_Health_Check.png)

---

## ✅ Checklist Praktikum

* [x] CRUD + PATCH endpoint lengkap
* [x] Penerapan 7 RESTful Principles
* [x] Validasi input berjalan
* [x] Response JSON konsisten
* [x] Error handler global
* [x] Logging aktif
* [x] Health check tersedia
* [x] Pengujian Postman lengkap

2. Penjelasan Prinsip dan Kesulitan
(1) Apakah sudah menerapkan 7 RESTful Principles?
Ya, sudah diterapkan sepenuhnya, meliputi: Resource-Oriented URI, Proper HTTP Methods, Consistent HTTP Status Codes, Statelessness, Content Negotiation (JSON), Validation & Error Handling, serta Discoverability (melalui /api/health).

(2) Apa kesulitan yang ditemui?
Kesulitan implementasi terfokus pada tiga area utama konfigurasi: detail sintaks (SyntaxError), sinkronisasi path antar modul (404 Not Found), dan format request Postman (kesalahan parsing JSON yang menyebabkan 500 Internal Server Error). Tantangan ini, yang umum dalam setup awal Node.js/Express, berhasil diatasi. Setelah konfigurasi file dan request diselesaikan, fungsionalitas utama API RESTful, termasuk operasi CRUD, validasi, dan error handling global, berhasil diverifikasi.
---

## 👨‍🎓 Identitas Praktikum

* **Mata Kuliah** : Web Service Engineering
* **Modul** : Praktikum 6 – RESTful API Best Practices
* **Dosen Pengampu** : Muhayat, M.IT

---

✍️ *README ini disusun sebagai dokumentasi resmi Praktikum 6 WSE.*
