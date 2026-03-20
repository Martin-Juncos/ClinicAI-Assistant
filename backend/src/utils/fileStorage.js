import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";

import multer from "multer";

import { SUPPORTED_UPLOAD_MIME_TYPES } from "../config/constants.js";
import { env } from "../config/env.js";
import { AppError } from "./appError.js";

export async function ensureStorageDirectory() {
  await fs.promises.mkdir(env.documentStoragePath, { recursive: true });
}

const storage = multer.diskStorage({
  destination(_request, _file, callback) {
    fs.mkdir(env.documentStoragePath, { recursive: true }, (error) => {
      callback(error, env.documentStoragePath);
    });
  },
  filename(_request, file, callback) {
    const extension = path.extname(file.originalname);
    callback(
      null,
      `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${extension}`,
    );
  },
});

function fileFilter(_request, file, callback) {
  if (!SUPPORTED_UPLOAD_MIME_TYPES.has(file.mimetype)) {
    callback(
      new AppError(
        "Tipo de archivo no soportado. Solo se aceptan PDF o TXT para el MVP.",
        400,
        {
          code: "UNSUPPORTED_DOCUMENT_TYPE",
        },
      ),
    );
    return;
  }

  callback(null, true);
}

export const documentUpload = multer({
  storage,
  limits: {
    fileSize: 8 * 1024 * 1024,
  },
  fileFilter,
});
