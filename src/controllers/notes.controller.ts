import { Request, Response } from "express";

interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

let notes: Note[] = [];
let nextId = 1;

export const getNotes = (_req: Request, res: Response) => {
  res.json(notes);
};

export const getNote = (req: Request, res: Response) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.json(note);
};

export const createNote = (req: Request, res: Response) => {
  const { title, content } = req.body;
  const note: Note = {
    id: nextId++,
    title,
    content,
    createdAt: new Date().toISOString(),
  };
  notes.push(note);
  res.status(201).json(note);
};

export const updateNote = (req: Request, res: Response) => {
  const note = notes.find((n) => n.id === Number(req.params.id));
  if (!note) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  const { title, content } = req.body;
  note.title = title ?? note.title;
  note.content = content ?? note.content;
  res.json(note);
};

export const deleteNote = (req: Request, res: Response) => {
  const before = notes.length;
  notes = notes.filter((n) => n.id !== Number(req.params.id));
  if (notes.length === before) {
    res.status(404).json({ error: "Note not found" });
    return;
  }
  res.status(204).send();
};