import { useState, useEffect, useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function TaskForm({ taskToEdit, onFinishEdit }) {
  const { addTask, editTask } = useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("Travail");
  const [color, setColor] = useState("#3b82f6");

  // Remplir le formulaire si une tâche est en édition
  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title);
      setCategory(taskToEdit.category);
      setColor(taskToEdit.color);
    } else {
      // Réinitialiser pour l'ajout
      setTitle("");
      setCategory("Travail");
      setColor("#3b82f6");
    }
  }, [taskToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (title.trim() === "") {
      alert("Veuillez saisir un titre");
      return;
    }

    if (taskToEdit) {
      // MODE ÉDITION
      editTask(taskToEdit.id, title, category, color);
      if (onFinishEdit) onFinishEdit(); // Ferme le mode édition si callback fourni
    } else {
      // MODE AJOUT
      addTask(title, category, color);
    }

    // Réinitialiser seulement en mode AJOUT
    if (!taskToEdit) {
      setTitle("");
      setCategory("Travail");
      setColor("#3b82f6");
    }
  };

  const handleCancel = () => {
    if (onFinishEdit) onFinishEdit(); // Annule l'édition
    setTitle("");
    setCategory("Travail");
    setColor("#3b82f6");
  };

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Titre de la tâche..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="Travail">Travail</option>
        <option value="École">École</option>
        <option value="Personnel">Personnel</option>
      </select>

      <div className="color-picker">
        <label>Couleur : </label>
        <input 
          type="color" 
          value={color} 
          onChange={(e) => setColor(e.target.value)} 
        />
      </div>

      <div className="form-buttons">
        <button type="submit" className="btn-primary">
          {taskToEdit ? "Modifier" : "Ajouter"}
        </button>
        
        {taskToEdit && (
          <button 
            type="button" 
            onClick={handleCancel}
            className="btn-secondary"
          >
            Annuler
          </button>
        )}
      </div>
    </form>
  );
}

export default TaskForm;