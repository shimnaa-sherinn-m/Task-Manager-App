import React, { useState, useEffect, useCallback } from 'react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import FilterBar from '../components/FilterBar';
import ProgressBar from '../components/ProgressBar';
import ConfirmModal from '../components/ConfirmModal';

const Dashboard = ({ darkMode, setDarkMode }) => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [taskToDelete, setTaskToDelete] = useState(null);
  const { user, logout } = useAuth();

  const fetchTasks = useCallback(async () => {
    try {
      setLoading(true);
      const params = {};
      if (filter !== 'all') params.status = filter;
      if (search) params.search = search;
      const { data } = await API.get('/tasks', { params });
      setTasks(data);
      setError('');
    } catch (err) {
      setError('Failed to load tasks. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [filter, search]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleAddOrUpdate = async (taskData) => {
    try {
      if (editingTask) {
        await API.put(`/tasks/${editingTask._id}`, taskData);
        setEditingTask(null);
      } else {
        await API.post('/tasks', taskData);
      }
      fetchTasks();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save task.');
    }
  };

  const handleToggle = async (id) => {
    try {
      await API.patch(`/tasks/${id}/toggle`);
      fetchTasks();
    } catch (err) {
      setError('Could not update task.');
    }
  };

  const handleDelete = (id) => {
    const task = tasks.find((t) => t._id === id);
    if (task) {
      setTaskToDelete(task);
    }
  };

  const handleConfirmDelete = async () => {
    if (!taskToDelete) return;
    try {
      await API.delete(`/tasks/${taskToDelete._id}`);
      setTaskToDelete(null);
      fetchTasks();
    } catch (err) {
      setError('Could not delete task.');
    }
  };

  const handleCancelDelete = () => {
    setTaskToDelete(null);
  };

  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="app-container">
      {/* SaaS Styled Header Navigation */}
      <nav className="navbar">
        <a href="/dashboard" className="navbar-brand" onClick={(e) => e.preventDefault()}>
          <div className="navbar-logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '100%', height: '100%' }}>
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <span className="navbar-logo-text">TaskFlow</span>
        </a>

        <div className="navbar-actions">
          <div className="navbar-user">
            <span className="avatar-dot"></span>
            <span>{user?.name}</span>
          </div>

          <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
                  <circle cx="12" cy="12" r="5" />
                  <line x1="12" y1="1" x2="12" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="23" />
                  <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                  <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                  <line x1="1" y1="12" x2="3" y2="12" />
                  <line x1="21" y1="12" x2="23" y2="12" />
                  <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                  <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                </svg>
                <span>Light</span>
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
                <span>Dark</span>
              </>
            )}
          </button>

          <button className="logout-btn" onClick={logout}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </nav>

      {/* Main SaaS Dashboard Workspace */}
      <main className="dashboard">
        {/* Left Column: Form & Statistics */}
        <section className="dashboard-sidebar">
          {error && <div className="error-msg">{error}</div>}
          
          <div className="card">
            <h2 className="card-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, color: 'var(--purple-primary)' }}>
                <path d="M12 5v14M5 12h14" />
              </svg>
              {editingTask ? 'Edit Task' : 'Create New Task'}
            </h2>
            <TaskForm
              onSubmit={handleAddOrUpdate}
              editingTask={editingTask}
              onCancel={() => setEditingTask(null)}
            />
          </div>

          <div className="card">
            <h2 className="card-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 18, height: 18, color: 'var(--purple-primary)' }}>
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              Stats & Progress
            </h2>
            <ProgressBar total={tasks.length} completed={completedCount} />
          </div>
        </section>

        {/* Right Column: Search, Filters & Tasks List */}
        <section className="dashboard-main">
          <FilterBar filter={filter} setFilter={setFilter} search={search} setSearch={setSearch} />

          {loading ? (
            <div className="card empty-state">
              <div className="empty-state-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: 48, height: 48, animation: 'spin 2s linear infinite' }}>
                  <line x1="12" y1="2" x2="12" y2="6" />
                  <line x1="12" y1="18" x2="12" y2="22" />
                  <line x1="4.93" y1="4.93" x2="7.76" y2="7.76" />
                  <line x1="16.24" y1="16.24" x2="19.07" y2="19.07" />
                  <line x1="2" y1="12" x2="6" y2="12" />
                  <line x1="18" y1="12" x2="22" y2="12" />
                  <line x1="6.83" y1="18.36" x2="9.66" y2="15.53" />
                  <line x1="14.34" y1="9.66" x2="17.17" y2="6.83" />
                </svg>
              </div>
              <h3>Loading workspace...</h3>
              <p>Fetching tasks from database.</p>
            </div>
          ) : (
            <TaskList
              tasks={tasks}
              onToggle={handleToggle}
              onEdit={setEditingTask}
              onDelete={handleDelete}
            />
          )}
        </section>
      </main>
      
      {/* Styles for loader spinning animation */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>

      <ConfirmModal
        isOpen={!!taskToDelete}
        title="Delete Task"
        message={taskToDelete ? `Are you sure you want to delete "${taskToDelete.title}"? This action cannot be undone.` : ''}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        confirmText="Delete"
        cancelText="Cancel"
      />
    </div>
  );
};

export default Dashboard;
