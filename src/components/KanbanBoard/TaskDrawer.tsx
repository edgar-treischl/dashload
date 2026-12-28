'use client'

import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import type { Task } from './types'
import { PRIORITY_CONFIG } from './data'

interface TaskDrawerProps {
  task: Task | null
  onClose: () => void
  onSave: (taskId: string, updates: Partial<Task>) => void
}

/** Slide-in panel for editing a task's details. Lightweight, kanban-local
 * replacement for Payload's admin `Drawer`, which requires the admin panel's
 * provider tree (modal/translation/config context) and isn't meant to be
 * mounted on public frontend pages. */
export function TaskDrawer({ task, onClose, onSave }: TaskDrawerProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState<Task['priority']>('medium')
  const [assigneeName, setAssigneeName] = useState('')
  const [tags, setTags] = useState('')
  const [dueDate, setDueDate] = useState('')

  // Reset the form whenever a different task is opened.
  useEffect(() => {
    if (!task) return
    setTitle(task.title)
    setDescription(task.description ?? '')
    setPriority(task.priority)
    setAssigneeName(task.assignee?.name ?? '')
    setTags(task.tags?.join(', ') ?? '')
    setDueDate(task.dueDate ?? '')
  }, [task])

  useEffect(() => {
    if (!task) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [task, onClose])

  if (!task) return null

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmedAssignee = assigneeName.trim()

    onSave(task.id, {
      title: title.trim() || task.title,
      description: description.trim() || undefined,
      priority,
      assignee: trimmedAssignee
        ? { name: trimmedAssignee, avatar: task.assignee?.avatar ?? '🧑' }
        : undefined,
      tags: tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
      dueDate: dueDate || undefined,
    })
    onClose()
  }

  return (
    <div className='kanban-drawer-overlay' onClick={onClose}>
      <aside
        className='kanban-drawer'
        role='dialog'
        aria-modal='true'
        aria-labelledby='kanban-drawer-title'
        onClick={(event) => event.stopPropagation()}
      >
        <div className='kanban-drawer-header'>
          <h2 id='kanban-drawer-title'>Edit task</h2>
          <button
            type='button'
            className='kanban-drawer-close'
            aria-label='Close drawer'
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <form className='kanban-drawer-body' onSubmit={handleSubmit}>
          <label className='kanban-drawer-field'>
            <span>Title</span>
            <input value={title} onChange={(e) => setTitle(e.target.value)} required />
          </label>

          <label className='kanban-drawer-field'>
            <span>Description</span>
            <textarea
              rows={5}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </label>

          <label className='kanban-drawer-field'>
            <span>Priority</span>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as Task['priority'])}
            >
              {Object.entries(PRIORITY_CONFIG).map(([value, { label }]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>

          <label className='kanban-drawer-field'>
            <span>Assignee</span>
            <input
              value={assigneeName}
              onChange={(e) => setAssigneeName(e.target.value)}
              placeholder='Name'
            />
          </label>

          <label className='kanban-drawer-field'>
            <span>Due date</span>
            <input type='date' value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </label>

          <label className='kanban-drawer-field'>
            <span>Tags</span>
            <input
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder='comma, separated'
            />
          </label>

          <div className='kanban-drawer-actions'>
            <button type='button' className='kanban-drawer-btn-secondary' onClick={onClose}>
              Cancel
            </button>
            <button type='submit' className='kanban-drawer-btn-primary'>
              Save changes
            </button>
          </div>
        </form>
      </aside>
    </div>
  )
}
