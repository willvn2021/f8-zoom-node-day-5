const jwt = require("jsonwebtoken");

const JwtUtil = {};

JwtUtil.generateToken = (payload) => {
    try {
        const token = jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: process.env.JWT_EXPIRES_IN,
        });
        return token;
    } catch (error) {
        throw new Error(`JwtUtil.generateToken: ${error.message}`);
    }
};

//  Verify và decode JWT token
JwtUtil.verifyToken = (token) => {
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        return decoded;
    } catch (error) {
        throw new Error(`JwtUtil.verifyToken: ${error.message}`);
    }
};

module.exports = JwtUtil;
