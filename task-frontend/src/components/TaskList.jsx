import TaskCard from "./TaskCard";

export default function TaskList({ tasks, onDeleteClick }) {
  return (
    <div className="list">
      {tasks.map((task) => (
        <TaskCard
          key={task._id}
          task={task}
          onDeleteClick={onDeleteClick}
        />
      ))}
    </div>
  );
}