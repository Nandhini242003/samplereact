import express from "express";
import cors from "cors";
import todos from "./routes/todos.js";  // Changed
import notes from "./routes/notes.js";  // Changed

const app = express();

app.use(cors());
app.use(express.json());

app.use("/todos", todos);
app.use("/notes", notes);

app.listen(3001, () => {
  console.log("🚀 Backend running on 3001");
});