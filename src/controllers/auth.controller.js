const AuthService = require("../services/auth.service");

const AuthController = {};

AuthController.register = async (req, res, next) => {
    try {
        const userData = req.body;
        const result = await AuthService.register(userData);

        return res.success(result, 201);
    } catch (error) {
        next(error);
    }
};

AuthController.login = async (req, res, next) => {
    try {
        const credentials = req.body;
        const result = await AuthService.login(credentials);

        return res.success(result);
    } catch (error) {
        next(error);
    }
};

module.exports = AuthController;
