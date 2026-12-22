const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    author: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    quantity: {
        type: Number,
        required: true,
        min: 0
    },

    available: {
        type: Boolean,
        default: true
    },

    issuedTo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        default: null
    },

    issuedAt: {
        type: Date,
        default: null
    }
}, {
    timestamps: true
});

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;