import { userResolvers } from "./user";
import { postResolvers } from "./post";
import { commentResolvers } from "./comment";

export const resolvers = [userResolvers, postResolvers, commentResolvers];
