import React from "react";
import { useSelector } from "react-redux";

const Todo = () => {
  const todos = useSelector((state) => state.todo.todos);

  return (
    <div>
      <h2>Todo List</h2>

      {todos.length === 0 ? (
        <p>No todos available</p>
      ) : (
        <ul>
          {todos.map((todo, index) => (
            <li key={index}>{todo.text || todo}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Todo;