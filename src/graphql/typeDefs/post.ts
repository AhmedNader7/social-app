import { gql } from "apollo-server-express";

export const postTypeDefs = gql`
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
