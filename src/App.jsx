import { TaskProvider } from "./context/TaskContext";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterBar from "./components/FilterBar";
import SearchBar from "./components/SearchBar";
import Stats from "./components/Stats";

function App() {
  return (
    <TaskProvider>
      <div className="container">
        <h1>Todo App</h1>
        <TaskForm />
        <SearchBar />
        <FilterBar />
        <Stats />
        <TaskList />
      </div>
    </TaskProvider>
  );
}

export default App;