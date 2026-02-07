import { createContext, useState, useEffect } from "react";

export const TaskContext = createContext();

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all"); // all | active | completed
  const [search, setSearch] = useState("");

  // Charger depuis localStorage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  // Sauvegarder dans localStorage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Ajouter une tâche
  const addTask = (title, category, color) => {
    const newTask = {
      id: Date.now(),
      title,
      completed: false,
      category,
      color
    };
    setTasks([...tasks, newTask]);
  };

  // Supprimer
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Compléter
  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Modifier
  const editTask = (id, newTitle) => {
    setTasks(
      tasks.map(task =>
        task.id === id ? { ...task, title: newTitle } : task
      )
    );
  };

  return (
    <TaskContext.Provider value={{
      tasks,
      addTask,
      deleteTask,
      toggleTask,
      editTask,
      filter,
      setFilter,
      search,
      setSearch
    }}>
      {children}
    </TaskContext.Provider>
  );
}