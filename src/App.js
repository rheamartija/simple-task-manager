import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTask } from "./taskSlice";

function App() {
  const [task, setTask] = useState("");

  const dispatch = useDispatch();
  const tasks = useSelector((state) => state.task.tasks);

  const handleAdd = () => {
    if (task.trim() === "") return;

    dispatch(addTask(task));
    setTask("");
  };

  return (
    <div className="container">
      <h1>Task Manager</h1>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button onClick={handleAdd}>Add Task</button>

      <ul>
        {tasks.length === 0 ? (
          <p>No tasks yet</p>
        ) : (
          tasks.map((t) => (
            <li key={t.id}>{t.text}</li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;