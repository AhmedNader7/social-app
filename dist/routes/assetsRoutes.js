"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assetsRouter = void 0;
const express_1 = require("express");
const container_1 = require("../core/container");
const tokens_1 = require("../core/tokens");
const upload_1 = require("../middleware/upload");
const AppError_1 = require("../utils/AppError");
const router = (0, express_1.Router)();
exports.assetsRouter = router;
const storageProvider = () => container_1.container.resolve(tokens_1.TOKENS.storageProvider);
const sanitizeFileName = (name) => name.replace(/[^a-zA-Z0-9._-]/g, "_");
router.post("/", upload_1.uploadSingle, async (req, res, next) => {
    try {
        const file = req.file;
        if (!file) {
            throw new AppError_1.AppError("File is required", 400, "FILE_REQUIRED");
        }
        const safeName = sanitizeFileName(file.originalname || "upload.bin");
        const key = `${Date.now()}-${safeName}`;
        await storageProvider().uploadFile({
            key,
            body: file.buffer,
            contentType: file.mimetype,
            contentLength: file.size,
        });
        const url = await storageProvider().getSignedUrl(key);
        res.status(201).json({ key, url });
    }
    catch (error) {
        next(error);
    }
});
router.get("/:key/url", async (req, res, next) => {
    try {
        const { key } = req.params;
        const url = await storageProvider().getSignedUrl(key);
        res.json({ url });
    }
    catch (error) {
        next(error);
    }
});
router.get("/:key", async (req, res, next) => {
    try {
        const { key } = req.params;
        const file = await storageProvider().getFile(key);
        if (file.contentType) {
            res.setHeader("Content-Type", file.contentType);
        }
        if (typeof file.contentLength === "number") {
            res.setHeader("Content-Length", file.contentLength.toString());
        }
        file.body.pipe(res);
    }
    catch (error) {
        next(error);
    }
});
//# sourceMappingURL=assetsRoutes.js.map