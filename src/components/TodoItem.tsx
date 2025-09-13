import { useState } from 'react';
import type { Todo } from './TodoList';

interface TodoItemProps {
  todo: Todo;
  onDelete: (id: number) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

const TodoItem = ({ todo, onDelete, onToggle, onEdit }: TodoItemProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleEdit = () => {
    if (isEditing) {
      if (editText.trim() !== '') {
        onEdit(todo.id, editText.trim());
      } else {
        setEditText(todo.text); // Reset if empty
      }
    } else {
      setEditText(todo.text);
    }
    setIsEditing(!isEditing);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEdit();
    } else if (e.key === 'Escape') {
      setEditText(todo.text);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-content">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          className="todo-checkbox"
        />
        
        {isEditing ? (
          <div className="edit-container">
            <input
              type="text"
              value={editText}
              onChange={(e) => setEditText(e.target.value)}
              onKeyPress={handleKeyPress}
              className="edit-input"
              autoFocus
            />
            <div className="edit-buttons">
              <button onClick={handleEdit} className="save-btn">
                Save
              </button>
              <button onClick={handleCancel} className="cancel-btn">
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <span className={`todo-text ${todo.completed ? 'completed-text' : ''}`}>
            {todo.text}
          </span>
        )}
      </div>

      {!isEditing && (
        <div className="todo-actions">
          <button onClick={handleEdit} className="edit-btn" disabled={todo.completed}>
            Edit
          </button>
          <button onClick={() => onDelete(todo.id)} className="delete-btn">
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default TodoItem;