const mysql = require("mysql2/promise");

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: parseInt(process.env.DB_CONNECTION_LIMIT),
    queueLimit: 0,
};

const pool = mysql.createPool(dbConfig);

//Kiểm tra kết nối
const testConnection = async () => {
    try {
        const connection = await pool.getConnection();
        console.log("Kết nối Db thành công!");
        connection.release();
    } catch (error) {
        console.error("Database connection failed:", error.message);
    }
};

module.exports = {
    pool,
    testConnection,
};
