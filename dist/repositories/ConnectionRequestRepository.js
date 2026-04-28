"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectionRequestRepository = void 0;
const BaseRepository_1 = require("./BaseRepository");
const ConnectionRequest_1 = require("../models/ConnectionRequest");
class ConnectionRequestRepository extends BaseRepository_1.BaseRepository {
    constructor() {
        super(ConnectionRequest_1.ConnectionRequestModel);
    }
    async findBetweenUsers(userA, userB) {
        return this.model
            .findOne({
            $or: [
                { sender: userA, receiver: userB },
                { sender: userB, receiver: userA },
            ],
        })
            .exec();
    }
    async findAcceptedBetweenUsers(userA, userB) {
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
exports.ConnectionRequestRepository = ConnectionRequestRepository;
//# sourceMappingURL=ConnectionRequestRepository.js.map