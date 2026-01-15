const UserService = require("../services/user.service");

const UserController = {};

UserController.searchUsers = async (req, res, next) => {
    try {
        const { q } = req.query;

        const users = await UserService.searchUsers(q);

        return res.success({ users });
    } catch (error) {
        next(error);
    }
};

module.exports = UserController;
