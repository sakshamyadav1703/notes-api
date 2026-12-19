import "dotenv/config";
import express from "express";
import notesRouter from "./routes/notes.routes";
import { errorHandler } from "./middleware/errorHandler";

const app = express();
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});
app.use("/api/notes", notesRouter);

// sabse last me: upar ke kisi bhi route ka error yahan aata hai
app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
