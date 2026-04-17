const pool = require("../db");

async function createTodo(userId, task) {
  return pool.query(
    "INSERT INTO todos (user_id, task) VALUES ($1, $2) RETURNING *",
    [userId, task]
  );
}

async function getTodos() {
  return pool.query("SELECT * FROM todos");
}

module.exports = { createTodo, getTodos };
