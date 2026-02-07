import { useState, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskForm() {
  const { addTask } = useContext(TaskContext);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Travail");
  const [color, setColor] = useState("#3b82f6");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;

    addTask(title, category, color);
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Nouvelle tâche..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option>Travail</option>
        <option>École</option>
        <option>Personnel</option>
      </select>

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />

      <button>Ajouter</button>
    </form>
  );
}

export default TaskForm;