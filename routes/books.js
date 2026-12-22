const express = require("express");

const router = express.Router();

const {
    addBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook,
    getIssuedBooks
} = require("../controllers/book");

// GET all books
router.get("/", getAllBooks);

// POST add a new book
router.post("/", addBook);

// GET issued books
router.get("/issued", getIssuedBooks);

// GET book by ID
router.get("/:id", getBookById);

// PUT update book
router.put("/:id", updateBook);

// DELETE book
router.delete("/:id", deleteBook);

module.exports = router;