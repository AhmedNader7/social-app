import { gql } from "apollo-server-express";
import { userTypeDefs } from "./user";
import { postTypeDefs } from "./post";
import { commentTypeDefs } from "./comment";

const baseTypeDefs = gql`
  type Query {
    _empty: String
  }

  type Mutation {
    _empty: String
  }
`;

export const typeDefs = [
  baseTypeDefs,
  userTypeDefs,
  postTypeDefs,
  commentTypeDefs,
];
