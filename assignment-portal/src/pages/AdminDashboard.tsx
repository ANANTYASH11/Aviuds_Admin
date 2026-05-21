import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { LogOut, Users, FileText, Activity } from 'lucide-react';
import './Dashboard.css';

interface Stats {
  totalUsers: number;
  totalTasks: number;
  completedTasks: number;
  pendingTasks: number;
}

interface User {
  _id: string;
  name: string;
  email: string;
  role: string;
  status: string;
}

interface Task {
  _id: string;
  title: string;
  status: string;
  createdBy: { name: string; email: string };
}

interface Log {
  _id: string;
  action: string;
  details: string;
  createdAt: string;
  user: { name: string; email: string };
}

export const AdminDashboard: React.FC = () => {
  const { user: authUser, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('analytics');
  const [stats, setStats] = useState<Stats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [logs, setLogs] = useState<Log[]>([]);

  useEffect(() => {
    fetchStats();
  }, []);

  useEffect(() => {
    if (activeTab === 'users') fetchUsers();
    if (activeTab === 'tasks') fetchTasks();
    if (activeTab === 'logs') fetchLogs();
  }, [activeTab]);

  const fetchStats = async () => {
    const res = await api.get('/admin/analytics');
    setStats(res.data);
  };
  const fetchUsers = async () => {
    const res = await api.get('/admin/users');
    setUsers(res.data);
  };
  const fetchTasks = async () => {
    const res = await api.get('/admin/tasks');
    setTasks(res.data);
  };
  const fetchLogs = async () => {
    const res = await api.get('/admin/logs');
    setLogs(res.data);
  };

  const handleStatusToggle = async (userId: string, currentStatus: string) => {
    const newStatus = currentStatus === 'Active' ? 'Inactive' : 'Active';
    await api.patch(`/admin/users/${userId}/status`, { status: newStatus });
    fetchUsers();
  };

  const handleDeleteUser = async (userId: string) => {
    if (!window.confirm('Delete user? This will also remove their tasks.')) return;
    await api.delete(`/admin/users/${userId}`);
    fetchUsers();
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>Admin Portal</h2>
        </div>
        <nav className="sidebar-nav">
          <a href="#" className={activeTab === 'analytics' ? 'active' : ''} onClick={() => setActiveTab('analytics')}><Activity size={18}/> Analytics</a>
          <a href="#" className={activeTab === 'users' ? 'active' : ''} onClick={() => setActiveTab('users')}><Users size={18}/> Manage Users</a>
          <a href="#" className={activeTab === 'tasks' ? 'active' : ''} onClick={() => setActiveTab('tasks')}><FileText size={18}/> All Tasks</a>
          <a href="#" className={activeTab === 'logs' ? 'active' : ''} onClick={() => setActiveTab('logs')}><Activity size={18}/> Activity Logs</a>
        </nav>
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar admin-avatar">{authUser?.name.charAt(0)}</div>
            <div>
              <p className="user-name">{authUser?.name}</p>
              <p className="user-role">{authUser?.role}</p>
            </div>
          </div>
          <button onClick={logout} className="logout-btn">
            <LogOut size={18} />
          </button>
        </div>
      </aside>

      <main className="dashboard-content">
        {activeTab === 'analytics' && stats && (
          <div>
            <h1 className="text-xl">Platform Overview</h1>
            <div className="stats-grid">
              <div className="stat-card">
                <h3>Total Users</h3>
                <p className="stat-value text-cyan">{stats.totalUsers}</p>
              </div>
              <div className="stat-card">
                <h3>Total Tasks</h3>
                <p className="stat-value">{stats.totalTasks}</p>
              </div>
              <div className="stat-card">
                <h3>Completed</h3>
                <p className="stat-value text-lime">{stats.completedTasks}</p>
              </div>
              <div className="stat-card">
                <h3>Pending/In Progress</h3>
                <p className="stat-value text-gold">{stats.pendingTasks}</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div>
            <h1 className="text-xl">User Management</h1>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map(u => (
                    <tr key={u._id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.role}</td>
                      <td>
                        <span className={`status-badge status-${u.status.toLowerCase()}`}>{u.status}</span>
                      </td>
                      <td>
                        <button onClick={() => handleStatusToggle(u._id, u.status)} className="action-btn">Toggle Status</button>
                        <button onClick={() => handleDeleteUser(u._id)} className="action-btn text-rose">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'tasks' && (
          <div>
            <h1 className="text-xl">Global Tasks</h1>
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Task Title</th>
                    <th>Creator</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {tasks.map(t => (
                    <tr key={t._id}>
                      <td>{t.title}</td>
                      <td>{t.createdBy?.name || 'Unknown'} ({t.createdBy?.email})</td>
                      <td><span className={`status-badge status-${t.status.replace(/\s+/g, '-').toLowerCase()}`}>{t.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div>
            <h1 className="text-xl">Activity Logs</h1>
            <div className="logs-feed">
              {logs.map(log => (
                <div key={log._id} className="log-item">
                  <div className="log-header">
                    <strong>{log.user?.name || 'System'}</strong> 
                    <span className="log-action">{log.action}</span>
                    <span className="log-time">{new Date(log.createdAt).toLocaleString()}</span>
                  </div>
                  <p className="log-details">{log.details}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
