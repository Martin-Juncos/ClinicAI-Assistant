import fs from "node:fs/promises";
import path from "node:path";

import pdfParse from "pdf-parse";

import { AppError } from "../utils/appError.js";

export async function extractTextFromFile(file) {
  const extension = path.extname(file.originalname).toLowerCase();

  if (file.mimetype === "application/pdf" || extension === ".pdf") {
    const fileBuffer = await fs.readFile(file.path);
    const parsed = await pdfParse(fileBuffer);
    return parsed.text ?? "";
  }

  if (file.mimetype === "text/plain" || extension === ".txt") {
    return fs.readFile(file.path, "utf8");
  }

  throw new AppError("Formato de documento no soportado.", 400, {
    code: "UNSUPPORTED_DOCUMENT_TYPE",
  });
}
