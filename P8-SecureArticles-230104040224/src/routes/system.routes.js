import express from "express";
import { healthCheck } from "../controllers/system.controller.js";

const router = express.Router();

router.get("/health", healthCheck);

export default router;
