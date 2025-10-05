import React from 'react';
import { useNavigate } from 'react-router-dom';
import { formatDate, isOverdue, truncateText } from '../../utils/helpers';

const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {
  const navigate = useNavigate();

  const handleCardClick = (e) => {
    if (e.target.tagName !== 'BUTTON') {
      navigate(`/tasks/${task._id}`);
    }
  };

  return (
    <div className={`task-card priority-${task.priority}`} onClick={handleCardClick}>
      <div className="task-card-header">
        <h3>{task.title}</h3>
        <span className={`priority-${task.priority}`}>{task.priority.toUpperCase()}</span>
      </div>
      <p>{truncateText(task.description, 100)}</p>
      <div className="task-meta">
        <span style={{ color: isOverdue(task.dueDate) && task.status !== 'completed' ? '#ef4444' : '#6b7280' }}>
          📅 {formatDate(task.dueDate)}
        </span>
        <span className={`status-${task.status}`}>{task.status.toUpperCase()}</span>
      </div>
      <div className="task-actions">
        {task.status === 'pending' ? (
          <button className="btn btn-success" onClick={(e) => { e.stopPropagation(); onStatusChange(task._id, 'completed'); }}>
            Complete
          </button>
        ) : (
          <button className="btn btn-secondary" onClick={(e) => { e.stopPropagation(); onStatusChange(task._id, 'pending'); }}>
            Reopen
          </button>
        )}
        <button className="btn btn-primary" onClick={(e) => { e.stopPropagation(); onEdit(task); }}>
          Edit
        </button>
        <button className="btn btn-danger" onClick={(e) => { e.stopPropagation(); onDelete(task); }}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskItem;