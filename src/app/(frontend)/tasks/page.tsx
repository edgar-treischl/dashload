'use client'

import { useEffect, useState } from 'react'
import './tasks.css'

interface Task {
  id: string
  title: string
  description?: string
  status: 'backlog' | 'todo' | 'in-progress' | 'done'
  priority: 'low' | 'medium' | 'high'
  createdAt: string
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<'all' | 'backlog' | 'todo' | 'in-progress' | 'done'>('all')

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/tasks?limit=100&sort=-createdAt')
        
        if (!response.ok) {
          throw new Error(`API error: ${response.statusText}`)
        }

        const data = await response.json()
        setTasks(data.docs || [])
        setError(null)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load tasks')
        setTasks([])
      } finally {
        setLoading(false)
      }
    }

    fetchTasks()
  }, [])

  const filteredTasks = filter === 'all' 
    ? tasks 
    : tasks.filter(task => task.status === filter)

  const statusColors: Record<string, string> = {
    backlog: '#888',
    todo: '#ff9800',
    'in-progress': '#2196f3',
    done: '#4caf50',
  }

  const priorityColors: Record<string, string> = {
    low: '#4caf50',
    medium: '#ff9800',
    high: '#f44336',
  }

  return (
    <div className="tasks-container">
      <div className="tasks-header">
        <h1>📋 Backlog Tasks</h1>
        <a href="/admin/collections/tasks" className="add-btn">+ Add Task in Admin</a>
      </div>

      {error && <div className="error">⚠️ {error}</div>}

      {loading ? (
        <div className="loading">Loading tasks...</div>
      ) : tasks.length === 0 ? (
        <div className="empty">
          <p>No tasks yet.</p>
          <a href="/admin/collections/tasks">Create your first task →</a>
        </div>
      ) : (
        <>
          <div className="filter-buttons">
            {(['all', 'backlog', 'todo', 'in-progress', 'done'] as const).map(status => (
              <button
                key={status}
                className={`filter-btn ${filter === status ? 'active' : ''}`}
                onClick={() => setFilter(status)}
              >
                {status === 'in-progress' ? 'In Progress' : status.charAt(0).toUpperCase() + status.slice(1)}
                {` (${tasks.filter(t => status === 'all' ? true : t.status === status).length})`}
              </button>
            ))}
          </div>

          <div className="tasks-list">
            {filteredTasks.map(task => (
              <div key={task.id} className="task-card">
                <div className="task-header">
                  <h3>{task.title}</h3>
                  <div className="task-badges">
                    <span 
                      className="badge status" 
                      style={{ backgroundColor: statusColors[task.status] }}
                    >
                      {task.status === 'in-progress' ? 'In Progress' : task.status}
                    </span>
                    <span 
                      className="badge priority"
                      style={{ backgroundColor: priorityColors[task.priority] }}
                    >
                      {task.priority}
                    </span>
                  </div>
                </div>
                {task.description && (
                  <p className="task-description">{task.description}</p>
                )}
                <div className="task-footer">
                  <small>{new Date(task.createdAt).toLocaleDateString()}</small>
                  <a href={`/admin/collections/tasks/${task.id}`} className="edit-link">Edit</a>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      <div className="footer-link">
        <a href="/">← Back to Home</a>
      </div>
    </div>
  )
}
