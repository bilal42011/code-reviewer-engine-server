import express from "express";
import { analyzeCode, refactorCode } from "./controllers/aiController.js";

const router = express.Router();

router.post("/analyze", analyzeCode);
router.post("/refactor", refactorCode);

export default router;