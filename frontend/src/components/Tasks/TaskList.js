import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import TaskForm from './TaskForm';
import TaskItem from './TaskItem';
import EditTask from './EditTask';
import Pagination from '../Common/Pagination';
import ConfirmDialog from '../Common/ConfirmDialog';
import { getTasks, deleteTask, updateTaskStatus } from '../../services/taskService';

const TaskList = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTask, setDeletingTask] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    search: ''
  });

  useEffect(() => {
    if (!user) {
      navigate('/login');
    } else {
      fetchTasks();
    }
  }, [user, navigate, currentPage, filters]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await getTasks(currentPage, filters);
      setTasks(data.tasks);
      setTotalPages(data.totalPages);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskCreated = (newTask) => {
    setTasks([newTask, ...tasks]);
    setShowForm(false);
  };

  const handleTaskUpdated = (updatedTask) => {
    setTasks(tasks.map(t => t._id === updatedTask._id ? updatedTask : t));
    setEditingTask(null);
  };

  const handleDeleteTask = async () => {
    try {
      await deleteTask(deletingTask._id);
      setTasks(tasks.filter(t => t._id !== deletingTask._id));
      setDeletingTask(null);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      const updatedTask = await updateTaskStatus(taskId, newStatus);
      setTasks(tasks.map(t => t._id === taskId ? updatedTask : t));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
    setCurrentPage(1);
  };

  if (loading && tasks.length === 0) {
    return <div className="container"><div className="spinner"></div></div>;
  }

  return (
    <div className="container">
      <div className="task-header">
        <h1>My Tasks</h1>
        <button className="btn btn-primary" onClick={() => setShowForm(true)}>
          + Create Task
        </button>
      </div>

      <div className="task-filters">
        <select
          name="status"
          className="form-control"
          value={filters.status}
          onChange={handleFilterChange}
          style={{ width: '150px' }}
        >
          <option value="">All Status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>

        <select
          name="priority"
          className="form-control"
          value={filters.priority}
          onChange={handleFilterChange}
          style={{ width: '150px' }}
        >
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <input
          type="text"
          name="search"
          className="form-control"
          placeholder="Search tasks..."
          value={filters.search}
          onChange={handleFilterChange}
          style={{ width: '250px' }}
        />
      </div>

      {error && <div className="error" style={{ marginBottom: '20px' }}>{error}</div>}

      {tasks.length === 0 ? (
        <div className="empty-state">
          <h3>No tasks found</h3>
          <p>Create your first task to get started!</p>
        </div>
      ) : (
        <>
          <div className="task-grid">
            {tasks.map(task => (
              <TaskItem
                key={task._id}
                task={task}
                onEdit={setEditingTask}
                onDelete={setDeletingTask}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}

      {showForm && (
        <TaskForm
          onClose={() => setShowForm(false)}
          onTaskCreated={handleTaskCreated}
        />
      )}

      {editingTask && (
        <EditTask
          task={editingTask}
          onClose={() => setEditingTask(null)}
          onTaskUpdated={handleTaskUpdated}
        />
      )}

      {deletingTask && (
        <ConfirmDialog
          message="Are you sure you want to delete this task?"
          onConfirm={handleDeleteTask}
          onCancel={() => setDeletingTask(null)}
        />
      )}
    </div>
  );
};

export default TaskList;