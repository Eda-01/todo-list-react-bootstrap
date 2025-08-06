import React from "react";
import { ListGroup } from "react-bootstrap";
import TodoItem from "./TodoItem";

function TodoList({ todos, handleDelete, handleToggleComplete, handleEditTodo }) {
  return (
    <ListGroup className="mt-4">
      {todos.map((item, index) => (
        <TodoItem
          key={index}
          index={index}
          item={item}
          handleDelete={handleDelete}
          handleToggleComplete={handleToggleComplete}
          handleEditTodo={handleEditTodo}
        />
      ))}
    </ListGroup>
  );
}

export default TodoList;
