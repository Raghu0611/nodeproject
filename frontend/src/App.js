import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const API = "http://localhost:5000";

  useEffect(() => {
    axios.get(`${API}/tasks`)
      .then((res) => setTasks(res.data))
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  const addTask = async () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    const { data } = await axios.post(`${API}/tasks`, { title: trimmed });
    setTasks((prev) => [data, ...prev]);
    setTitle("");
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  if (loading) return <p style={{ padding: 20 }}>Loading...</p>;

  return (
    <div style={{ padding: 24, maxWidth: 640, margin: "0 auto", fontFamily: "system-ui, Arial" }}>
      <h1 style={{ marginBottom: 16 }}>Task Manager</h1>
      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task"
          style={{ flex: 1, padding: 10, borderRadius: 8, border: "1px solid #ccc" }}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask} style={{ padding: "10px 16px", borderRadius: 8, border: "1px solid #ccc", cursor: "pointer" }}>
          Add
        </button>
      </div>

      {tasks.length === 0 ? (
        <p>No tasks yet. Add one!</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
          {tasks.map((task) => (
            <li key={task.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: 12, border: "1px solid #eee", borderRadius: 8 }}>
              <span>{task.title}</span>
              <button
                onClick={() => deleteTask(task.id)}
                style={{ padding: "6px 10px", borderRadius: 8, border: "1px solid #f1c0c0", cursor: "pointer" }}
                title="Delete task"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
