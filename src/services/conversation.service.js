const Conversation = require("../models/conversation.model");
const Participant = require("../models/participant.model");
const Message = require("../models/message.model");
const User = require("../models/user.model");

const ConversationService = {};

ConversationService.createConversation = async (
    conversationData,
    creatorId
) => {
    const connection = await require("../config/database").pool.getConnection();

    try {
        // Bắt đầu transaction
        await connection.beginTransaction();

        const { name, type, participant_ids } = conversationData;

        // 1. Validation
        if (!type || !["group", "direct"].includes(type)) {
            throw new Error(
                "Invalid conversation type. Must be 'group' or 'direct'"
            );
        }

        if (type === "group" && !name) {
            throw new Error("Group conversations must have a name");
        }

        if (
            !participant_ids ||
            !Array.isArray(participant_ids) ||
            participant_ids.length === 0
        ) {
            throw new Error("At least one participant is required");
        }

        // 2. Direct conversation chỉ cho phép 2 người (creator + 1 người khác)
        if (type === "direct" && participant_ids.length !== 1) {
            throw new Error(
                "Direct conversations must have exactly 1 other participant"
            );
        }

        // 3. Verify tất cả participants tồn tại
        for (const userId of participant_ids) {
            const user = await User.findById(userId);
            if (!user) {
                throw new Error(`User with ID ${userId} not found`);
            }
        }

        // 4. Tạo conversation
        const conversationId = await Conversation.create({
            created_by: creatorId,
            name: name || null,
            type,
        });

        // 5. Thêm creator vào participants
        await Participant.addToConversation(conversationId, creatorId);

        // 6. Thêm các participants khác
        await Participant.addMultipleToConversation(
            conversationId,
            participant_ids
        );

        // Commit transaction
        await connection.commit();

        // 7. Trả về conversation với danh sách participants
        const conversation = await Conversation.findById(conversationId);
        const participants = await Participant.getByConversationId(
            conversationId
        );

        return {
            ...conversation,
            participants,
        };
    } catch (error) {
        // Rollback nếu có lỗi
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

ConversationService.getUserConversations = async (userId) => {
    try {
        const conversations = await Conversation.findByUserId(userId);

        // Lấy participants cho từng conversation
        const conversationsWithParticipants = await Promise.all(
            conversations.map(async (conv) => {
                const participants = await Participant.getByConversationId(
                    conv.id
                );
                return {
                    ...conv,
                    participants,
                };
            })
        );

        return conversationsWithParticipants;
    } catch (error) {
        throw error;
    }
};

//Phải là member của group mới được thêm người khác
ConversationService.addParticipant = async (
    conversationId,
    userId,
    requestorId
) => {
    try {
        // 1. Kiểm tra conversation tồn tại
        const conversation = await Conversation.findById(conversationId);
        if (!conversation) {
            throw new Error("Conversation not found");
        }

        // 2. Kiểm tra requestor có phải participant không
        const isRequestorParticipant = await Conversation.isUserParticipant(
            conversationId,
            requestorId
        );
        if (!isRequestorParticipant) {
            throw new Error("You are not a participant in this conversation");
        }

        // 3. Chỉ cho phép add vào group
        if (conversation.type !== "group") {
            throw new Error("Can only add participants to group conversations");
        }

        // 4. Kiểm tra user cần add có tồn tại không
        const user = await User.findById(userId);
        if (!user) {
            throw new Error("User not found");
        }

        // 5. Thêm participant
        await Participant.addToConversation(conversationId, userId);

        return { message: "Participant added successfully" };
    } catch (error) {
        throw error;
    }
};

//Chỉ participants mới được gửi message
ConversationService.sendMessage = async (
    conversationId,
    messageData,
    senderId
) => {
    try {
        const { content } = messageData;

        // 1. Validation
        if (!content || content.trim().length === 0) {
            throw new Error("Message content is required");
        }

        // 2. Kiểm tra conversation tồn tại
        const conversation = await Conversation.findById(conversationId);
        if (!conversation) {
            throw new Error("Conversation not found");
        }

        // 3. Kiểm tra sender có phải participant không
        const isSenderParticipant = await Conversation.isUserParticipant(
            conversationId,
            senderId
        );
        if (!isSenderParticipant) {
            throw new Error("You are not a participant in this conversation");
        }

        // 4. Tạo message
        const newMessage = await Message.create({
            conversation_id: conversationId,
            sender_id: senderId,
            content: content.trim(),
        });

        return newMessage;
    } catch (error) {
        throw error;
    }
};

//Chỉ participants mới được xem messages
ConversationService.getMessages = async (
    conversationId,
    userId,
    options = {}
) => {
    try {
        // 1. Kiểm tra conversation tồn tại
        const conversation = await Conversation.findById(conversationId);
        if (!conversation) {
            throw new Error("Conversation not found");
        }

        // 2. Kiểm tra user có phải participant không
        const isUserParticipant = await Conversation.isUserParticipant(
            conversationId,
            userId
        );
        if (!isUserParticipant) {
            throw new Error("You are not a participant in this conversation");
        }

        // 3. Lấy messages với pagination
        const messages = await Message.findByConversationId(
            conversationId,
            options
        );

        return messages;
    } catch (error) {
        throw error;
    }
};

module.exports = ConversationService;
