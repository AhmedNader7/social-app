import { Types } from "mongoose";
import { UserModel, type UserDocument } from "../../models/User";
import { AppError } from "../../utils/AppError";
import type { GraphQLContext } from "../context";

type GetUserArgs = { id: string };

type ResolverFn<Parent, Args, Result> = (
  parent: Parent,
  args: Args,
  context: GraphQLContext,
) => Promise<Result> | Result;

const ensureObjectId = (value: string, label: string): Types.ObjectId => {
  if (!Types.ObjectId.isValid(value)) {
    throw new AppError(`Invalid ${label}`, 400, "INVALID_ID");
  }

  return new Types.ObjectId(value);
};

export const userResolvers = {
  Query: {
    getUser: (async (_parent, args: GetUserArgs) => {
      const userId = ensureObjectId(args.id, "user id");
      return UserModel.findById(userId).exec();
    }) as ResolverFn<unknown, GetUserArgs, UserDocument | null>,
  },
  User: {
    friends: (async (parent: UserDocument) => {
      if (!parent.friends || parent.friends.length === 0) {
        return [];
      }

      return UserModel.find({ _id: { $in: parent.friends } }).exec();
    }) as ResolverFn<UserDocument, Record<string, never>, UserDocument[]>,
  },
};
