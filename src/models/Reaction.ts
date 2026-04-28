import { Schema, model, Types, type HydratedDocument } from "mongoose";

export const reactionTypes = [
  "like",
  "love",
  "haha",
  "wow",
  "sad",
  "angry",
] as const;

export const reactionTargetTypes = ["Post", "Comment"] as const;

export type ReactionType = (typeof reactionTypes)[number];
export type ReactionTargetType = (typeof reactionTargetTypes)[number];

export interface Reaction {
  targetId: Types.ObjectId;
  targetType: ReactionTargetType;
  user: Types.ObjectId;
  type: ReactionType;
}

export type ReactionDocument = HydratedDocument<Reaction>;

const reactionSchema = new Schema<Reaction>(
  {
    targetId: {
      type: Schema.Types.ObjectId,
      required: true,
      index: true,
    },
    targetType: {
      type: String,
      required: true,
      enum: reactionTargetTypes,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    type: { type: String, required: true, enum: reactionTypes },
  },
  { timestamps: true },
);

reactionSchema.index({ targetId: 1, targetType: 1, user: 1 }, { unique: true });

export const ReactionModel = model<Reaction>("Reaction", reactionSchema);
