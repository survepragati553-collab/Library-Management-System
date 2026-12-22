const BookDTO = (book) => {
    return {
        _id: book._id,
        name: book.name,
        author: book.author,
        description: book.description,
        price: book.price,
        quantity: book.quantity,
        available: book.available,
        issuedTo: book.issuedTo,
        issuedAt: book.issuedAt,
        createdAt: book.createdAt,
        updatedAt: book.updatedAt
    };
};

module.exports = BookDTO;