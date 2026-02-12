import { useContext, useState } from "react";
import { TaskContext } from "../context/TaskContext";
import TaskItem from "./TaskItem";
import TaskForm from "./TaskForm";

function TaskList() {
  const { tasks, filter, search, deleteTask, toggleTask } = useContext(TaskContext);
  const [editingTask, setEditingTask] = useState(null);

  const filteredTasks = tasks.filter(t => {
    if (filter === "active" && t.completed) return false;
    if (filter === "completed" && !t.completed) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div>
      <TaskForm taskToEdit={editingTask} onFinishEdit={() => setEditingTask(null)} />
      {filteredTasks.length > 0 ? (
        filteredTasks.map(t => (
          <TaskItem
            key={t.id}
            task={t}
            onEdit={() => setEditingTask(t)}
            onDelete={deleteTask}       // 👈 relié au contexte
            onToggle={toggleTask}       // 👈 relié au contexte
          />
        ))
      ) : (
        <p>Aucune tâche</p>
      )}
    </div>
  );
}

export default TaskList;
