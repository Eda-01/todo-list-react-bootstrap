import React, { useState } from "react";
import styled from "styled-components";
import { Container } from "react-bootstrap";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

const Title = styled.h1`
  text-align: center;
  margin-top: 20px;
  color: #007bff;
`;

function App() {
  const [todoInput, setTodoInput] = useState("");
  const [todos, setTodos] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (todoInput.trim() === "") return;

    const newTodo = { text: todoInput, completed: false };
    setTodos([...todos, newTodo]);
    setTodoInput("");
  };

  const handleDelete = (deleteIndex) => {
    setTodos(todos.filter((_, index) => index !== deleteIndex));
  };

  const handleToggleComplete = (index) => {
    const updated = [...todos];
    updated[index].completed = !updated[index].completed;
    setTodos(updated);
  };

  const handleEditTodo = (index, newText) => {
    const updated = [...todos];
    updated[index].text = newText;
    setTodos(updated);
  };

  return (
    <Container>
      <Title>Yapılacaklar Listesi</Title>
      <TodoForm
        todoInput={todoInput}
        setTodoInput={setTodoInput}
        handleSubmit={handleSubmit}
      />
      <TodoList
        todos={todos}
        handleDelete={handleDelete}
        handleToggleComplete={handleToggleComplete}
        handleEditTodo={handleEditTodo}
      />
    </Container>
  );
}

export default App;
