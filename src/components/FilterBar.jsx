import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function FilterBar() {
  const { filter, setFilter } = useContext(TaskContext);

  return (
    <div className="filter-bar">
      <button onClick={() => setFilter("all")} className={filter === "all" ? "active" : ""}>Toutes</button>
      <button onClick={() => setFilter("active")} className={filter === "active" ? "active" : ""}>Actives</button>
      <button onClick={() => setFilter("completed")} className={filter === "completed" ? "active" : ""}>Complétées</button>
    </div>
  );
}

export default FilterBar;