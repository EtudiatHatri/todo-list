import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

function TaskList() {
  const { tasks, filter, search } = useContext(TaskContext);
  const [editingTask, setEditingTask] = useState(null);

  // Filtrage
  const filteredTasks = tasks.filter(task => {
    // Filtre par statut
    if (filter === "active" && task.completed) return false;
    if (filter === "completed" && !task.completed) return false;
    
    // Filtre par recherche
    if (search && !task.title.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    
    return true;
  });

  const total = filteredTasks.length;
  const completed = filteredTasks.filter(t => t.completed).length;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Formulaire pour ajout / modification */}
      <TaskForm
        taskToEdit={editingTask}
        onFinishEdit={() => setEditingTask(null)}
      />

      {/* Statistiques */}
      {total > 0 && (
        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
          <div className="font-semibold text-gray-700">
            {completed} / {total} tâches terminées ({percentage}%)
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
            <div 
              className="bg-blue-600 h-2.5 rounded-full" 
              style={{ width: `${percentage}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Liste des tâches */}
      <div className="mt-6">
        {filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onEdit={() => setEditingTask(task)}
            />
          ))
        ) : (
          <div className="text-center p-8 bg-gray-50 rounded-lg">
            <p className="text-gray-500 text-lg">Aucune tâche trouvée</p>
            {tasks.length === 0 && (
              <p className="text-gray-400 mt-2">Commencez par ajouter une tâche ci-dessus</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default TaskList;