/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";
import { getTasks } from "../services/api";
import TaskForm from "../components/WeatherWidget";
import TaskList from "../components/TaskList";

export default function TaskTracker() {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Task Tracker</h1>
      <TaskForm refresh={fetchTasks} />
      <TaskList tasks={tasks} refresh={fetchTasks} />
    </div>
  );
}
