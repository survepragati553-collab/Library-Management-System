const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        enum: ["USER", "ADMIN"],
        default: "USER"
    },

    subscriptionType: {
        type: String,
        enum: ["BASIC", "STANDARD", "PREMIUM"],
        default: "BASIC"
    },

    subscriptionDate: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

const User = mongoose.model("User", userSchema);

module.exports = User;