import {
  Router,
  type Request,
  type Response,
  type NextFunction,
} from "express";
import { container } from "../core/container";
import { TOKENS } from "../core/tokens";
import { uploadSingle } from "../middleware/upload";
import type { IStorageProvider } from "../providers/interfaces/IStorageProvider";
import { AppError } from "../utils/AppError";

const router = Router();

const storageProvider = (): IStorageProvider =>
  container.resolve(TOKENS.storageProvider);

const sanitizeFileName = (name: string): string =>
  name.replace(/[^a-zA-Z0-9._-]/g, "_");

router.post(
  "/",
  uploadSingle,
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const file = req.file;
      if (!file) {
        throw new AppError("File is required", 400, "FILE_REQUIRED");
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
    } catch (error) {
      next(error);
    }
  },
);

router.get(
  "/:key/url",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { key } = req.params;
      const url = await storageProvider().getSignedUrl(key);
      res.json({ url });
    } catch (error) {
      next(error);
    }
  },
);

router.get("/:key", async (req: Request, res: Response, next: NextFunction) => {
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
  } catch (error) {
    next(error);
  }
});

export { router as assetsRouter };
