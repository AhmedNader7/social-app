"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userService = exports.UserService = void 0;
const UserRepository_1 = require("../repositories/UserRepository");
class UserService {
    repository;
    constructor(repository = new UserRepository_1.UserRepository()) {
        this.repository = repository;
    }
    async createUser(payload) {
        const userData = {
            username: payload.username,
            email: payload.email,
            password: payload.password,
            roles: payload.roles && payload.roles.length > 0 ? payload.roles : ["user"],
            isVerified: false,
            friends: [],
        };
        return this.repository.create(userData);
    }
}
exports.UserService = UserService;
exports.userService = new UserService();
//# sourceMappingURL=UserService.js.map