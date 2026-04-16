import React, { useState } from 'react';

const TaskItem = ({ task, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(task.text);

  const handleEdit = () => {
    if (isEditing) {
      if (editedText.trim()) {
        onEdit(task.id, editedText);
      } else {
        setEditedText(task.text);
      }
    }
    setIsEditing(!isEditing);
  };

  return (
    <li className="task-item">
      <button 
        className="btn-action btn-complete" 
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? "Mark as incomplete" : "Mark as complete"}
      >
        {task.completed ? '✓' : '○'}
      </button>

      {isEditing ? (
        <input
          type="text"
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
          onBlur={handleEdit}
          onKeyPress={(e) => e.key === 'Enter' && handleEdit()}
          autoFocus
        />
      ) : (
        <span className={`task-content ${task.completed ? 'completed' : ''}`}>
          {task.text}
        </span>
      )}

      <div className="task-actions">
        <button className="btn-action btn-edit" onClick={handleEdit}>
          {isEditing ? '💾' : '✎'}
        </button>
        <button className="btn-action btn-delete" onClick={() => onDelete(task.id)}>
          🗑
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
