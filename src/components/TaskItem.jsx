function TaskItem({ task, onEdit, onDelete, onToggle }) {
  return (
    <div 
      className="task-item"
      style={{ borderLeft: `6px solid ${task.color}` }} // 👈 couleur dynamique
    >
      {/* 👇 Checkbox pour marquer terminé */}
      <input 
        type="checkbox" 
        checked={task.completed} 
        onChange={() => onToggle(task.id)} 
      />

      <span className={task.completed ? "completed" : ""}>
        {/* 👇 Pastille colorée */}
        <span 
          className="task-color-dot" 
          style={{ backgroundColor: task.color }}
        ></span>
        {task.title} ({task.category})
      </span>

      <div>
        <button onClick={() => onEdit(task)}>✏️</button>
        <button onClick={() => onDelete(task.id)}>🗑️</button>
      </div>
    </div>
  );
}

export default TaskItem;
