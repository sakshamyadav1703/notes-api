import { Request, Response } from "express";
import { pool } from "../db";
import { asyncHandler } from "../middleware/asyncHandler";

// "5" -> 5, "abc" -> null
const parseId = (value: string): number | null => {
  const id = Number(value);
  return Number.isInteger(id) && id > 0 ? id : null;
};

// GET /api/notes
export const getNotes = asyncHandler(async (_req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM notes ORDER BY id DESC");
  res.json(result.rows);
});

// GET /api/notes/:id
export const getNote = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id as string);
  if (id === null) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const result = await pool.query("SELECT * FROM notes WHERE id = $1", [id]);
  if (result.rows.length === 0) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(result.rows[0]);
});

// POST /api/notes
export const createNote = asyncHandler(async (req: Request, res: Response) => {
  const { title, content } = req.body ?? {};
  if (typeof title !== "string" || title.trim() === "" || title.length > 200) {
    res.status(400).json({ error: "title is required (max 200 characters)" });
    return;
  }
  if (content !== undefined && typeof content !== "string") {
    res.status(400).json({ error: "content must be a string" });
    return;
  }
  const result = await pool.query(
    "INSERT INTO notes (title, content) VALUES ($1, $2) RETURNING *",
    [title.trim(), content ?? ""]
  );
  res.status(201).json(result.rows[0]);
});

// PUT /api/notes/:id
export const updateNote = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id as string);
  if (id === null) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const { title, content } = req.body ?? {};
  if (title !== undefined && (typeof title !== "string" || title.trim() === "" || title.length > 200)) {
    res.status(400).json({ error: "title must be a non-empty string (max 200 characters)" });
    return;
  }
  if (content !== undefined && typeof content !== "string") {
    res.status(400).json({ error: "content must be a string" });
    return;
  }
  const result = await pool.query(
    `UPDATE notes
     SET title = COALESCE($1, title),
         content = COALESCE($2, content),
         updated_at = now()
     WHERE id = $3
     RETURNING *`,
    [title?.trim() ?? null, content ?? null, id]
  );
  if (result.rows.length === 0) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(result.rows[0]);
});

// DELETE /api/notes/:id
export const deleteNote = asyncHandler(async (req: Request, res: Response) => {
  const id = parseId(req.params.id as string);
  if (id === null) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  const result = await pool.query("DELETE FROM notes WHERE id = $1 RETURNING id", [id]);
  if (result.rows.length === 0) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.status(204).send();
});
