import { BaseRepository } from "./BaseRepository";
import {
  ConnectionRequest,
  ConnectionRequestDocument,
  ConnectionRequestModel,
} from "../models/ConnectionRequest";

export class ConnectionRequestRepository extends BaseRepository<ConnectionRequest> {
  constructor() {
    super(ConnectionRequestModel);
  }

  async findBetweenUsers(
    userA: string,
    userB: string,
  ): Promise<ConnectionRequestDocument | null> {
    return this.model
      .findOne({
        $or: [
          { sender: userA, receiver: userB },
          { sender: userB, receiver: userA },
        ],
      })
      .exec();
  }

  async findAcceptedBetweenUsers(
    userA: string,
    userB: string,
  ): Promise<ConnectionRequestDocument | null> {
    return this.model
      .findOne({
        status: "accepted",
        $or: [
          { sender: userA, receiver: userB },
          { sender: userB, receiver: userA },
        ],
      })
      .exec();
  }
}
