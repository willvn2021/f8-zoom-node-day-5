const User = require("../models/user.model");

const UserService = {};

UserService.searchUsers = async (searchQuery) => {
    try {
        // Validation
        if (!searchQuery || searchQuery.trim().length === 0) {
            throw new Error("Search query is required");
        }

        if (searchQuery.trim().length < 2) {
            throw new Error("Search query must be at least 2 characters");
        }

        const users = await User.searchByEmail(searchQuery.trim());

        return users;
    } catch (error) {
        throw error;
    }
};

module.exports = UserService;
