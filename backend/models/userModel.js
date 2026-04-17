const pool = require("../db");

async function createUser(username, hashedPassword) {
  return pool.query(
    "INSERT INTO users (username, password) VALUES ($1, $2) RETURNING id",
    [username, hashedPassword]
  );
}

async function findUserByUsername(username) {
  return pool.query("SELECT * FROM users WHERE username=$1", [username]);
}

module.exports = { createUser, findUserByUsername };
