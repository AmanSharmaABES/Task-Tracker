import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [editingId, setEditingId] = useState(null);

  const fetchTasks = async () => {
    const res = await axios.get(API);
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Task title is required");
      return;
    }

    if (editingId) {
      await axios.put(`${API}/${editingId}`, { title });
      setEditingId(null);
    } else {
      await axios.post(API, { title });
    }

    setTitle("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchTasks();
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto" }}>
      <h1>Task Tracker</h1>

      <form onSubmit={addTask}>
        <input
          type="text"
          placeholder="Enter Task"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <button type="submit">
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            {task.title}

            <button
              onClick={() => {
                setEditingId(task._id);
                setTitle(task.title);
              }}
            >
              Edit
            </button>

            <button onClick={() => deleteTask(task._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;