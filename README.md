# Library-Management-System
# 📚 Library Management System

A Library Management API Backend developed using **Node.js, Express.js, MongoDB and Mongoose**.

## 📌 About the Project

The Library Management System is designed to manage library users, books, book issuing records and user subscriptions.

It provides REST APIs to perform operations such as registering users, adding books, updating records, deleting records and checking issued books.

The project follows the **MVC (Model-View-Controller) Architecture** to organize the backend code.

## 🚀 Technologies Used

- **Node.js** – JavaScript Runtime Environment
- **Express.js** – Backend Framework
- **MongoDB** – NoSQL Database
- **Mongoose** – MongoDB Object Data Modeling
- **Dotenv** – Environment Variable Management
- **Nodemon** – Automatic Server Restart

## ✨ Features

### 1. User Management
- Get all users
- Register a new user
- Get user details by ID
- Update user information
- Delete a user
- Check user subscription details

### 2. Book Management
- Get all books
- Add a new book
- Get book details by ID
- Update book information
- Delete a book

### 3. Book Issue Management
- View all issued books
- View issued books with fine details

### 4. Subscription Management

The system supports three subscription plans:

| Subscription | Duration |
|---|---|
| Basic | 3 Months |
| Standard | 6 Months |
| Premium | 12 Months |

### 5. Fine Management

- Renewal delay fine: $100
- Subscription expiry fine: $100
- Both conditions: $200

## 📂 Project Structure

```text
Library-Management-System/
│
├── controllers/
│
├── data/
│
├── dtos/
│
├── models/
│
├── routes/
│
├── databaseConnection.js
│
├── index.js
│
├── .env
│
├── .gitignore
│
├── package.json
│
└── README.md
```

## 🔗 API Endpoints

### User Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | /users | Get all users |
| POST | /users | Register a user |
| GET | /users/:id | Get user by ID |
| PUT | /users/:id | Update user |
| DELETE | /users/:id | Delete user |
| GET | /users/subscription-details/:id | Get subscription details |

### Book Routes

| Method | Endpoint | Description |
|---|---|---|
| GET | /books | Get all books |
| POST | /books | Add a new book |
| GET | /books/:id | Get book by ID |
| PUT | /books/:id | Update book |
| DELETE | /books/:id | Delete book |
| GET | /books/issued | Get issued books |
| GET | /books/issued/withFine | Get issued books with fines |

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/survepragati553-collab/Library-Management-System.git
```

### 2. Navigate to Project Folder

```bash
cd Library-Management-System
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

```env
MONGO_URI=your_mongodb_connection_string
```

### 5. Start Development Server

```bash
npm run dev
```

### 6. Start Production Server

```bash
npm start
```

Server URL:

```text
http://localhost:8081
```

## 🏗️ Architecture

This project follows MVC architecture.

- **Model:** Defines the database structure.
- **View:** Represents the user interface.
- **Controller:** Contains the application logic.
- **Routes:** Defines API endpoints.
- **DTO:** Transfers structured data between application layers.

## 🎯 Project Objective

To develop a reliable and organized library management system that simplifies book management, user registration, subscription tracking and fine calculation.

## 👩‍💻 Developer

**Pragati Pravin Surve**

Computer Science Department

## 📄 License

This project is developed for educational and learning purposes.