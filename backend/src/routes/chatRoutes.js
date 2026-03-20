import { Router } from "express";

import {
  askChatQuestion,
  listChatMessages,
} from "../controllers/chatController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { validateRequest } from "../middleware/validateRequest.js";
import {
  askQuestionSchema,
  sessionParamsSchema,
} from "../validations/chatValidation.js";

const router = Router();

router.post("/ask", validateRequest(askQuestionSchema), asyncHandler(askChatQuestion));
router.get(
  "/sessions/:sessionId/messages",
  validateRequest(sessionParamsSchema),
  asyncHandler(listChatMessages),
);

export default router;
