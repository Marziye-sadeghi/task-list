import {useEffect, useMemo, useState } from "react";
import "./style/style.css";
import Stats from "./component/state";
import TaskColumn from "./component/TaskColumn";

export default function App() {
  const [tasks, setTasks] = useState(() => {
  const savedTasks = localStorage.getItem("tasks");

  return savedTasks ? JSON.parse(savedTasks) : [];
});
useEffect(() => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}, [tasks]);

  const [input, setInput] = useState("");

  const parsePriority = (text) => {
    if (text.startsWith("#high")) return "high";
    if (text.startsWith("#medium")) return "medium";
    if (text.startsWith("#low")) return "low";
    return null;
  };

  const normalizeText = (text, priority) => {
   
    return text.replace(/^(#high|#medium|#low)\s*(.*)/, "$2").trim();
  };

  const addtask = () => {
    let text = input.trim();
    if (!text) {
      alert("The task must not be empty");
      return;
    }

    const priority = parsePriority(text);
    if (!priority) {
      alert("Please indicate your preference with a hashtag");
      return;
    }

    text = normalizeText(text, priority);
    if (!text) {
      alert("The task description cannot be empty after the hashtag.");
      return;
    }

    const taskObj = {
      id: Date.now(),
      text,
      priority,
      done: false,
    };

    setTasks((prev) => [...prev, taskObj]);
    setInput("");
  };

  const toggleDone = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      high: tasks.filter((t) => t.priority === "high").length,
      medium: tasks.filter((t) => t.priority === "medium").length,
      low: tasks.filter((t) => t.priority === "low").length,
    };
  }, [tasks]);

  return (
    <>
      <h1 className="name">Task List</h1>

      <header className="input-section">
        <input
          type="text"
          id="taskInput"
          placeholder=" Enter a new task (#high,#medium,#low)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addtask();
          }}
        />
        <button id="addtaskBtn" onClick={addtask}>
          Add +
        </button>
      </header>

      <div className="taskbar">
        <Stats stats={stats} />

        <div className="taskcontainer">
          <TaskColumn
            title="High priority"
            dotClass="green"
            priority="high"
            tasks={tasks}
            toggleDone={toggleDone}
            deleteTask={deleteTask}
          />
          <TaskColumn
            title="Medium priority"
            dotClass="yellow"
            priority="medium"
            tasks={tasks}
            toggleDone={toggleDone}
            deleteTask={deleteTask}
          />
          <TaskColumn
            title="Low priority"
            dotClass="red"
            priority="low"
            tasks={tasks}
            toggleDone={toggleDone}
            deleteTask={deleteTask}
          />
        </div>
      </div>
    </>
  );
}
