import { useState, useEffect, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskForm({ taskToEdit, onFinishEdit }) {
  const { addTask, updateTask } = useContext(TaskContext);

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Travail");
  const [color, setColor] = useState("#3b82f6");

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setCategory(taskToEdit.category);
      setColor(taskToEdit.color);
    } else {
      resetForm();
    }
  }, [taskToEdit]);

  const resetForm = () => {
    setTitle("");
    setCategory("Travail");
    setColor("#3b82f6");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return alert("Veuillez saisir un titre");

    const taskData = {
      title,
      category,
      color,
    };

    if (taskToEdit) {
      updateTask(taskToEdit.id, taskData);
      onFinishEdit && onFinishEdit();
    } else {
      addTask(taskData);
      resetForm();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Titre..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Travail">Travail</option>
        <option value="École">École</option>
        <option value="Personnel">Personnel</option>
      </select>

      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />

      <button type="submit">
        {taskToEdit ? "Modifier" : "Ajouter"}
      </button>

      {taskToEdit && (
        <button type="button" onClick={onFinishEdit}>
          Annuler
        </button>
      )}
    </form>
  );
}

export default TaskForm;
