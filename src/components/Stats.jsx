import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function Stats() {
  const { tasks } = useContext(TaskContext);
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const percentage = total > 0 ? Math.round("(completed / total) * 100) : 0;
  return <p>{completed}/{total} tâches terminées ({percentage}%)</p>;
}

export default Stats;
