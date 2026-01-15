const bcrypt = require("bcryptjs");

const BcryptUtil = {};

//Hash a plain password

BcryptUtil.hashPassword = async (plainPassword) => {
    try {
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
        return hashedPassword;
    } catch (error) {
        throw new Error(`BcryptUtil.hashPassword: ${error.message}`);
    }
};

//Compare plain password

BcryptUtil.comparePassword = async (plainPassword, hashedPassword) => {
    try {
        const isMatch = await bcrypt.compare(plainPassword, hashedPassword);
        return isMatch;
    } catch (error) {
        throw new Error(`BcryptUtil.comparePassword: ${error.message}`);
    }
};

module.exports = BcryptUtil;
