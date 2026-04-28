"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addReactionSchema = void 0;
const zod_1 = require("zod");
const Reaction_1 = require("../../models/Reaction");
const objectIdRegex = /^[a-fA-F0-9]{24}$/;
exports.addReactionSchema = zod_1.z.object({
    targetId: zod_1.z.string().regex(objectIdRegex),
    targetType: zod_1.z.enum(Reaction_1.reactionTargetTypes),
    type: zod_1.z.enum(Reaction_1.reactionTypes),
});
//# sourceMappingURL=AddReactionDTO.js.map