# 📘 Blog Post API (Express.js)

## 📌 Overview

This project is a simple **Blog Post REST API** built using Express.js.
It allows users to create and retrieve blog posts with proper validation and error handling.

---

## 🎯 Objective

* Build a REST API using Express.js
* Implement **GET** and **POST** endpoints
* Validate user input
* Handle errors properly

---

## 🛠️ Technologies Used

* Node.js
* Express.js

---

## 🚀 How to Run the Project

### 1️⃣ Clone or Download the Project

```
git clone <https://github.com/ImranSarkar913/blog-post-api>
```

or download the ZIP file.

---

### 2️⃣ Install Dependencies

```
npm install
```

---

### 3️⃣ Start the Server

```
node express.js
node app.js
```

---

### 4️⃣ Server URL

```
http://localhost:3000
```

---

## 📂 API Endpoints

---

### 🔹 1. Create a Blog Post

**Endpoint:**

```
POST /posts
```

**Request Body (JSON):**

```json
{
  "title": "My First Blog Post",
  "content": "This is the content of the blog post. It should be at least 10 characters long.",
  "author": "Al Imran"
}
```

**Success Response:**

* Status: `201 Created`

```json
{
  "message": "Blog post created successfully",
  "post": {
    "id": 1,
    "title": "My First Blog Post",
    "content": "This is the content of the blog post...",
    "author": "Al Imran",
    "createdAt": "2026-04-18T10:00:00.000Z"
  }
}
```

---

### 🔹 2. Get Blog Post by ID

**Endpoint:**

```
GET /posts/:id
```

**Example Request:**

```
GET /posts/1
```

---

### ✅ If Post Exists

* Status: `200 OK`

```json
{
  "id": 1,
  "title": "My First Blog Post",
  "content": "This is the content...",
  "author": "Al Imran",
  "createdAt": "2026-04-18T10:00:00.000Z"
}
```

---

### ❌ If Post Not Found

* Status: `404 Not Found`

```json
{
  "error": "Blog post with ID 1 not found"
}
```

---

## ⚠️ Validation Rules

* **title**

  * Required
  * Minimum 3 characters

* **content**

  * Required
  * Minimum 10 characters

* **author**

  * Required

---

### ❌ Validation Error Example

* Status: `400 Bad Request`

```json
{
  "error": "Title must be at least 3 characters long."
}
```

---

## 🧪 Testing the API

You can test the API using:

* Postman
* cURL
* Thunder Client (VS Code extension)

---

### Example cURL Commands

#### 🔹 Create Post

```
curl -X POST http://localhost:3000/posts \
-H "Content-Type: application/json" \
-d '{"title":"Test","content":"This is valid content","author":"Imram"}'
```

#### 🔹 Get Post

```
curl http://localhost:3000/posts/1
```

---

## 🧠 Features Implemented

✅ Create blog post
✅ Retrieve blog post by ID
✅ Input validation
✅ Error handling (400, 404)
✅ Automatic timestamp
✅ In-memory storage

---

## ⭐ Bonus Features

* Input sanitization (removes HTML tags)
* Clean and modular code structure

---



