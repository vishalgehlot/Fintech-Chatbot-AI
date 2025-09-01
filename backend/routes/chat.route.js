import express from "express";
import { chatHandler } from "../controller/chat.controller.js";

const router = express.Router();

router.post("/query", chatHandler);

export default router;
