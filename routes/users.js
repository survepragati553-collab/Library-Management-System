const express = require("express");

const router = express.Router();

const {
    registerUser,
    getAllUsers,
    getUserById,
    updateUser,
    deleteUser
} = require("../controllers/user");

// GET all users
router.get("/", getAllUsers);

// POST register a new user
router.post("/", registerUser);

// GET user by ID
router.get("/:id", getUserById);

// PUT update user
router.put("/:id", updateUser);

// DELETE user
router.delete("/:id", deleteUser);

module.exports = router;