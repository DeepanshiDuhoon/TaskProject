import { useState } from "react";
import { createTask } from "../services/api";

export default function TaskForm({ refresh }) {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "Pending"
  });

  const submitHandler = async (e) => {
    e.preventDefault();
    await createTask(task);
    setTask({ title: "", description: "", status: "Pending" });
    refresh();
  };

  return (
    <form onSubmit={submitHandler} className="form">
      <input
        placeholder="Task title"
        value={task.title}
        onChange={(e) => setTask({ ...task, title: e.target.value })}
        required
      />

      <textarea
        placeholder="Task description"
        value={task.description}
        onChange={(e) =>
          setTask({ ...task, description: e.target.value })
        }
      />

      <select
        value={task.status}
        onChange={(e) =>
          setTask({ ...task, status: e.target.value })
        }
      >
        <option>Pending</option>
        <option>In Progress</option>
        <option>Done</option>
      </select>

      <button>Add Task</button>
    </form>
  );
}