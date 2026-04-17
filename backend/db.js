const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "db",        // use "db" for Docker, "localhost" if running locally
  database: "todo_db",
  password: "root",
  port: 5432,
});

module.exports = pool;
