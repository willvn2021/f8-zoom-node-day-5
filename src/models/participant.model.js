const { pool } = require("../config/database");

const Participant = {};

//  Thêm 1 user vào conversation
// Throws error nếu user đã tồn tại (UNIQUE constraint)
Participant.addToConversation = async (conversationId, userId) => {
    try {
        await pool.query(
            "INSERT INTO conversation_participants (conversation_id, user_id) VALUES (?, ?)",
            [conversationId, userId]
        );
        return true;
    } catch (error) {
        // Xử lý lỗi duplicate entry
        if (error.code === "ER_DUP_ENTRY") {
            throw new Error(
                "User is already a participant in this conversation"
            );
        }
        throw error;
    }
};

//  Thêm nhiều users vào conversation

Participant.addMultipleToConversation = async (conversationId, userIds) => {
    try {
        if (userIds.length === 0) return;

        const values = userIds.map((userId) => [conversationId, userId]);

        await pool.query(
            "INSERT INTO conversation_participants (conversation_id, user_id) VALUES ?",
            [values]
        );
        return true;
    } catch (error) {
        throw error;
    }
};

// Lấy danh sách participants trong conversation

Participant.getByConversationId = async (conversationId) => {
    try {
        const [rows] = await pool.query(
            `SELECT u.id, u.email, u.username, cp.joined_at
             FROM conversation_participants cp
             INNER JOIN users u ON cp.user_id = u.id
             WHERE cp.conversation_id = ? AND u.deleted_at IS NULL
             ORDER BY cp.joined_at ASC`,
            [conversationId]
        );

        return rows;
    } catch (error) {
        throw error;
    }
};

module.exports = Participant;
