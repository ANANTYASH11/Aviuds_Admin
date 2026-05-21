import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { LogOut, Plus, Trash2, Edit2 } from 'lucide-react';
import './Dashboard.css';

interface Task {
  _id: string;
  title: string;
  description: string;
  status: string;
  createdAt: string;
}

export const UserDashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editTaskId, setEditTaskId] = useState<string | null>(null);
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('Pending');

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await api.get('/tasks');
      setTasks(res.data);
    } catch (error) {
      console.error('Error fetching tasks', error);
    } finally {
      setLoading(false);
    }
  };

  const openCreateModal = () => {
    setTitle('');
    setDescription('');
    setStatus('Pending');
    setEditTaskId(null);
    setIsModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setTitle(task.title);
    setDescription(task.description);
    setStatus(task.status);
    setEditTaskId(task._id);
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editTaskId) {
        await api.put(`/tasks/${editTaskId}`, { title, description, status });
      } else {
        await api.post('/tasks', { title, description });
      }
      setIsModalOpen(false);
      fetchTasks();
    } catch (error) {
      console.error('Error saving task', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error('Error deleting task', error);
    }
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>Avidus Portal</h2>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className="active">My Tasks</a>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">{user?.name.charAt(0)}</div>
            <div>
              <p className="user-name">{user?.name}</p>
              <p className="user-role">{user?.role}</p>
            </div>
          </div>
          <button onClick={logout} className="logout-btn">
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      <main className="dashboard-content">
        <header className="dashboard-header">
          <div>
            <h1 className="text-xl">My Tasks</h1>
            <p className="text-muted">Manage your daily tasks effectively.</p>
          </div>
          <button onClick={openCreateModal} className="primary-cta add-task-btn">
            <Plus size={18} /> New Task
          </button>
        </header>

        {loading ? (
          <div className="loading-state">Loading tasks...</div>
        ) : (
          <div className="task-grid">
            {tasks.length === 0 ? (
              <div className="empty-state">No tasks found. Create one to get started!</div>
            ) : (
              tasks.map((task) => (
                <div key={task._id} className="task-card">
                  <div className="task-header">
                    <span className={`status-badge status-${task.status.replace(/\s+/g, '-').toLowerCase()}`}>
                      {task.status}
                    </span>
                    <div className="task-actions">
                      <button onClick={() => openEditModal(task)}><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(task._id)} className="delete-btn"><Trash2 size={16} /></button>
                    </div>
                  </div>
                  <h3>{task.title}</h3>
                  <p>{task.description}</p>
                  <div className="task-footer">
                    <small>Created: {new Date(task.createdAt).toLocaleDateString()}</small>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </main>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content auth-card">
            <h2>{editTaskId ? 'Edit Task' : 'New Task'}</h2>
            <form onSubmit={handleSubmit} className="auth-form">
              <div className="form-group">
                <label>Title</label>
                <input required value={title} onChange={(e) => setTitle(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Description</label>
                <input value={description} onChange={(e) => setDescription(e.target.value)} />
              </div>
              {editTaskId && (
                <div className="form-group">
                  <label>Status</label>
                  <select value={status} onChange={(e) => setStatus(e.target.value)} className="status-select">
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              )}
              <div className="modal-actions">
                <button type="button" onClick={() => setIsModalOpen(false)} className="cancel-btn">Cancel</button>
                <button type="submit" className="primary-cta">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
