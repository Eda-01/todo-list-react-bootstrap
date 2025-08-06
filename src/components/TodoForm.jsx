import React from "react";
import { Form, Button, Stack } from "react-bootstrap";
import styled from "styled-components";

const StyledButton = styled(Button)`
  background-color: #007bff;
  border: none;

  &:hover {
    background-color: #0056b3;
  }
`;

function TodoForm({ todoInput, setTodoInput, handleSubmit }) {
  return (
    <Form onSubmit={handleSubmit}>
      <Stack direction="horizontal" gap={3} className="align-items-end">
        <Form.Group controlId="formTodo" style={{ flexGrow: 1, marginBottom: 0 }}>
          <Form.Label>Hedef</Form.Label>
          <Form.Control
            type="text"
            placeholder="Yeni hedef giriniz..."
            value={todoInput}
            onChange={(e) => setTodoInput(e.target.value)}
          />
        </Form.Group>
        <StyledButton type="submit">Ekle</StyledButton>
      </Stack>
    </Form>
  );
}

export default TodoForm;
