import { ApolloServer } from "apollo-server-express";
import type { Express } from "express";
import { getSocketServer } from "../socket";
import { buildContext } from "./context";
import { resolvers } from "./resolvers";
import { typeDefs } from "./typeDefs";

export const initGraphQL = async (app: Express): Promise<void> => {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req }) => buildContext(req, getSocketServer()),
  });

  await server.start();
  server.applyMiddleware({ app, path: "/graphql" });
};
