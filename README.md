# 🛒 E-Commerce API

A RESTful E-Commerce API built with **Node.js**, **Express**, **TypeScript**, and **MongoDB**.  
It supports user authentication, product management, shopping cart, and order processing.

---

## 🚀 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** TypeScript
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcrypt

---

## 📁 Project Structure

```
src/
├── middlewares/
│   ├── validateJWT.ts       # JWT authentication middleware
│   └── allowedTo.ts         # Admin authorization middleware
├── models/
│   ├── userModel.ts
│   ├── productModel.ts
│   ├── cartModel.ts
│   └── orderModel.ts
├── routes/
│   ├── userRoute.ts
│   ├── productRoute.ts
│   ├── cartRoute.ts
│   └── orderRoute.ts
├── services/
│   ├── userService.ts
│   ├── productService.ts
│   ├── cartService.ts
│   └── orderService.ts
├── types/
│   └── extendedRequest.ts
└── index.ts
```

---

## 📌 API Endpoints

### 👤 User
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/user/register` | Register a new user | ❌ |
| POST | `/user/login` | Login and get JWT token | ❌ |

### 📦 Product
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/product` | Get all products | ❌ |
| GET | `/product/:id` | Get product by ID | ❌ |
| POST | `/product` | Add new product | ✅ Admin |
| PUT | `/product/:id` | Update product | ✅ Admin |
| DELETE | `/product/:id` | Delete product | ✅ Admin |

### 🛒 Cart
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/cart` | Get active cart | ✅ |
| POST | `/cart` | Add item to cart | ✅ |
| PUT | `/cart/:productId` | Update item quantity | ✅ |
| DELETE | `/cart/:productId` | Remove item from cart | ✅ |
| DELETE | `/cart` | Clear cart | ✅ |
| POST | `/cart/checkout` | Checkout and create order | ✅ |

### 📋 Order
| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/order` | Get all user orders | ✅ |
| GET | `/order/:id` | Get order by ID | ✅ |

---

## ⚙️ Getting Started

### 1. Clone the repository
```bash
git clone https://github.com/abobkrsayed0-bot/E-commerce-API.git
cd E-commerce-API
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env` file
```env
JWT_SECRET=your_secret_key
```

### 4. Run the server
```bash
npm run dev
```

Server will run at: `http://localhost:3001`

---

## 🔐 Authentication

Protected routes require a **Bearer Token** in the request header:

```
Authorization: Bearer <your_token>
```

Get your token by registering or logging in via `/user/register` or `/user/login`.

---

## 👤 Author

**Abobkr Sayed**  
Backend Developer | Computer & Information Science Student  
[GitHub](https://github.com/abobkrsayed0-bot)
