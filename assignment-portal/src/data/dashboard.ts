export type Role = 'Admin' | 'User'

export type ViewKey = 'overview' | 'users' | 'tasks' | 'activity' | 'security'

export type Metric = {
  label: string
  value: string
  delta: string
  tone: 'gold' | 'cyan' | 'lime' | 'rose'
  description: string
}

export type UserRecord = {
  name: string
  email: string
  role: Role
  status: 'Active' | 'Inactive'
  lastLogin: string
}

export type TaskRecord = {
  title: string
  owner: string
  status: 'Completed' | 'Pending' | 'In review'
  priority: 'High' | 'Medium' | 'Low'
  updatedAt: string
}

export type ActivityRecord = {
  action: string
  subject: string
  time: string
  detail: string
}

export const roleProfiles: Record<
  Role,
  {
    tagline: string
    headline: string
    summary: string
    accessLabel: string
    accessDescription: string
  }
> = {
  Admin: {
    tagline: 'Command center for leadership',
    headline: 'Admin-first dashboard with role-aware control.',
    summary:
      'Designed for Avidus Interactive assignment round 1, this dashboard shows analytics, protected admin pages, and a clear access model for users and administrators.',
    accessLabel: 'Admin access enabled',
    accessDescription:
      'Full visibility across users, tasks, and activity logs with protected management actions.',
  },
  User: {
    tagline: 'Focused workspace for contributors',
    headline: 'User experience that only reveals allowed actions.',
    summary:
      'The UI trims to user-owned tasks, personal activity, and a compact performance snapshot while keeping the same polished visual system.',
    accessLabel: 'Standard user view',
    accessDescription:
      'Own tasks, task updates, and personal activity history remain available while admin tools stay hidden.',
  },
}

export const navigation: Array<{
  key: ViewKey
  label: string
  description: string
  adminOnly?: boolean
}> = [
  {
    key: 'overview',
    label: 'Overview',
    description: 'Dashboard summary and quick insights',
  },
  {
    key: 'users',
    label: 'User Management',
    description: 'Manage roles, statuses, and access',
    adminOnly: true,
  },
  {
    key: 'tasks',
    label: 'Task Monitoring',
    description: 'Track ownership and progress',
    adminOnly: true,
  },
  {
    key: 'activity',
    label: 'Activity Logs',
    description: 'Audit log of system actions',
    adminOnly: true,
  },
  {
    key: 'security',
    label: 'Authorization',
    description: 'Protected routes and admin middleware',
  },
]

export const adminMetrics: Metric[] = [
  {
    label: 'Total users',
    value: '128',
    delta: '+14 this week',
    tone: 'cyan',
    description: 'Active accounts across the workspace.',
  },
  {
    label: 'Total tasks',
    value: '342',
    delta: '+28 this week',
    tone: 'gold',
    description: 'Tasks created by the team and admin.',
  },
  {
    label: 'Completed tasks',
    value: '274',
    delta: '80% completion',
    tone: 'lime',
    description: 'Delivered work that is already closed out.',
  },
  {
    label: 'Pending tasks',
    value: '68',
    delta: '21 need review',
    tone: 'rose',
    description: 'Items waiting on action or approval.',
  },
]

export const userMetrics: Metric[] = [
  {
    label: 'My tasks',
    value: '18',
    delta: '+3 this week',
    tone: 'cyan',
    description: 'Tasks assigned directly to the signed-in user.',
  },
  {
    label: 'Completed',
    value: '14',
    delta: '78% completion',
    tone: 'lime',
    description: 'Work finished and ready for handoff.',
  },
  {
    label: 'Pending',
    value: '4',
    delta: '2 urgent',
    tone: 'gold',
    description: 'Items still waiting in the queue.',
  },
  {
    label: 'Activity events',
    value: '31',
    delta: '+5 today',
    tone: 'rose',
    description: 'Login and task actions from the user timeline.',
  },
]

export const adminUsers: UserRecord[] = [
  {
    name: 'Aarav Sharma',
    email: 'aarav@avidus.app',
    role: 'Admin',
    status: 'Active',
    lastLogin: '2 min ago',
  },
  {
    name: 'Maya Patel',
    email: 'maya@avidus.app',
    role: 'User',
    status: 'Active',
    lastLogin: '14 min ago',
  },
  {
    name: 'Kabir Singh',
    email: 'kabir@avidus.app',
    role: 'User',
    status: 'Inactive',
    lastLogin: 'Yesterday',
  },
  {
    name: 'Sara Khan',
    email: 'sara@avidus.app',
    role: 'User',
    status: 'Active',
    lastLogin: '1 hour ago',
  },
]

export const adminTasks: TaskRecord[] = [
  {
    title: 'Launch assignment review flow',
    owner: 'Aarav Sharma',
    status: 'Completed',
    priority: 'High',
    updatedAt: '08:15',
  },
  {
    title: 'Design user status toggle',
    owner: 'Maya Patel',
    status: 'In review',
    priority: 'Medium',
    updatedAt: '09:40',
  },
  {
    title: 'Audit inactive accounts',
    owner: 'Kabir Singh',
    status: 'Pending',
    priority: 'High',
    updatedAt: '10:25',
  },
  {
    title: 'Prepare activity log export',
    owner: 'Sara Khan',
    status: 'Completed',
    priority: 'Low',
    updatedAt: '11:00',
  },
]

export const activityFeed: ActivityRecord[] = [
  {
    action: 'Login activity',
    subject: 'Maya Patel signed in successfully',
    time: '2 min ago',
    detail: 'Recorded from protected authentication middleware.',
  },
  {
    action: 'Task creation',
    subject: 'Aarav created the review checklist',
    time: '14 min ago',
    detail: 'Task linked to the current assignment round.',
  },
  {
    action: 'Task update',
    subject: 'Sara moved a task to completed',
    time: '32 min ago',
    detail: 'Progress updated inside the admin monitoring board.',
  },
  {
    action: 'Task deletion',
    subject: 'Kabir removed an outdated draft task',
    time: '1 hour ago',
    detail: 'Deletion is audited before permanent removal.',
  },
]

export const userActivityFeed: ActivityRecord[] = [
  {
    action: 'Login activity',
    subject: 'Your session started on a protected page',
    time: 'Just now',
    detail: 'The app shows only routes allowed for the user role.',
  },
  {
    action: 'Task creation',
    subject: 'You created a task for the next milestone',
    time: '18 min ago',
    detail: 'Owned tasks remain visible in the user workspace.',
  },
  {
    action: 'Task update',
    subject: 'You updated the status of a draft task',
    time: '37 min ago',
    detail: 'Tracked inside the personal activity log.',
  },
]

export const securityPoints = [
  'Admin-only menu items are hidden unless the active role is Admin.',
  'Protected pages display a locked state with a clear explanation.',
  'Authorization middleware mirrors the intended backend rules.',
  'Analytics cards reflect the chosen role so the UI feels realistic.',
]

export const adminPermissions = [
  'View all users',
  'View all tasks',
  'Delete any task',
  'Manage users',
]

export const userPermissions = [
  'Create own tasks',
  'View own tasks only',
  'Update own tasks',
  'Delete own tasks',
]