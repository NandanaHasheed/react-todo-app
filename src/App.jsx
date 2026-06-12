import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (task.trim() === "") return;

    setTasks([...tasks, { text: task, completed: false }]);
    setTask("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>To-Do List</h1>

      <input
        type="text"
        placeholder="Enter a task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((item, index) => (
        <li
  key={index}
  style={{
    textDecoration: item.completed ? "line-through" : "none",
  }}
>
  <span
    onClick={() => {
      const updatedTasks = [...tasks];
      updatedTasks[index].completed =
        !updatedTasks[index].completed;
      setTasks(updatedTasks);
    }}
    style={{ cursor: "pointer", marginRight: "10px" }}
  >
    {item.text}
  </span>

  <button
    onClick={() =>
      setTasks(tasks.filter((_, i) => i !== index))
    }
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