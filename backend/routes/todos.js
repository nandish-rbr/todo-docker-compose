const express = require("express");
const jwt = require("jsonwebtoken");
const { createTodo, getTodos } = require("../models/todoModel");

const router = express.Router();
const SECRET = "mysecret";

// Middleware
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ error: "No token" });
  try {
    const decoded = jwt.verify(auth.split(" ")[1], SECRET);
    req.userId = decoded.userId;
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

// Add todo
router.post("/todos", authMiddleware, async (req, res) => {
  const { task } = req.body;
  const result = await createTodo(req.userId, task);
  res.json(result.rows[0]);
});

// Get todos
router.get("/todos", async (req, res) => {
  const result = await getTodos();
  res.json(result.rows);
});

module.exports = router;
