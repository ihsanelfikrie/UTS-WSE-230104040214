# UTS Web Service Engineering

## Identitas Mahasiswa
- **Nama**: Muhammad Nur Ihsan
- **NIM**: 23010404024
- **Kelas**: TI23A
- **Resource**: Employees (Digit NIM Akhir: 4)

## Deskripsi Project
RESTful API untuk manajemen data pegawai (employees) dengan operasi CRUD lengkap menggunakan Express.js.

## Teknologi yang Digunakan
- Node.js
- Express.js
- Nodemon (development)

## Struktur Folder
```
UTS-WSE-23010404024/
├── app.js
├── package.json
├── routes/
│   └── employeeRoutes.js
├── controllers/
│   └── employeeController.js
└── data/
    └── employees.js
```

## Instalasi dan Menjalankan Project

### 1. Install Dependencies
```bash
npm install
```

### 2. Jalankan Server
```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

## Endpoint API

### 1. GET /api/info
Mendapatkan informasi tentang API
- **Method**: GET
- **URL**: `http://localhost:3000/api/info`
- **Status Code**: 200

### 2. GET /api/employees
Mendapatkan semua data pegawai
- **Method**: GET
- **URL**: `http://localhost:3000/api/employees`
- **Status Code**: 200

### 3. GET /api/employees/:id
Mendapatkan data pegawai berdasarkan ID
- **Method**: GET
- **URL**: `http://localhost:3000/api/employees/1`
- **Status Code**: 200 (success) | 404 (not found)

### 4. POST /api/employees
Menambah data pegawai baru
- **Method**: POST
- **URL**: `http://localhost:3000/api/employees`
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "name": "Ahmad Rizki",
  "position": "Marketing Manager",
  "salary": 7000000
}
```
- **Status Code**: 201 (created) | 400 (validation error)

### 5. PUT /api/employees/:id
Mengupdate data pegawai
- **Method**: PUT
- **URL**: `http://localhost:3000/api/employees/1`
- **Headers**: `Content-Type: application/json`
- **Body**:
```json
{
  "name": "Muhammad Nur Ihsan",
  "position": "Senior Software Engineer",
  "salary": 10000000
}
```
- **Status Code**: 200 (success) | 400 (validation error) | 404 (not found)

### 6. DELETE /api/employees/:id
Menghapus data pegawai
- **Method**: DELETE
- **URL**: `http://localhost:3000/api/employees/3`
- **Status Code**: 204 (no content) | 404 (not found)

## Penerapan 7 RESTful Principles

### 1. Resource-Oriented URI
✅ Menggunakan kata benda jamak: `/api/employees`

### 2. Proper HTTP Methods
✅ Menggunakan GET, POST, PUT, DELETE sesuai operasi CRUD

### 3. Stateless Communication
✅ Tidak ada session atau state di server, setiap request independen

### 4. Consistent Status Codes
✅ Menggunakan status code standar:
- 200: Success (GET, PUT)
- 201: Created (POST)
- 204: No Content (DELETE)
- 400: Bad Request (Validation Error)
- 404: Not Found

### 5. JSON Representation
✅ Semua response dalam format JSON yang konsisten dengan struktur:
```json
{
  "status": "success/fail",
  "data": {...},
  "message": "..."
}
```

### 6. Validation & Error Handling
✅ Validasi field wajib (name, position, salary) dengan error message yang jelas

### 7. Discoverability
✅ Endpoint `/api/info` menyediakan metadata dan dokumentasi API

## Validasi Input

Semua field wajib diisi:
- `name`: Nama pegawai (wajib)
- `position`: Posisi/jabatan pegawai (wajib)
- `salary`: Gaji pegawai (wajib)

Jika field tidak diisi, akan muncul error:
```json
{
  "status": "fail",
  "message": "Field 'name' wajib diisi"
}
```

## Format Response

### Success Response
```json
{
  "status": "success",
  "data": {
    "id": 1,
    "name": "Muhammad Nur Ihsan",
    "position": "Software Engineer",
    "salary": 8000000
  }
}
```

### Error Response
```json
{
  "status": "fail",
  "message": "Employee not found"
}
```

## Testing
Gunakan Postman untuk menguji semua endpoint dengan skenario:
1. GET /api/info
2. GET all employees
3. POST create employee
4. PUT update employee
5. DELETE employee