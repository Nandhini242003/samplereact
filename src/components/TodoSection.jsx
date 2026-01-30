/* eslint-disable react-hooks/immutability */
import React, { useState, useEffect } from "react";
import { CheckSquare, Square, Trash2, Plus } from "lucide-react";
import axios from "axios";

const TodoSection = () => {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState("");

  // Fetch todos from backend
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get("http://localhost:3001/todos");
      setTodos(response.data);
    } catch (error) {
      console.error("Error fetching todos:", error);
    }
  };

  // Add new todo
  const addTodo = async () => {
    if (newTodo.trim() === "") return;

    try {
      await axios.post("http://localhost:3001/todos", {
        title: newTodo
      });
      setNewTodo("");
      fetchTodos(); // Refresh the list
    } catch (error) {
      console.error("Error adding todo:", error);
    }
  };

  // Toggle todo completion
  const toggleTodo = async (id, currentStatus) => {
    try {
      await axios.put(`http://localhost:3001/todos/${id}`, {
        completed: currentStatus ? 0 : 1
      });
      fetchTodos(); // Refresh the list
    } catch (error) {
      console.error("Error toggling todo:", error);
    }
  };

  // Delete todo
  const deleteTodo = async (id) => {
    try {
      await axios.delete(`http://localhost:3001/todos/${id}`);
      fetchTodos(); // Refresh the list
    } catch (error) {
      console.error("Error deleting todo:", error);
    }
  };

  // Handle Enter key press
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <div className="flex items-center gap-2 mb-4">
        <CheckSquare className="text-green-600" size={24} />
        <h2 className="text-xl font-bold">Todo List</h2>
      </div>

      {/* Add new todo */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Add task..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          onClick={addTodo}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
        >
          <Plus size={20} />
        </button>
      </div>

      {/* Todo list */}
      <div className="space-y-2 max-h-64 overflow-y-auto">
        {todos.length === 0 ? (
          <p className="text-gray-400 text-center py-4">No tasks yet</p>
        ) : (
          todos.map((todo) => (
            <div
              key={todo.id}
              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors group"
            >
              {/* Checkbox */}
              <button
                onClick={() => toggleTodo(todo.id, todo.completed)}
                className="flex-shrink-0"
              >
                {todo.completed ? (
                  <CheckSquare className="text-green-600" size={20} />
                ) : (
                  <Square className="text-gray-400" size={20} />
                )}
              </button>

              {/* Todo text */}
              <span
                className={`flex-1 ${
                  todo.completed
                    ? "line-through text-gray-400"
                    : "text-gray-800"
                }`}
              >
                {todo.title}
              </span>

              {/* Delete button */}
              <button
                onClick={() => deleteTodo(todo.id)}
                className="flex-shrink-0 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-700"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TodoSection;