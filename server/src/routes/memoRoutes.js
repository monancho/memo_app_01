import express from "express";
import {
  getMemos,
  createMemo,
  toggleImportant,
  deleteMemo,
} from "../controllers/memoController.js";

const router = express.Router();

router.get("/", getMemos);
router.post("/", createMemo);
router.patch("/:id/important", toggleImportant);
router.delete("/:id", deleteMemo);

export default router;