import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";

function SearchBar() {
  const { search, setSearch } = useContext(TaskContext);
  return <input type="text" placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)} />;
}

export default SearchBar;
