import { Schema, model, Types, type HydratedDocument } from "mongoose";
import { hashService } from "../utils/hashService";

export interface User {
  username: string;
  email: string;
  password: string;
  roles: string[];
  isVerified: boolean;
  friends: Types.ObjectId[];
}

export type UserDocument = HydratedDocument<User>;

const userSchema = new Schema<User>(
  {
    username: { type: String, required: true, unique: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true, select: false },
    roles: { type: [String], required: true, default: ["user"] },
    isVerified: { type: Boolean, required: true, default: false },
    friends: {
      type: [Schema.Types.ObjectId],
      ref: "User",
      required: true,
      default: [],
    },
  },
  { timestamps: true },
);

userSchema.pre<UserDocument>("save", async function (this: UserDocument) {
  if (!this.isModified("password")) {
    return;
  }

  if (this.password.startsWith("$2")) {
    return;
  }

  this.password = await hashService.hash(this.password);
});

export const UserModel = model<User>("User", userSchema);
