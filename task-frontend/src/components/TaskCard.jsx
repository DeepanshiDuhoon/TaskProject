export default function TaskCard({ task, onDeleteClick }) {
  return (
    <div className={`card ${task.status === "Done" ? "done" : ""}`}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>

      <div className="footer">
        <span className="status">{task.status}</span>

        <button
          className="action-btn delete-btn"
          onClick={() => onDeleteClick(task._id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}