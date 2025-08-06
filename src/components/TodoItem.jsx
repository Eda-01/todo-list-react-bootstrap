import React, { useState } from "react";
import { ListGroup, Button, Form } from "react-bootstrap";

function TodoItem({ item, index, handleDelete, handleToggleComplete, handleEditTodo }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editInput, setEditInput] = useState(item.text);

  const handleSave = () => {
    handleEditTodo(index, editInput);
    setIsEditing(false);
  };

  return (
    <ListGroup.Item className="d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center">
        <Form.Check
          type="checkbox"
          checked={item.completed}
          onChange={() => handleToggleComplete(index)}
          className="me-2"
        />
        {isEditing ? (
          <Form.Control
            type="text"
            size="sm"
            value={editInput}
            onChange={(e) => setEditInput(e.target.value)}
          />
        ) : (
          <span style={{ textDecoration: item.completed ? "line-through" : "none" }}>
            {item.text}
          </span>
        )}
      </div>
      <div className="d-flex gap-2">
        {isEditing ? (
          <Button variant="success" size="sm" onClick={handleSave}>
            Kaydet
          </Button>
        ) : (
          <Button variant="warning" size="sm" onClick={() => setIsEditing(true)}>
            Düzenle
          </Button>
        )}
        <Button variant="danger" size="sm" onClick={() => handleDelete(index)}>
          Sil
        </Button>
      </div>
    </ListGroup.Item>
  );
}

export default TodoItem;
