const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Tất cả user routes cần authentication
router.use(authMiddleware);

// GET /api/users/search?q=email
router.get("/search", userController.searchUsers);

module.exports = router;
