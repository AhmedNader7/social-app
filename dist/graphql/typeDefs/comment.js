"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentTypeDefs = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.commentTypeDefs = (0, apollo_server_express_1.gql) `
  type Comment {
    id: ID!
    post: Post!
    author: User!
    content: String!
    createdAt: String!
    parentComment: Comment
  }

  extend type Query {
    getComments(postId: ID!, limit: Int = 50): [Comment!]!
  }
`;
//# sourceMappingURL=comment.js.map