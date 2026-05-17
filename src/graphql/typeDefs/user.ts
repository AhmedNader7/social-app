import { gql } from "apollo-server-express";

export const userTypeDefs = gql`
  type User {
    id: ID!
    username: String!
    email: String!
    roles: [String!]!
    isVerified: Boolean!
    friends: [User!]!
  }

  extend type Query {
    getUser(id: ID!): User
  }
`;
