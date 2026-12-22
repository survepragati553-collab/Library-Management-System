const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Book = require("../models/book");
const books = require("./books");

dotenv.config();

const insertBooks = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected!");

        // Insert sample books
        await Book.insertMany(books);

        console.log("Sample books inserted successfully!");

        await mongoose.disconnect();
        process.exit(0);

    } catch (error) {
        console.error("Error inserting books:", error.message);

        await mongoose.disconnect();
        process.exit(1);
    }
};

insertBooks();