const express = require("express");
const router = express.Router();

const authRoute = require("./auth.route");
const conversationsRoute = require("./conversations.route");
const usersRoute = require("./users.route");

router.get("/", (req, res) => {
    res.success({ message: "Welcome to Chat App F8" });
});

// Mount routes
router.use("/auth", authRoute);
router.use("/conversations", conversationsRoute);
router.use("/users", usersRoute);

module.exports = router;
