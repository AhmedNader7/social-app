"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userResolvers = void 0;
const mongoose_1 = require("mongoose");
const User_1 = require("../../models/User");
const AppError_1 = require("../../utils/AppError");
const ensureObjectId = (value, label) => {
    if (!mongoose_1.Types.ObjectId.isValid(value)) {
        throw new AppError_1.AppError(`Invalid ${label}`, 400, "INVALID_ID");
    }
    return new mongoose_1.Types.ObjectId(value);
};
exports.userResolvers = {
    Query: {
        getUser: (async (_parent, args) => {
            const userId = ensureObjectId(args.id, "user id");
            return User_1.UserModel.findById(userId).exec();
        }),
    },
    User: {
        friends: (async (parent) => {
            if (!parent.friends || parent.friends.length === 0) {
                return [];
            }
            return User_1.UserModel.find({ _id: { $in: parent.friends } }).exec();
        }),
    },
};
//# sourceMappingURL=user.js.map