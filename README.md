# 🛍️ ShopEase - MERN E-Commerce Store

A modern full-stack E-Commerce web application built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). The application allows users to browse products, manage a shopping cart, register/login with JWT authentication, and experience a clean responsive shopping interface.

---

## 🚀 Features

### User Features

* User Registration
* User Login & Authentication
* JWT Based Authentication
* Protected Routes
* Product Listing
* Product Details
* Add to Cart
* Update Cart Quantity
* Remove Items from Cart
* Responsive Design
* Modern UI with Tailwind CSS

### Admin Features (Future Scope)

* Add Products
* Update Products
* Delete Products
* Manage Orders
* User Management

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Tailwind CSS
* React Icons
* Context API

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs

### Database

* MongoDB Atlas

---

## 📁 Project Structure

```text
mern-ecommerce/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── layouts/
│   │   ├── services/
│   │   └── data/
│   │
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## 🔐 Authentication

The application uses:

* JWT (JSON Web Token)
* Password Hashing with bcryptjs
* Protected API Routes
* Secure User Sessions

---

## ⚙️ Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret
```

---

## 📦 Installation

### Clone Repository

```bash
git clone https://github.com/yourusername/mern-ecommerce.git
```

```bash
cd mern-ecommerce
```

---

### Backend Setup

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Run backend:

```bash
npm run dev
```

---

### Frontend Setup

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run frontend:

```bash
npm run dev
```

---

## 🔗 API Endpoints

### Authentication

#### Register User

```http
POST /api/auth/register
```

#### Login User

```http
POST /api/auth/login
```

---

### Products

#### Get All Products

```http
GET /api/products
```

#### Get Single Product

```http
GET /api/products/:id
```

---

## 🧪 Demo Credentials

```json
{
  "email": "user1@test.com",
  "password": "12345"
}
```

---

## 🎯 Future Improvements

* Product Search
* Product Filters
* Categories
* Wishlist
* Order Management
* Payment Gateway Integration
* Admin Dashboard
* Product Reviews
* Coupons & Discounts
* Inventory Management

---

## 📸 Screenshots

Add screenshots of:

* Home Page
* Login Page
* Register Page
* Product Listing
* Shopping Cart

---

## 🌐 Deployment

Frontend: Vercel

Backend: Render / Railway

Database: MongoDB Atlas

---

## 👨‍💻 Author

Om Paliwal

Full Stack MERN Developer

GitHub: https://github.com/yourusername

LinkedIn: https://linkedin.com/in/yourprofile

---

## 📜 License

This project is licensed under the MIT License.

Feel free to use, modify, and learn from this project.
