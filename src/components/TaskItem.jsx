import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskItem({ task, onEdit }) {
  const { toggleTask, deleteTask } = useContext(TaskContext);

  return (
    <div
      className={`flex justify-between items-center p-3 mb-2 rounded-md shadow-md`}
      style={{ backgroundColor: task.color }}
    >
      <span
        onClick={() => toggleTask(task.id)}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer",
          flex: 1
        }}
      >
        {task.title} ({task.category})
      </span>

      <div className="flex gap-2">
        <button
          onClick={onEdit}
          className="px-2 py-1 rounded bg-yellow-400 hover:bg-yellow-500 text-white"
        >
          ✏️
        </button>
        <button
          onClick={() => deleteTask(task.id)}
          className="px-2 py-1 rounded bg-red-500 hover:bg-red-600 text-white"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}

export default TaskItem;