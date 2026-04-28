import { Schema, model, Types, type HydratedDocument } from "mongoose";

export const connectionStatuses = ["pending", "accepted", "declined"] as const;

export type ConnectionStatus = (typeof connectionStatuses)[number];

export interface ConnectionRequest {
  sender: Types.ObjectId;
  receiver: Types.ObjectId;
  status: ConnectionStatus;
}

export type ConnectionRequestDocument = HydratedDocument<ConnectionRequest>;

const connectionRequestSchema = new Schema<ConnectionRequest>(
  {
    sender: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    receiver: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    status: {
      type: String,
      required: true,
      enum: connectionStatuses,
      default: "pending",
    },
  },
  { timestamps: true },
);

connectionRequestSchema.index({ sender: 1, receiver: 1 }, { unique: true });

export const ConnectionRequestModel = model<ConnectionRequest>(
  "ConnectionRequest",
  connectionRequestSchema,
);
