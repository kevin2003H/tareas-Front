import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const loadTasks = () => {
    fetch("http://127.0.0.1:8000/api/tasks")
      .then(res => res.json())
      .then(data => setTasks(data.data));
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://127.0.0.1:8000/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        title,
        description,
        completed: false
      })
    })
    .then(res => res.json())
    .then(() => {
      setTitle("");
      setDescription("");
      loadTasks();
    });
  };

  // ✅ Marcar como completada
  const toggleComplete = (task) => {
    fetch(`http://127.0.0.1:8000/api/tasks/${task.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...task,
        completed: !task.completed
      })
    })
    .then(res => res.json())
    .then(() => loadTasks());
  };

  // 🗑 Eliminar tarea
  const deleteTask = (id) => {
    fetch(`http://127.0.0.1:8000/api/tasks/${id}`, {
      method: "DELETE"
    })
    .then(() => loadTasks());
  };

  return (
  <div className="app">
    <h1>📝 Mis Tareas</h1>

    <form onSubmit={handleSubmit} className="task-form">
      <input
        type="text"
        placeholder="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Descripción"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      />

      <button type="submit">Agregar</button>
    </form>

    <ul className="task-list">
      {tasks.map(task => (
        <li key={task.id} className={`task-card ${task.completed ? "done" : ""}`}>
          <div>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
          </div>

          <div className="buttons">
            <button onClick={() => toggleComplete(task)}>
              {task.completed ? "↩️" : "✅"}
            </button>

            <button onClick={() => deleteTask(task.id)} className="delete">
              🗑
            </button>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

}

export default App;
