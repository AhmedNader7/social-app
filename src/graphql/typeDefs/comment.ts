import { gql } from "apollo-server-express";

export const commentTypeDefs = gql`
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
