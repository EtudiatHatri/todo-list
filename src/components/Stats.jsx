import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function Stats() {
  const { tasks } = useContext(TaskContext);

  const total = tasks.length;
  const completed = tasks.filter(task => task.completed).length;
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="stats">
      <p>Total : {total}</p>
      <p>Complétées : {completed}</p>
      <p>Pourcentage : {percentage}%</p>
    </div>
  );
}

export default Stats;