# Image to PDF Converter API - Backend

Backend API sederhana untuk mengkonversi gambar (JPG/PNG) menjadi PDF.

## Tech Stack
- Node.js + Express.js
- MySQL (mysql2/promise)
- JWT Authentication
- PDFKit + Multer

## Quick Start

### 1. Setup Database
```sql
-- Jalankan di MySQL
CREATE DATABASE pdf_converter_db;
USE pdf_converter_db;

-- Lalu jalankan isi file schema.sql
```

### 2. Configure Environment
```bash
# Copy .env.example menjadi .env
copy .env.example .env

# Edit .env sesuai konfigurasi database kamu
```

### 3. Install & Run
```bash
npm install
npm start
# atau untuk development:
npm run dev
```

Server akan berjalan di `http://localhost:3000`

---

## API Endpoints

### Authentication (Public)

| Method | Endpoint | Body | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | `{name, email, password}` | Register user |
| POST | `/api/auth/login` | `{email, password}` | Login, returns JWT |

### API Key Management (JWT Required)

| Method | Endpoint | Header | Description |
|--------|----------|--------|-------------|
| POST | `/api/keys/generate` | `Authorization: Bearer <token>` | Generate new API Key |
| GET | `/api/keys` | `Authorization: Bearer <token>` | Get current API Key |

### Convert Image to PDF (API Key Required)

| Method | Endpoint | Header | Body |
|--------|----------|--------|------|
| POST | `/api/v1/convert` | `x-api-key: <api_key>` | `form-data: image (file)` |

---

## Usage Examples (cURL)

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"123456"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"123456"}'
```

### Generate API Key
```bash
curl -X POST http://localhost:3000/api/keys/generate \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

### Convert Image to PDF
```bash
curl -X POST http://localhost:3000/api/v1/convert \
  -H "x-api-key: YOUR_API_KEY" \
  -F "image=@/path/to/your/image.jpg" \
  -o output.pdf
```

---

## Folder Structure
```
Backend/
├── server.js              # Entry point
├── schema.sql             # MySQL schema
├── .env.example           # Environment template
├── package.json
└── src/
    ├── config/
    │   └── database.js    # MySQL connection
    ├── middleware/
    │   ├── authMiddleware.js    # JWT validation
    │   └── apiKeyMiddleware.js  # API Key validation
    ├── controllers/
    │   ├── authController.js    # Register/Login
    │   ├── keyController.js     # API Key CRUD
    │   └── convertController.js # Image to PDF
    └── routes/
        └── api.js         # All routes
```
