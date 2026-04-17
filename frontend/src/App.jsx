import React, { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";
import TodoList from "./components/TodoList";

function App() {
  const [token, setToken] = useState("");

  return (
    <div>
      <h1>To-Do App with Auth</h1>
      <Register />
      <Login setToken={setToken} />
      {token && <TodoList token={token} />}
    </div>
  );
}

export default App;
