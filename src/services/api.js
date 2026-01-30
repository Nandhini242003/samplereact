import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001",
});

// ---------------- TODOS ----------------
export const getTodos = () => API.get("/todos");

export const addTodo = (data) => API.post("/todos", data);

export const updateTodo = (id, data) =>
  API.put(`/todos/${id}`, data);

export const deleteTodo = (id) =>
  API.delete(`/todos/${id}`);


// ---------------- NOTES ----------------
export const getNote = () => API.get("/notes");

export const saveNote = (data) => API.post("/notes", data);
