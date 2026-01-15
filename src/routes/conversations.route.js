const express = require("express");
const router = express.Router();
const conversationController = require("../controllers/conversation.controller");
const authMiddleware = require("../middlewares/auth.middleware");

// Tất cả conversation routes cần authentication
router.use(authMiddleware);

// POST /api/conversations
router.post("/", conversationController.createConversation);

// GET /api/conversations
router.get("/", conversationController.getUserConversations);

// POST /api/conversations/:id/participants
router.post("/:id/participants", conversationController.addParticipant);

// POST /api/conversations/:id/messages
router.post("/:id/messages", conversationController.sendMessage);

// GET /api/conversations/:id/messages
router.get("/:id/messages", conversationController.getMessages);

module.exports = router;
