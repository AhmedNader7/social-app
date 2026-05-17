"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.typeDefs = void 0;
const apollo_server_express_1 = require("apollo-server-express");
const user_1 = require("./user");
const post_1 = require("./post");
const comment_1 = require("./comment");
const baseTypeDefs = (0, apollo_server_express_1.gql) `
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }
`;
exports.typeDefs = [
    baseTypeDefs,
    user_1.userTypeDefs,
    post_1.postTypeDefs,
    comment_1.commentTypeDefs,
];
//# sourceMappingURL=index.js.map