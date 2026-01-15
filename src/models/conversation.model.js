const { pool } = require("../config/database");

const Conversation = {};

Conversation.create = async (conversationData) => {
    try {
        const { created_by, name, type } = conversationData;
        const [result] = await pool.query(
            "INSERT INTO conversations (created_by, name, type) VALUES (?, ?, ?)",
            [created_by, name, type]
        );
        return result.insertId;
    } catch (error) {
        throw error;
    }
};

Conversation.findById = async (id) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM conversations WHERE id = ? AND deleted_at IS NULL",
            [id]
        );
        return rows.length > 0 ? rows[0] : null;
    } catch (error) {
        throw error;
    }
};

// Lấy tất cả conversations mà user tham gia
//Cái này khoai quá hỏi Ai code cho cái SQL query ạ :D
Conversation.findByUserId = async (userId) => {
    try {
        const [rows] = await pool.query(
            `SELECT DISTINCT c.id, c.created_by, c.name, c.type, c.created_at, c.updated_at
             FROM conversations c
             INNER JOIN conversation_participants cp ON c.id = cp.conversation_id
             WHERE cp.user_id = ? AND c.deleted_at IS NULL
             ORDER BY c.updated_at DESC`,
            [userId]
        );
        return rows;
    } catch (error) {
        throw error;
    }
};

//Kiểm tra participant của conversation
Conversation.isUserParticipant = async (conversationId, userId) => {
    try {
        const [rows] = await pool.query(
            `SELECT 1 FROM conversation_participants 
             WHERE conversation_id = ? AND user_id = ?`,
            [conversationId, userId]
        );
        return rows.length > 0;
    } catch (error) {
        throw error;
    }
};

module.exports = Conversation;
