import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskItem({ task }) {
  const { deleteTask, toggleTask, editTask } = useContext(TaskContext);
  const [editMode, setEditMode] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  return (
    <div className="task-item" style={{ borderLeft: `5px solid ${task.color}` }}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {editMode ? (
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          onBlur={() => {
            editTask(task.id, newTitle);
            setEditMode(false);
          }}
        />
      ) : (
        <span
          onDoubleClick={() => setEditMode(true)}
          style={{ textDecoration: task.completed ? "line-through" : "none" }}
        >
          {task.title}
        </span>
      )}

      <button onClick={() => deleteTask(task.id)}>🗑</button>
    </div>
  );
}

export default TaskItem;