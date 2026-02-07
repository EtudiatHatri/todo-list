import { createContext, useState, useEffect } from "react";
import axios from "axios";

// Crée une instance Axios avec la base URL
const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api",
});

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  // Charger les tâches depuis Laravel
  const loadTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (error) {
      console.error("Erreur chargement tâches:", error);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  // Ajouter une tâche
  const addTask = async (title, category, color) => {
    try {
      const res = await api.post("/tasks", {
        title,
        category,
        color,
        completed: false, // Toujours initialiser completed
      });
      setTasks([...tasks, res.data]);
    } catch (error) {
      console.error("Erreur ajout tâche:", error);
    }
  };

  // Supprimer une tâche
  const deleteTask = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(tasks.filter((task) => task.id !== id));
    } catch (error) {
      console.error("Erreur suppression:", error);
    }
  };

  // Toggle completed
  const toggleTask = async (id) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    try {
      const res = await api.put(`/tasks/${id}`, {
        completed: !task.completed,
        title: task.title,       // nécessaire pour Laravel (ne pas oublier les champs obligatoires)
        category: task.category, // idem
        color: task.color,       // idem
      });
      setTasks(tasks.map((t) => (t.id === id ? res.data : t)));
    } catch (error) {
      console.error("Erreur toggle tâche:", error);
    }
  };

  // Modifier le titre
  const editTask = async (id, newTitle) => {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    try {
      const res = await api.put(`/tasks/${id}`, {
        title: newTitle,
        completed: task.completed,
        category: task.category,
        color: task.color,
      });
      setTasks(tasks.map((t) => (t.id === id ? res.data : t)));
    } catch (error) {
      console.error("Erreur modification tâche:", error);
    }
  };

  return (
    <TaskContext.Provider
      value={{
        tasks,
        addTask,
        deleteTask,
        toggleTask,
        editTask,
        filter,
        setFilter,
        search,
        setSearch,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}