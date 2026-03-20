import { Router } from "express";

import chatRoutes from "./chatRoutes.js";
import documentRoutes from "./documentRoutes.js";
import healthRoutes from "./healthRoutes.js";

const router = Router();

router.use("/health", healthRoutes);
router.use("/chat", chatRoutes);
router.use("/documents", documentRoutes);

export default router;
