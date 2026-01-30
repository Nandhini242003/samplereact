import express from "express";
import db from "../db.js";

const router = express.Router();

// GET all todos
router.get("/", (req, res) => {
  db.query("SELECT * FROM todos ORDER BY created_at DESC", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result);
  });
});

// ADD todos
router.post("/", (req, res) => {
  const { title } = req.body;
  db.query(
    "INSERT INTO todos (title) VALUES (?)",
    [title],
    () => res.json({ success: true })
  );
});

// TOGGLE todos
router.put("/:id", (req, res) => {
  const { completed } = req.body;
  db.query(
    "UPDATE todos SET completed=? WHERE id=?",
    [completed, req.params.id],
    () => res.json({ success: true })
  );
});

// DELETE todos
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM todos WHERE id=?",
    [req.params.id],
    () => res.json({ success: true })
  );
});

export default router;
