import express from "express";
import db from "../db.js";

const router = express.Router();

// GET note
router.get("/", (req, res) => {
  db.query("SELECT * FROM notes LIMIT 1", (err, result) => {
    if (err) return res.status(500).send(err);
    res.json(result[0] || {});
  });
});

// SAVE note
router.post("/", (req, res) => {
  const { content } = req.body;

  db.query("DELETE FROM notes", () => {
    db.query(
      "INSERT INTO notes (content) VALUES (?)",
      [content],
      () => res.json({ success: true })
    );
  });
});

export default router;
