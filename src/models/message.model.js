const { pool } = require("../config/database");

const Message = {};

Message.create = async (messageData) => {
    try {
        const { conversation_id, sender_id, content } = messageData;

        const [result] = await pool.query(
            "INSERT INTO messages (conversation_id, sender_id, content) VALUES (?, ?, ?)",
            [conversation_id, sender_id, content]
        );
        // Trả về message vừa tạo với thông tin sender
        const newMessage = await Message.findById(result.insertId);
        return newMessage;
    } catch (error) {
        throw error;
    }
};

Message.findById = async (id) => {
    try {
        const [rows] = await pool.query(
            `SELECT m.id, m.conversation_id, m.sender_id, m.content, m.created_at, m.updated_at,
                    u.email as sender_email, u.username as sender_username
             FROM messages m
             INNER JOIN users u ON m.sender_id = u.id
             WHERE m.id = ? AND m.deleted_at IS NULL`,
            [id]
        );
        return rows.length > 0 ? rows[0] : null;
    } catch (error) {
        throw error;
    }
};

Message.findByConversationId = async (conversationId, options = {}) => {
    try {
        const { limit = 100, offset = 0 } = options;
        const [rows] = await pool.query(
            `SELECT m.id, m.conversation_id, m.sender_id, m.content, m.created_at, m.updated_at,
                    u.email as sender_email, u.username as sender_username
             FROM messages m
             INNER JOIN users u ON m.sender_id = u.id
             WHERE m.conversation_id = ? AND m.deleted_at IS NULL
             ORDER BY m.created_at ASC
             LIMIT ? OFFSET ?`,
            [conversationId, parseInt(limit), parseInt(offset)]
        );
        return rows;
    } catch (error) {
        throw error;
    }
};

module.exports = Message;
