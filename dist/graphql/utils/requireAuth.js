"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = void 0;
const graphql_1 = require("graphql");
const requireAuth = (context) => {
    if (!context.currentUser) {
        throw new graphql_1.GraphQLError("Authentication required", {
            extensions: { code: "UNAUTHENTICATED" },
        });
    }
    return context.currentUser;
};
exports.requireAuth = requireAuth;
//# sourceMappingURL=requireAuth.js.map