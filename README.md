# 🔗 Advanced URL Shortener API (Node.js + MySQL)

A scalable and production-ready URL shortener built with Node.js, Express, and MySQL.
This project follows a structured architecture with models, services, and controllers.

---

## 🚀 Features

* 🔗 Shorten long URLs
* ↪️ Redirect to original URLs
* 📊 Track click counts
* 🧱 MVC architecture (Controllers, Services, Models)
* ⚡ Real-time support (Socket integration ready)
* 🔐 Environment-based configuration

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MySQL
* nanoid (unique short codes)
* dotenv
* Socket.io (real-time support)

---

## 📁 Project Structure

```bash
URL-SHORTENER/
│── config/
│   ├── db.js
│   └── socket.js
│
│── controllers/
│   └── urlController.js
│
│── models/
│   └── urlModels.js
│
│── routes/
│   └── urlRoutes.js
│
│── services/
│   └── shortenerService.js
│
│── .env
│── app.js
│── package.json
```

---

## 🧠 Architecture Overview

* **Routes** → Handle API endpoints
* **Controllers** → Handle request/response logic
* **Services** → Business logic (short code generation)
* **Models** → Database queries (clean separation ✅)
* **Config** → DB and socket setup

---

## ⚙️ Setup Instructions

### 1. Install dependencies

```bash
npm install
```

---

### 2. Configure environment variables

Create a `.env` file:

```env
DB_HOST=localhost
DB_USER=root
DB_PASS=yourpassword
DB_NAME=shortener
PORT=3000
BASE_URL=http://localhost:3000
```

---

## 🗄️ Database Setup

```sql
CREATE DATABASE shortener;

USE shortener;

CREATE TABLE urls (
  id INT AUTO_INCREMENT PRIMARY KEY,
  original_url TEXT NOT NULL,
  short_code VARCHAR(10) UNIQUE,
  clicks INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

---

## ▶️ Run the Application

### Development

```bash
npx nodemon app.js
```

### Production

```bash
node app.js
```

---

## 🔌 API Endpoints

### 📌 Create Short URL

**POST** `/shorten`

```json
{
  "url": "https://example.com"
}
```

Response:

```json
{
  "shortUrl": "http://localhost:3000/abc123"
}
```

---

### 🔄 Redirect URL

**GET** `/:code`

Redirects to original URL and increments click count.

---

## ⚡ Real-Time (Socket Support)

* Socket setup available in `config/socket.js`
* Can be extended for:

  * Live click tracking
  * Real-time analytics dashboard

---

## 🔥 Future Enhancements

* 📈 Advanced analytics (IP, device, geo-location)
* ⏳ Expiring URLs
* 🧠 Duplicate URL detection
* ⚡ Redis caching for high performance
* 🌐 Custom domains

---

## 💡 Key Highlights

* Clean separation of concerns (MVC + Services)
* Scalable backend structure
* Production-ready practices
* Easy to extend into a SaaS product

---

## 🧑‍💻 Author

Ekta Sodawala
---

## 📄 License

MIT License
