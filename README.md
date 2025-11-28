# 🎓 Outreach Login Portal

A full-stack web application designed for managing student outreach login and authentication with secure access, session handling, and modern UI features.

---

## 📋 Table of Contents

* Features
* Tech Stack
* Prerequisites
* Installation
* Configuration
* Running the Application
* Project Structure
* API Documentation
* Authentication Flow
* Database Schema
* Screenshots
* Contributing
* License

---

## ✨ Features

### 🔐 Authentication

* ** Login System**
  * Google OAuth 2.0 Login
* ** Secure Sessions**

  * HTTP-only cookies
  * CSRF Protection Enabled
* **Case-insensitive email matching**

---
### 🌐 User Experience

* Responsive UI
* Toast/Alert notifications
* Smooth navigation using React Router
* Clean and minimalist design
* Works on all screen sizes

---

## 🛠️ Tech Stack

### **Frontend**

* React.js
* React Router
* Axios / Fetch API
* CSS3 / Tailwind / Custom styling

### **Backend**

* Spring Boot 3+
* Java 17
* Spring Security
* Google OAuth 2.0
* MySQL 8+
* Hibernate/JPA
* BCrypt Password Encryption

### **Development Tools**

* Maven
* Git & GitHub
* IntelliJ IDEA / VS Code

---

## 📦 Prerequisites

Install before running:

* Java 17+
* Node.js 16+
* npm 8+
* MySQL 8+
* Git

---

## 🚀 Installation

### 1️⃣ Clone the Repository

```bash
git clone <your-repo-url>
cd Outreach-Portal
```

---

### 2️⃣ Database Setup

1. Start MySQL Server
2. Create the database:

```sql
CREATE DATABASE outreach;
```

3. Tables will be auto-created using Hibernate
4. Insert initial data through `data.sql`

---

### 3️⃣ Backend Setup

```bash
cd Backend
./mvnw clean install       # Mac/Linux
mvnw.cmd clean install     # Windows
```

---

### 4️⃣ Frontend Setup

```bash
cd Frontend
npm install
```

---

## ⚙️ Configuration

### Backend Configuration (`application.properties`)

```properties
server.port=8080

spring.datasource.url=jdbc:mysql://localhost:3306/outreach?useSSL=false&createDatabaseIfNotExist=true&serverTimezone=UTC
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

jwt.secret=YOUR_SECRET_KEY
jwt.expiration=18000000

spring.security.oauth2.client.registration.google.client-id=YOUR_GOOGLE_CLIENT_ID
spring.security.oauth2.client.registration.google.client-secret=YOUR_GOOGLE_CLIENT_SECRET
spring.security.oauth2.client.registration.google.redirect-uri=http://localhost:8080/oauth/callback
```

---

## 🏃 Running the Application

### Start Backend

```bash
cd Backend
./mvnw spring-boot:run
```

Backend runs on:

```
http://localhost:8080
```

---

### Start Frontend

```bash
cd outreach_frontend
npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

## 📁 Project Structure

```
Outreach-Portal/
|── Backend/
│   ├── src/main/java/.../configuration
│   ├── controller/
│   ├── dto/
│   ├── entity/
│   ├── exception/
│   ├── helper/
│   ├── repo/
│   ├── service/
│   ├── resources/
│   │   ├── application.properties
│   │   ├── data.sql
│   └── pom.xml
│
|── Frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── createplacementform/
│   │   │   ├── Layout/
│   │   │   ├── Login/
│   │   │   └── PlacementListPage/
│   │   ├── auth/
│   │   ├── App.js
│   └── package.json
│
|── README.md
```

---

## 📡 API Documentation

### **Authentication**

#### **Login (Email/Password)**

```
POST /api/auth/login
```

**Body:**
---

#### **Google OAuth Login**

```
GET /oauth/login
```

Redirects to Google Login.

---

#### **OAuth Callback**

```
GET /oauth/callback?code=XYZ
```

---

### **Admin APIs** 

```
GET /api/placement/organisationId
POST /api/placement
DELETE /api/placement/remove-organisation/{id}
```

---

## 🔐 Authentication Flow

### 1. Google OAuth 2.0 Flow**

* User clicks “Login with Google”
* Redirect to Google consent page
* Google returns authorization code
* Backend exchanges code → id_token
* Backend validates email exists in database
* Session created
* Frontend loads user dashboard
  
---

## 🐛 Troubleshooting

### **❌ MySQL Access Denied**

→ Update username/password in `application.properties`

### **❌ CORS Errors**

→ Ensure CORS config allows `http://localhost:3000`

### **❌ Google OAuth Not Working**

→ Check Redirect URI matches Google Cloud Console

---

## 🤝 Contributing

1. Fork the repo
2. Create your feature branch
3. Commit your changes
4. Push and submit a PR

---

## 📄 License

MIT License — Free to use and modify.

---

## 👥 Author

Rishu Agrawal — Developer


---



