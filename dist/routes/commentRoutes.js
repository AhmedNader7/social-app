"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.commentRouter = void 0;
const express_1 = require("express");
const CommentController_1 = require("../controllers/CommentController");
const CommentParamsDTO_1 = require("../dtos/comment/CommentParamsDTO");
const CreateCommentDTO_1 = require("../dtos/comment/CreateCommentDTO");
const authenticate_1 = require("../middleware/authenticate");
const validateRequest_1 = require("../middleware/validateRequest");
const router = (0, express_1.Router)({ mergeParams: true });
exports.commentRouter = router;
router.post("/", authenticate_1.authenticate, (0, validateRequest_1.validateRequestParams)(CommentParamsDTO_1.postParamSchema), (0, validateRequest_1.validateRequestBody)(CreateCommentDTO_1.createCommentSchema), CommentController_1.createComment);
router.get("/", (0, validateRequest_1.validateRequestParams)(CommentParamsDTO_1.postParamSchema), CommentController_1.getComments);
router.delete("/:commentId", authenticate_1.authenticate, (0, validateRequest_1.validateRequestParams)(CommentParamsDTO_1.commentParamSchema), CommentController_1.deleteComment);
//# sourceMappingURL=commentRoutes.js.map