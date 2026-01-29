//Requirements
const express = require("express");
const cors = require("cors");
const pool = require("./db"); //DB Connection
const app = express();

//middleware
app.use(cors());
app.use(express.json()); //req.body

//--- ROUTES ---
//-- Get All Tasks -- 
app.get("/tasks", async (req, res) => {
    const tasks = await pool.query("SELECT * FROM tasks"); //Query
    res.json(tasks.rows);
});

//-- Create Task -- 
app.post("/tasks", async (req, res) => {
    const { title } = req.body;
    const newTask = await pool.query("INSERT INTO tasks (title) VALUES($1) RETURNING *", [title]); //Query
    res.json(newTask.rows[0]);
});

//-- Delete Task -- 
app.delete("/tasks/:id", async (req, res) => {
  const { id } = req.params;
  await pool.query("DELETE FROM tasks WHERE id = $1", [id]);
  res.json("Task deleted");
});

//Backend Port
app.listen(5000, () => {
  console.log("Server running on port 5000");//Console Message
});