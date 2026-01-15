const User = require("../models/user.model");
const BcryptUtil = require("../utils/bcrypt.util");
const JwtUtil = require("../utils/jwt.util");

const AuthService = {};

AuthService.register = async (userData) => {
    try {
        const { email, password, username } = userData;

        // 1. Validation
        if (!email || !password || !username) {
            throw new Error(
                "Missing required fields: email, password, username"
            );
        }

        // 2. Kiểm tra email đã tồn tại chưa
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            throw new Error("Email already registered");
        }

        // 3. Validate password strength
        if (password.length < 6) {
            throw new Error("Password must be at least 6 characters long");
        }

        // 4. Hash password
        const hashedPassword = await BcryptUtil.hashPassword(password);

        // 5. Tạo user
        const newUser = await User.create({
            email,
            password: hashedPassword,
            username,
        });

        // 6. Generate JWT token
        const token = JwtUtil.generateToken({
            userId: newUser.id,
            email: newUser.email,
        });

        return {
            user: newUser,
            token,
        };
    } catch (error) {
        throw error;
    }
};

AuthService.login = async (credentials) => {
    try {
        const { email, password } = credentials;

        // 1. Validation
        if (!email || !password) {
            throw new Error("Missing required fields: email, password");
        }

        // 2. Tìm user theo email (lấy cả password để so sánh)
        const user = await User.findByEmail(email);
        if (!user) {
            throw new Error("Invalid email or password");
        }

        // 3. So sánh password
        const isPasswordValid = await BcryptUtil.comparePassword(
            password,
            user.password
        );

        if (!isPasswordValid) {
            throw new Error("Invalid email or password");
        }

        // 4. Generate JWT token
        const token = JwtUtil.generateToken({
            userId: user.id,
            email: user.email,
        });

        // 5. Xóa password khỏi object trước khi trả về
        delete user.password;

        return {
            user,
            token,
        };
    } catch (error) {
        throw error;
    }
};

module.exports = AuthService;
