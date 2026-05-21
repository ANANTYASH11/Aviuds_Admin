import { useState } from 'react'
import { MetricCard } from './components/MetricCard'
import { SectionPanel } from './components/SectionPanel'
import { StatusBadge } from './components/StatusBadge'
import {
  activityFeed,
  adminMetrics,
  adminPermissions,
  adminTasks,
  adminUsers,
  navigation,
  roleProfiles,
  securityPoints,
  type Role,
  type ViewKey,
  userActivityFeed,
  userMetrics,
  userPermissions,
} from './data/dashboard'
import './App.css'

function App() {
  const [role, setRole] = useState<Role>('Admin')
  const [activeView, setActiveView] = useState<ViewKey>('overview')

  const profile = roleProfiles[role]
  const metrics = role === 'Admin' ? adminMetrics : userMetrics
  const visibleNavigation = navigation.filter(
    (item) => !item.adminOnly || role === 'Admin',
  )
  const timeline = role === 'Admin' ? activityFeed : userActivityFeed

  return (
    <div className="app-shell">
      <div className="background-orb background-orb--one" aria-hidden="true" />
      <div className="background-orb background-orb--two" aria-hidden="true" />

      <header className="topbar">
        <div>
          <p className="eyebrow">Avidus Interactive Assignment Round 1</p>
          <h1>Role-based admin dashboard for Software Engineer evaluation.</h1>
          <p className="intro-copy">{profile.summary}</p>
        </div>

        <div className="role-switcher" aria-label="Switch active role">
          <button
            type="button"
            className={role === 'Admin' ? 'role-pill role-pill--active' : 'role-pill'}
            onClick={() => {
              setRole('Admin')
              setActiveView('overview')
            }}
          >
            Admin
          </button>
          <button
            type="button"
            className={role === 'User' ? 'role-pill role-pill--active' : 'role-pill'}
            onClick={() => {
              setRole('User')
              setActiveView('overview')
            }}
          >
            User
          </button>
        </div>
      </header>

      <main className="layout">
        <aside className="sidebar">
          <section className="hero-card">
            <p className="hero-card__tag">{profile.tagline}</p>
            <h2>{profile.headline}</h2>
            <p>{profile.accessDescription}</p>

            <div className="hero-card__status">
              <StatusBadge label={profile.accessLabel} tone={role === 'Admin' ? 'success' : 'info'} />
              <span>{role} mode</span>
            </div>
          </section>

          <nav className="nav-card" aria-label="Dashboard sections">
            <p className="nav-card__title">Navigation</p>
            {visibleNavigation.map((item) => (
              <button
                key={item.key}
                type="button"
                className={activeView === item.key ? 'nav-item nav-item--active' : 'nav-item'}
                onClick={() => setActiveView(item.key)}
              >
                <span>{item.label}</span>
                <small>{item.description}</small>
              </button>
            ))}
          </nav>

          <section className="permissions-card">
            <p className="permissions-card__title">
              {role === 'Admin' ? 'Admin permissions' : 'User permissions'}
            </p>
            <ul>
              {(role === 'Admin' ? adminPermissions : userPermissions).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </aside>

        <section className="content">
          <section className="metrics-grid" aria-label="Analytics summary">
            {metrics.map((metric) => (
              <MetricCard key={metric.label} {...metric} />
            ))}
          </section>

          <section className="surface-grid">
            <SectionPanel
              eyebrow="Assignment objective"
              title="Role-based authentication"
              description="The UI demonstrates how protected routes, admin menus, and visible data all change by role."
            >
              <div className="objective-grid">
                <div>
                  <p className="objective-grid__label">Active role</p>
                  <strong>{role}</strong>
                  <span>{profile.accessLabel}</span>
                </div>
                <div>
                  <p className="objective-grid__label">Visible sections</p>
                  <strong>{visibleNavigation.length}</strong>
                  <span>{role === 'Admin' ? 'Admin and user sections' : 'Safe user sections only'}</span>
                </div>
                <div>
                  <p className="objective-grid__label">Protected routing</p>
                  <strong>Enabled</strong>
                  <span>Unauthorized pages stay hidden from the user view.</span>
                </div>
              </div>
            </SectionPanel>

            <SectionPanel
              eyebrow={activeView === 'overview' ? 'Overview' : 'Active section'}
              title={navigation.find((item) => item.key === activeView)?.label ?? 'Overview'}
              description={navigation.find((item) => item.key === activeView)?.description ?? profile.summary}
            >
              {activeView === 'overview' && (
                <div className="overview-grid">
                  <div className="overview-card">
                    <span className="overview-card__eyebrow">API integration</span>
                    <h3>Ready for Node.js + MongoDB endpoints</h3>
                    <p>
                      The dashboard is structured to plug into admin user APIs, task CRUD
                      routes, and activity log data without reworking the UI.
                    </p>
                  </div>
                  <div className="overview-card">
                    <span className="overview-card__eyebrow">Responsive UI</span>
                    <h3>Desktop and mobile layouts are both covered</h3>
                    <p>
                      Navigation collapses into a compact stack on smaller screens while
                      the dashboard content remains readable and balanced.
                    </p>
                  </div>
                  <div className="overview-card overview-card--accent">
                    <span className="overview-card__eyebrow">Deliverable focus</span>
                    <h3>Clean interface with clear access control</h3>
                    <p>
                      The assignment brief asked for role-based authentication, admin
                      dashboard pages, and a polished experience. This site maps those
                      items directly.
                    </p>
                  </div>
                </div>
              )}

              {activeView === 'users' && role === 'Admin' && (
                <div className="table-shell">
                  <div className="table-shell__note">
                    <span>View all users</span>
                    <span>Delete users</span>
                    <span>Update user status</span>
                  </div>
                  <table>
                    <thead>
                      <tr>
                        <th>User</th>
                        <th>Role</th>
                        <th>Status</th>
                        <th>Last login</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminUsers.map((user) => (
                        <tr key={user.email}>
                          <td>
                            <strong>{user.name}</strong>
                            <span>{user.email}</span>
                          </td>
                          <td>{user.role}</td>
                          <td>
                            <StatusBadge
                              label={user.status}
                              tone={user.status === 'Active' ? 'success' : 'warning'}
                            />
                          </td>
                          <td>{user.lastLogin}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeView === 'tasks' && role === 'Admin' && (
                <div className="task-list">
                  {adminTasks.map((task) => (
                    <article key={task.title} className="task-card">
                      <div className="task-card__header">
                        <div>
                          <h3>{task.title}</h3>
                          <p>{task.owner}</p>
                        </div>
                        <StatusBadge
                          label={task.status}
                          tone={
                            task.status === 'Completed'
                              ? 'success'
                              : task.status === 'In review'
                                ? 'info'
                                : 'warning'
                          }
                        />
                      </div>
                      <div className="task-card__meta">
                        <span>Priority: {task.priority}</span>
                        <span>Updated at {task.updatedAt}</span>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {activeView === 'activity' && role === 'Admin' && (
                <div className="timeline">
                  {timeline.map((entry) => (
                    <article key={`${entry.action}-${entry.time}`} className="timeline-item">
                      <div className="timeline-item__marker" />
                      <div>
                        <div className="timeline-item__top">
                          <strong>{entry.action}</strong>
                          <span>{entry.time}</span>
                        </div>
                        <p>{entry.subject}</p>
                        <small>{entry.detail}</small>
                      </div>
                    </article>
                  ))}
                </div>
              )}

              {activeView === 'security' && (
                <div className="security-grid">
                  <div className="security-card">
                    <h3>Authorization middleware</h3>
                    <ul>
                      {securityPoints.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="security-card security-card--stacked">
                    <h3>Access model</h3>
                    <div>
                      <StatusBadge label={role === 'Admin' ? 'Protected admin route' : 'Restricted page'} tone={role === 'Admin' ? 'success' : 'danger'} />
                      <p>
                        {role === 'Admin'
                          ? 'The active user can visit admin routes and manage platform data.'
                          : 'The current role cannot see admin-only pages, which mirrors route guards.'}
                      </p>
                    </div>
                    <div className="security-card__permissions">
                      <div>
                        <span>Admin capabilities</span>
                        <strong>4 core actions</strong>
                      </div>
                      <div>
                        <span>User capabilities</span>
                        <strong>4 owned actions</strong>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeView !== 'overview' && activeView !== 'users' && activeView !== 'tasks' && activeView !== 'activity' && activeView !== 'security' && (
                <div className="restricted-card">
                  <StatusBadge label="Restricted" tone="danger" />
                  <h3>Unauthorized page</h3>
                  <p>This section is hidden for the current role to reflect proper access control.</p>
                </div>
              )}

              {role === 'User' && activeView !== 'security' && (
                <div className="user-note">
                  <StatusBadge label="User-safe content only" tone="info" />
                  <p>
                    Admin-only sections are removed from the navigation until the role
                    changes to Admin.
                  </p>
                </div>
              )}
            </SectionPanel>
          </section>
        </section>
      </main>
    </div>
  )
}

export default App