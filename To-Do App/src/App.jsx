import { useState } from "react";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTodos([...todos, task]);
    setTask("");
  };


  const deleteTask = (indexToDelete) => {
  setTodos(
    todos.filter((_, index) => index !== indexToDelete)
  );
};

  return (
    <div className="container">
      <h1> Task Tracker</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button onClick={addTask}>Add</button>
      </div>

      <ul>
        {todos.map((todo, index) => (
  <li key={index}>
    {todo}

    <button
      onClick={() => deleteTask(index)}
    >
      Delete
    </button>
  </li>
))}
      </ul>
    </div>
  );
}

export default App;