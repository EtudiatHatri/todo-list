import { TaskProvider } from "./context/TaskContext";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import SearchBar from "./components/SearchBar";
import Stats from "./components/Stats";
import { ClipboardDocumentListIcon } from "@heroicons/react/24/outline"; // 👈 import icône

function App() {
  return (
    <TaskProvider>
      <div className="app-container">
        <h1 className="app-title">
          <ClipboardDocumentListIcon 
            style={{ width: "28px", height: "28px", marginRight: "8px", verticalAlign: "middle" }} 
          />
          Todo List
        </h1>
        <div className="controls">
          <SearchBar />
          <FilterBar />
        </div>
        <Stats />
        <TaskList />
      </div>
    </TaskProvider>
  );
}

export default App;
