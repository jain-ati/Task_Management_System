import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getTask, deleteTask, updateTaskStatus } from '../../services/taskService';
import { formatDate, isOverdue } from '../../utils/helpers';
import EditTask from './EditTask';
import ConfirmDialog from '../Common/ConfirmDialog';

const TaskDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    fetchTask();
  }, [id]);

  const fetchTask = async () => {
    try {
      setLoading(true);
      const data = await getTask(id);
      setTask(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      const updatedTask = await updateTaskStatus(id, newStatus);
      setTask(updatedTask);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      await deleteTask(id);
      navigate('/tasks');
    } catch (err) {
      setError(err.message);
    }
  };

  const handleTaskUpdated = (updatedTask) => {
    setTask(updatedTask);
    setEditingTask(null);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">{error}</div>
        <button className="btn btn-primary" onClick={() => navigate('/tasks')}>
          Back to Tasks
        </button>
      </div>
    );
  }

  if (!task) {
    return <div className="container">Task not found</div>;
  }

  return (
    <div className="task-detail-container">
      <button className="back-btn" onClick={() => navigate('/tasks')}>
        ← Back to Tasks
      </button>
      <div className="task-detail-card">
        <div className="task-detail-header">
          <div className="task-detail-title">
            <h1>{task.title}</h1>
            <div className="task-detail-badges">
              <span className={`priority-${task.priority}`}>
                {task.priority.toUpperCase()}
              </span>
              <span className={`status-${task.status}`}>
                {task.status.toUpperCase()}
              </span>
            </div>
          </div>
        </div>

        <div className="task-detail-section">
          <h3>Description</h3>
          <p>{task.description}</p>
        </div>

        <div className="task-detail-section">
          <h3>Due Date</h3>
          <p style={{ 
            color: isOverdue(task.dueDate) && task.status !== 'completed' ? '#ef4444' : '#6b7280' 
          }}>
            📅 {formatDate(task.dueDate)}
            {isOverdue(task.dueDate) && task.status !== 'completed' && (
              <span style={{ marginLeft: '10px', color: '#ef4444', fontWeight: 'bold' }}>
                (OVERDUE)
              </span>
            )}
          </p>
        </div>

        {task.assignedTo && (
          <div className="task-detail-section">
            <h3>Assigned To</h3>
            <p>👤 {task.assignedTo.name} ({task.assignedTo.email})</p>
          </div>
        )}

        {task.createdBy && (
          <div className="task-detail-section">
            <h3>Created By</h3>
            <p>👤 {task.createdBy.name} ({task.createdBy.email})</p>
          </div>
        )}

        <div className="task-detail-section">
          <h3>Created At</h3>
          <p>{formatDate(task.createdAt)}</p>
        </div>

        <div className="task-detail-actions">
          {task.status === 'pending' ? (
            <button 
              className="btn btn-success" 
              onClick={() => handleStatusChange('completed')}
            >
              Mark as Completed
            </button>
          ) : (
            <button 
              className="btn btn-secondary" 
              onClick={() => handleStatusChange('pending')}
            >
              Reopen Task
            </button>
          )}
          <button 
            className="btn btn-primary" 
            onClick={() => setEditingTask(task)}
          >
            Edit Task
          </button>
          <button 
            className="btn btn-danger" 
            onClick={() => setShowDeleteDialog(true)}
          >
            Delete Task
          </button>
        </div>
      </div>

      {editingTask && (
        <EditTask
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onTaskUpdated={handleTaskUpdated}
        />
      )}

      {showDeleteDialog && (
        <ConfirmDialog
          message="Are you sure you want to delete this task? This action cannot be undone."
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteDialog(false)}
        />
      )}
    </div>
  );
};

export default TaskDetails;