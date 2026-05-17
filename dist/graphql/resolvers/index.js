"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolvers = void 0;
const user_1 = require("./user");
const post_1 = require("./post");
const comment_1 = require("./comment");
exports.resolvers = [user_1.userResolvers, post_1.postResolvers, comment_1.commentResolvers];
//# sourceMappingURL=index.js.map