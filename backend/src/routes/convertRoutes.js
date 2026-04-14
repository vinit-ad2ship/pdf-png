import express from "express";
import { upload } from "../middleware/upload.js";
import { convertPDF } from "../controllers/convertController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/pdf-to-png", verifyToken, upload.single("file"), convertPDF);

export default router;


