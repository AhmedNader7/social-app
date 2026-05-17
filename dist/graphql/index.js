"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initGraphQL = void 0;
const apollo_server_express_1 = require("apollo-server-express");
const socket_1 = require("../socket");
const context_1 = require("./context");
const resolvers_1 = require("./resolvers");
const typeDefs_1 = require("./typeDefs");
const initGraphQL = async (app) => {
    const server = new apollo_server_express_1.ApolloServer({
        typeDefs: typeDefs_1.typeDefs,
        resolvers: resolvers_1.resolvers,
        context: ({ req }) => (0, context_1.buildContext)(req, (0, socket_1.getSocketServer)()),
    });
    await server.start();
    server.applyMiddleware({ app, path: "/graphql" });
};
exports.initGraphQL = initGraphQL;
//# sourceMappingURL=index.js.map