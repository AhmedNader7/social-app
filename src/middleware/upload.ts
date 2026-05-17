import multer from "multer";

const maxSizeMb = Number(process.env.ASSET_MAX_SIZE_MB ?? "10");
const maxSizeBytes = Number.isFinite(maxSizeMb)
  ? maxSizeMb * 1024 * 1024
  : 10 * 1024 * 1024;

export const uploadSingle = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: maxSizeBytes },
}).single("file");
