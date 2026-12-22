const express = require("express");
const dotenv = require("dotenv");

const DbConnection = require("./databaseConnection");

// Import routes
const usersRouter = require("./routes/users");
const booksRouter = require("./routes/books");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Connect MongoDB
DbConnection();

// Main route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to Library Management System API"
    });
});

// API routes
app.use("/users", usersRouter);
app.use("/books", booksRouter);

// Start server
const PORT = process.env.PORT || 8081;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});