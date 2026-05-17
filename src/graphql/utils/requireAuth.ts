import { GraphQLError } from "graphql";
import type { GraphQLContext } from "../context";

export const requireAuth = (context: GraphQLContext) => {
  if (!context.currentUser) {
    throw new GraphQLError("Authentication required", {
      extensions: { code: "UNAUTHENTICATED" },
    });
  }

  return context.currentUser;
};
