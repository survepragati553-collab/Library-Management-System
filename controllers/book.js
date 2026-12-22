const Book = require("../models/book");
const BookDTO = require("../dtos/book.dto");

// 1. Add New Book
const addBook = async(req, res) => {
    try {
        const { name, author, description, price, quantity } = req.body;

        if (!name || !author || !description || price == null || quantity == null) {
            return res.status(400).json({
                success: false,
                message: "All book fields are required"
            });
        }

        const book = await Book.create({
            name,
            author,
            description,
            price,
            quantity,
            available: quantity > 0
        });

        return res.status(201).json({
            success: true,
            message: "Book added successfully",
            book: BookDTO(book)
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 2. Get All Books
const getAllBooks = async(req, res) => {
    try {
        const books = await Book.find();

        return res.status(200).json({
            success: true,
            books: books.map(BookDTO)
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 3. Get Book By ID
const getBookById = async(req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        return res.status(200).json({
            success: true,
            book: BookDTO(book)
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 4. Update Book
const updateBook = async(req, res) => {
    try {
        const updatedBook = await Book.findByIdAndUpdate(
            req.params.id,
            req.body, {
                new: true,
                runValidators: true
            }
        );

        if (!updatedBook) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Book updated successfully",
            book: BookDTO(updatedBook)
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 5. Delete Book
const deleteBook = async(req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                message: "Book not found"
            });
        }

        if (book.issuedTo) {
            return res.status(400).json({
                success: false,
                message: "Cannot delete a book that is currently issued"
            });
        }

        await Book.findByIdAndDelete(req.params.id);

        return res.status(200).json({
            success: true,
            message: "Book deleted successfully"
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// 6. Get Issued Books
const getIssuedBooks = async(req, res) => {
    try {
        const books = await Book.find({
            issuedTo: { $ne: null }
        }).populate("issuedTo", "name email");

        return res.status(200).json({
            success: true,
            books: books.map(BookDTO)
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Export Controllers
module.exports = {
    addBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook,
    getIssuedBooks
};