// backend/index.js
const express = require("express");
const cors = require("cors");

// Import routes
const authRoutes = require("./routes/auth");
const todoRoutes = require("./routes/todos");

const app = express();

// Enable CORS
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:5173"],
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

// Use routes
app.use(authRoutes);
app.use(todoRoutes);

// Start server
app.listen(5000, () => console.log("Backend running on port 5000"));
