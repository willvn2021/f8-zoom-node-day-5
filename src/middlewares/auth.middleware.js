const JwtUtil = require("../utils/jwt.util");

const authMiddleware = (req, res, next) => {
    try {
        //Lấy token từ header
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.error(401, "Access denied. No token provided.");
        }

        //Check Bearer token
        if (!authHeader.startsWith("Bearer ")) {
            return res.error(401, "Invalid token format. Use Bearer token.");
        }

        //Tách chữ Bearer prefix
        const token = authHeader.substring(7);

        //Verify token
        const decoded = JwtUtil.verifyToken(token);

        //Gán user info vào req để các controller sau sử dụng
        req.user = {
            userId: decoded.userId,
            email: decoded.email,
        };

        next();
    } catch (error) {
        return res.error(401, "Invalid or expired token.", error.message);
    }
};

module.exports = authMiddleware;
