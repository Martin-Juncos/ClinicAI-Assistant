import { Router } from "express";

import {
  listDocumentsController,
  uploadDocument,
} from "../controllers/documentController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { validateRequest } from "../middleware/validateRequest.js";
import { documentUpload } from "../utils/fileStorage.js";
import { ingestDocumentSchema } from "../validations/documentValidation.js";

const router = Router();

router.get("/", asyncHandler(listDocumentsController));
router.post(
  "/ingest",
  documentUpload.single("file"),
  validateRequest(ingestDocumentSchema),
  asyncHandler(uploadDocument),
);

export default router;
