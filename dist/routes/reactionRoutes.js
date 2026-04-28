"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reactionRouter = void 0;
const express_1 = require("express");
const ReactionController_1 = require("../controllers/ReactionController");
const AddReactionDTO_1 = require("../dtos/post/AddReactionDTO");
const authenticate_1 = require("../middleware/authenticate");
const validateRequest_1 = require("../middleware/validateRequest");
const router = (0, express_1.Router)();
exports.reactionRouter = router;
router.post("/", authenticate_1.authenticate, (0, validateRequest_1.validateRequestBody)(AddReactionDTO_1.addReactionSchema), ReactionController_1.addReaction);
//# sourceMappingURL=reactionRoutes.js.map