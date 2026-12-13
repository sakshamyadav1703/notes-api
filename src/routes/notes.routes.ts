import { Router } from "express";
import * as c from "../controllers/notes.controller";

const router = Router();
router.get("/", c.getNotes);
router.get("/:id", c.getNote);
router.post("/", c.createNote);
router.put("/:id", c.updateNote);
router.delete("/:id", c.deleteNote);

export default router;