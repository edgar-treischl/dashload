import type { Column } from './types'

export const PRIORITY_CONFIG: Record<string, { color: string; label: string }> = {
  low: { color: '#10b981', label: 'Low' },
  medium: { color: '#d97706', label: 'Medium' },
  high: { color: '#dc2626', label: 'High' },
  urgent: { color: '#7c3aed', label: 'Urgent' },
}

export const DEFAULT_COLUMNS: Column[] = [
  {
    id: 'todo',
    title: 'To Do',
    icon: '📝',
    color: '#64748B',
    tasks: [
      {
        id: 'task-001',
        title: 'Design dashboard layout',
        description: 'Create mockups and wireframes for the main dashboard',
        priority: 'high',
        assignee: { name: 'Sarah Chen', avatar: '👩‍💼' },
        tags: ['design', 'ui'],
        dueDate: '2024-01-15',
        attachments: 2,
        comments: 3,
      },
      {
        id: 'task-002',
        title: 'Write API documentation',
        description: 'Document all REST endpoints and GraphQL queries',
        priority: 'medium',
        tags: ['docs', 'api'],
        dueDate: '2024-01-20',
        comments: 1,
      },
      {
        id: 'task-003',
        title: 'Setup CI/CD pipeline',
        priority: 'high',
        tags: ['devops', 'infrastructure'],
      },
    ],
  },
  {
    id: 'in-progress',
    title: 'In Progress',
    icon: '⚙️',
    color: '#06b6d4',
    tasks: [
      {
        id: 'task-004',
        title: 'Implement authentication flow',
        description: 'JWT + refresh token strategy with secure storage',
        priority: 'urgent',
        assignee: { name: 'Alex Rivera', avatar: '👨‍💻' },
        tags: ['backend', 'auth', 'security'],
        dueDate: '2024-01-10',
        attachments: 1,
        comments: 5,
      },
      {
        id: 'task-005',
        title: 'Set up database migrations',
        description: 'Create Payload collection schema and migrations',
        priority: 'high',
        assignee: { name: 'Jordan Kim', avatar: '🎨' },
        tags: ['database', 'backend'],
        attachments: 3,
      },
    ],
  },
  {
    id: 'review',
    title: 'In Review',
    icon: '👀',
    color: '#8b5cf6',
    tasks: [
      {
        id: 'task-006',
        title: 'Media upload component',
        description: 'Drag-and-drop file upload with image preview',
        priority: 'medium',
        assignee: { name: 'Sarah Chen', avatar: '👩‍💼' },
        tags: ['frontend', 'components', 'ux'],
        dueDate: '2024-01-12',
        comments: 2,
      },
      {
        id: 'task-007',
        title: 'User profile page design',
        priority: 'low',
        tags: ['frontend', 'design'],
      },
    ],
  },
  {
    id: 'done',
    title: 'Done',
    icon: '✅',
    color: '#10b981',
    tasks: [
      {
        id: 'task-008',
        title: 'Set up PostgreSQL database',
        priority: 'high',
        tags: ['database', 'devops'],
      },
      {
        id: 'task-009',
        title: 'Configure environment variables',
        priority: 'low',
        tags: ['devops', 'configuration'],
      },
      {
        id: 'task-010',
        title: 'Create user collection schema',
        priority: 'high',
        tags: ['backend', 'database'],
      },
    ],
  },
]
