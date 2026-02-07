import { useEffect, useState } from "react";
import { getTasks, deleteTask } from "./services/api";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const loadTasks = async () => {
    const data = await getTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const confirmDelete = async () => {
    await deleteTask(deleteId);
    setShowConfirm(false);
    setDeleteId(null);
    loadTasks();
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <TaskForm refresh={loadTasks} />

      <TaskList
        tasks={tasks}
        onDeleteClick={(id) => {
          setDeleteId(id);
          setShowConfirm(true);
        }}
      />

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Delete Task</h3>
            <p>Are you sure you want to delete this task?</p>

            <div className="modal-actions">
              <button
                className="action-btn"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>

              <button
                className="action-btn delete-btn"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;