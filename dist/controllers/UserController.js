"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = void 0;
const UserService_1 = require("../services/UserService");
const createUser = async (req, res, next) => {
    try {
        const payload = req.body;
        const user = await UserService_1.userService.createUser(payload);
        return res.status(201).json({
            id: user.id,
            username: user.username,
            email: user.email,
            roles: user.roles,
        });
    }
    catch (error) {
        return next(error);
    }
};
exports.createUser = createUser;
//# sourceMappingURL=UserController.js.map