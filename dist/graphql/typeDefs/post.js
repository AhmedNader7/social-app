"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postTypeDefs = void 0;
const apollo_server_express_1 = require("apollo-server-express");
exports.postTypeDefs = (0, apollo_server_express_1.gql) `
  type Post {
    id: ID!
    author: User!
    content: String!
    mediaUrl: String
    createdAt: String!
    comments(limit: Int = 20): [Comment!]!
  }

  input CreatePostInput {
    content: String!
    mediaUrl: String
  }

  input UpdatePostInput {
    content: String
    mediaUrl: String
  }

  extend type Query {
    getPosts(limit: Int = 20, offset: Int = 0): [Post!]!
  }

  extend type Mutation {
    createPost(input: CreatePostInput!): Post!
    updatePost(id: ID!, input: UpdatePostInput!): Post!
    deletePost(id: ID!): Boolean!
  }
`;
//# sourceMappingURL=post.js.map