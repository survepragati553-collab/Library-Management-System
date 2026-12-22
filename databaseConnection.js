const mongoose = require("mongoose");

const DbConnection = async() => {
    try {
        const DB_URL = process.env.MONGO_URI;

        if (!DB_URL) {
            throw new Error("MONGO_URI is missing in .env file");
        }

        await mongoose.connect(DB_URL);

        console.log("MongoDB Connected Successfully!");
    } catch (error) {
        console.error("MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
};

module.exports = DbConnection;