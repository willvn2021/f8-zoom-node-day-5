const { pool } = require("../config/database");

const User = {};
User.findByEmail = async (email) => {
    try {
        const [rows] = await pool.query(
            "SELECT * FROM users WHERE email = ? AND deleted_at IS NULL",
            [email]
        );
        return rows.length > 0 ? rows[0] : null;
    } catch (error) {
        throw error;
    }
};

User.findById = async (id) => {
    try {
        const [rows] = await pool.query(
            "SELECT id, email, username, created_at FROM users WHERE id = ? AND deleted_at IS NULL",
            [id]
        );
        return rows.length > 0 ? rows[0] : null;
    } catch (error) {
        throw error;
    }
};

User.create = async (userData) => {
    try {
        const { email, password, username } = userData;

        const [result] = await pool.query(
            "INSERT INTO users (email, password, username) VALUES (?, ?, ?)",
            [email, password, username]
        );

        //Trả về user MỚI
        const newUser = await User.findById(result.insertId);
        return newUser;
    } catch (error) {
        throw error;
    }
};

User.searchByEmail = async (searchQuery) => {
    try {
        const [rows] = await pool.query(
            `SELECT id, email, username, created_at 
             FROM users 
             WHERE email LIKE ? AND deleted_at IS NULL 
             LIMIT 20`,
            [`%${searchQuery}%`]
        );
        return rows;
    } catch (error) {
        throw error;
    }
};

module.exports = User;
