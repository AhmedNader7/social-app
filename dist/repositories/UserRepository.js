"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRepository = void 0;
const BaseRepository_1 = require("./BaseRepository");
const User_1 = require("../models/User");
class UserRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super(User_1.UserModel);
    }
    async findByEmail(email) {
        return this.model.findOne({ email: email.toLowerCase() }).exec();
    }
    async findByUsername(username) {
        return this.model.findOne({ username }).exec();
    }
    async findByEmailWithPassword(email) {
        return this.model
            .findOne({ email: email.toLowerCase() })
            .select("+password")
            .exec();
    }
}
exports.UserRepository = UserRepository;
//# sourceMappingURL=UserRepository.js.map