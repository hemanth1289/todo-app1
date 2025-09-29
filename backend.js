const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let tasks = [];

// Get all tasks
app.get("/tasks", (req, res) => {
  console.log("GET /tasks");
  res.json(tasks);
});

// Add a new task
app.post("/tasks", (req, res) => {
  const { task } = req.body;
  if (!task) {
    return res.status(400).json({ error: "Task is required" });
  }
  tasks.push(task);
  console.log("Task added:", task);
  res.json({ message: "Task added", tasks });
});

// Delete a task
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  if (id >= 0 && id < tasks.length) {
    const removed = tasks.splice(id, 1);
    console.log("Task deleted:", removed[0]);
    res.json({ message: "Task deleted", tasks });
  } else {
    res.status(400).json({ error: "Invalid task ID" });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on http://localhost:${PORT}`));
