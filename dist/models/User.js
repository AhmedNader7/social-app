"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = void 0;
const mongoose_1 = require("mongoose");
const hashService_1 = require("../utils/hashService");
const userSchema = new mongoose_1.Schema({
    username: { type: String, required: true, unique: true, trim: true },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: { type: String, required: true, select: false },
    roles: { type: [String], required: true, default: ["user"] },
    isVerified: { type: Boolean, required: true, default: false },
    friends: {
        type: [mongoose_1.Schema.Types.ObjectId],
        ref: "User",
        required: true,
        default: [],
    },
}, { timestamps: true });
userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }
    if (this.password.startsWith("$2")) {
        return;
    }
    this.password = await hashService_1.hashService.hash(this.password);
});
exports.UserModel = (0, mongoose_1.model)("User", userSchema);
//# sourceMappingURL=User.js.map