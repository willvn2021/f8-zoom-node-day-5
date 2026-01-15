const ConversationService = require("../services/conversation.service");

const ConversationController = {};

ConversationController.createConversation = async (req, res, next) => {
    try {
        const conversationData = req.body;
        const creatorId = req.user.userId; // Từ auth middleware

        const result = await ConversationService.createConversation(
            conversationData,
            creatorId
        );

        return res.success({ conversation: result }, 201);
    } catch (error) {
        next(error);
    }
};

//Lấy tất cả conversations của user hiện tại
ConversationController.getUserConversations = async (req, res, next) => {
    try {
        const userId = req.user.userId; // Từ auth middleware

        const conversations = await ConversationService.getUserConversations(
            userId
        );

        return res.success({ conversations });
    } catch (error) {
        next(error);
    }
};

//Thêm user vào conversation
ConversationController.addParticipant = async (req, res, next) => {
    try {
        const { id } = req.params;
        const { user_id } = req.body;
        const requestorId = req.user.userId; // Từ auth middleware

        const result = await ConversationService.addParticipant(
            id,
            user_id,
            requestorId
        );

        return res.success(result);
    } catch (error) {
        next(error);
    }
};

//Gửi message trong conversation
ConversationController.sendMessage = async (req, res, next) => {
    try {
        const { id } = req.params;
        const messageData = req.body;
        const senderId = req.user.userId; // Từ auth middleware

        const message = await ConversationService.sendMessage(
            id,
            messageData,
            senderId
        );

        return res.success({ message }, 201);
    } catch (error) {
        next(error);
    }
};

//Lấy tất cả messages trong conversation
ConversationController.getMessages = async (req, res, next) => {
    try {
        const { id } = req.params;
        const userId = req.user.userId; // Từ auth middleware
        const { limit, offset } = req.query;

        const messages = await ConversationService.getMessages(id, userId, {
            limit,
            offset,
        });

        return res.success({ messages });
    } catch (error) {
        next(error);
    }
};

module.exports = ConversationController;
