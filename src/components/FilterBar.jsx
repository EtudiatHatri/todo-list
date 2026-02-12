import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function FilterBar() {
  const { filter, setFilter } = useContext(TaskContext);
  return (
    <div style={{ display: "flex", gap: "5px", margin: "10px 0" }}>
      <button onClick={() => setFilter("all")} style={{ backgroundColor: filter==="all"?"#3b82f6":"#eee" }}>Toutes</button>
      <button onClick={() => setFilter("active")} style={{ backgroundColor: filter==="active"?"#3b82f6":"#eee" }}>Actives</button>
      <button onClick={() => setFilter("completed")} style={{ backgroundColor: filter==="completed"?"#3b82f6":"#eee" }}>Complétées</button>
    </div>
  );
}

export default FilterBar;
