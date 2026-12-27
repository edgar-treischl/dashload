'use client'

import React, { useMemo, useState } from 'react'
import {
  DndContext,
  DragOverlay,
  DragStartEvent,
  DragEndEvent,
  DragOverEvent,
  closestCorners,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import './kanban.css'

interface Task {
  id: string
  title: string
  description?: string
  priority: 'low' | 'medium' | 'high' | 'urgent'
  assignee?: {
    name: string
    avatar: string
  }
  tags?: string[]
  dueDate?: string
  attachments?: number
  comments?: number
}

interface Column {
  id: string
  title: string
  color: string
  icon: string
  tasks: Task[]
}

const PRIORITY_CONFIG: Record<string, { color: string; label: string }> = {
  low: { color: '#10b981', label: 'Low' },
  medium: { color: '#d97706', label: 'Medium' },
  high: { color: '#dc2626', label: 'High' },
  urgent: { color: '#7c3aed', label: 'Urgent' },
}

const DEFAULT_COLUMNS: Column[] = [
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

const formatDueDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

const getInitials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()

function CalendarIcon() {
  return (
    <svg className='kanban-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
      <rect x='3' y='5' width='18' height='16' rx='2' strokeWidth={1.5} />
      <path d='M3 9h18M8 3v4M16 3v4' strokeWidth={1.5} strokeLinecap='round' />
    </svg>
  )
}

function CommentIcon() {
  return (
    <svg className='kanban-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
      <path
        d='M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-3.8-.9L4 20l1-4.3A8.4 8.4 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3 8.5 8.5 0 0 1 21 11.5Z'
        strokeWidth={1.5}
        strokeLinejoin='round'
      />
    </svg>
  )
}

function AttachmentIcon() {
  return (
    <svg className='kanban-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
      <path
        d='M19 11.5 11.4 19a3.5 3.5 0 0 1-5-5l8-8a2.3 2.3 0 0 1 3.3 3.2l-7.6 7.6a1.1 1.1 0 0 1-1.6-1.6l6.9-6.9'
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

function PlusIcon() {
  return (
    <svg className='kanban-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
      <path d='M12 5v14M5 12h14' strokeWidth={1.75} strokeLinecap='round' />
    </svg>
  )
}

function TaskCard({ task, isOverlay = false }: { task: Task; isOverlay?: boolean }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id, disabled: isOverlay })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    // Hide the source card entirely while dragging; the DragOverlay renders
    // the floating copy so the card doesn't flash/jump as it moves between
    // columns (SortableContext remounts don't disrupt the overlay).
    visibility: isDragging ? ('hidden' as const) : ('visible' as const),
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`kanban-task${isOverlay ? ' kanban-task-overlay' : ''}`}
    >
      <div className='kanban-task-header'>
        <span className='kanban-priority'>
          <span
            className='kanban-priority-dot'
            style={{ backgroundColor: PRIORITY_CONFIG[task.priority].color }}
          />
          {PRIORITY_CONFIG[task.priority].label}
        </span>
        <span className='kanban-task-id'>{task.id.split('-')[1]}</span>
      </div>

      <h3 className='kanban-task-title'>{task.title}</h3>

      {task.description && (
        <p className='kanban-task-description'>{task.description}</p>
      )}

      {task.tags && task.tags.length > 0 && (
        <div className='kanban-tags'>
          {task.tags.slice(0, 3).map((tag) => (
            <span key={tag} className='kanban-tag'>
              {tag}
            </span>
          ))}
          {task.tags.length > 3 && (
            <span className='kanban-tag kanban-tag-more'>
              +{task.tags.length - 3}
            </span>
          )}
        </div>
      )}

      <div className='kanban-task-meta'>
        <div className='kanban-task-meta-left'>
          {task.dueDate && (
            <div className='kanban-task-date'>
              <CalendarIcon />
              {formatDueDate(task.dueDate)}
            </div>
          )}
        </div>
        <div className='kanban-task-meta-right'>
          {task.comments && (
            <div className='kanban-task-comment'>
              <CommentIcon />
              {task.comments}
            </div>
          )}
          {task.attachments && (
            <div className='kanban-task-attachment'>
              <AttachmentIcon />
              {task.attachments}
            </div>
          )}
        </div>
      </div>

      {task.assignee && (
        <div className='kanban-assignee'>
          <span className='kanban-assignee-avatar'>
            {getInitials(task.assignee.name)}
          </span>
          <span className='kanban-assignee-name'>{task.assignee.name}</span>
        </div>
      )}
    </div>
  )
}

function ColumnComponent({ column }: { column: Column }) {
  const { setNodeRef } = useSortable({
    id: column.id,
    data: { type: 'Column' },
    disabled: true,
  })

  const tasks = column.tasks
  const isEmpty = tasks.length === 0

  return (
    <div ref={setNodeRef} className='kanban-column'>
      <div className='kanban-column-header'>
        <div className='kanban-column-title'>
          <span className='kanban-column-dot' style={{ backgroundColor: column.color }} />
          <span>{column.title}</span>
        </div>
        <div className='kanban-column-count'>{tasks.length}</div>
      </div>

      <div className='kanban-tasks'>
        {isEmpty ? (
          <div className='kanban-empty'>
            <svg
              className='kanban-empty-icon'
              fill='none'
              stroke='currentColor'
              viewBox='0 0 24 24'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth={1.5}
                d='M12 6v6m0 0v6m0-6h6m0 0h6m-6-6h-6m0 0H6'
              />
            </svg>
            <p>Drop tasks here</p>
          </div>
        ) : (
          <SortableContext
            items={column.tasks.map((t) => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className='kanban-task-list'>
              {column.tasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </SortableContext>
        )}
      </div>

      <button className='kanban-add-btn'>
        <PlusIcon />
        Add task
      </button>
    </div>
  )
}

/** Locates a task's column index and position by id, without cloning state. */
function locateTask(columns: Column[], taskId: string) {
  for (let colIndex = 0; colIndex < columns.length; colIndex++) {
    const taskIndex = columns[colIndex].tasks.findIndex((t) => t.id === taskId)
    if (taskIndex !== -1) return { colIndex, taskIndex }
  }
  return null
}

export function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>(DEFAULT_COLUMNS)
  const [activeTask, setActiveTask] = useState<Task | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const totalTasks = columns.reduce((sum, col) => sum + col.tasks.length, 0)

  const tasksById = useMemo(() => {
    const map = new Map<string, Task>()
    for (const col of columns) {
      for (const task of col.tasks) map.set(task.id, task)
    }
    return map
  }, [columns])

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasksById.get(event.active.id as string)
    setActiveTask(task ?? null)
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event

    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    if (activeId === overId) return

    setColumns((prevColumns) => {
      const active = locateTask(prevColumns, activeId)
      if (!active) return prevColumns

      // over may be a task id or an (empty) column id
      const overTask = locateTask(prevColumns, overId)
      const overColIndex = overTask
        ? overTask.colIndex
        : prevColumns.findIndex((c) => c.id === overId)

      if (overColIndex === -1) return prevColumns

      const overTaskIndex = overTask ? overTask.taskIndex : -1

      if (active.colIndex === overColIndex) {
        // Same column: reorder in place, only clone the affected column.
        if (overTaskIndex === -1 || active.taskIndex === overTaskIndex) {
          return prevColumns
        }
        const reordered = arrayMove(
          prevColumns[active.colIndex].tasks,
          active.taskIndex,
          overTaskIndex
        )
        return prevColumns.map((col, i) =>
          i === active.colIndex ? { ...col, tasks: reordered } : col
        )
      }

      // Different column: move task, cloning only the two affected columns.
      const sourceTasks = [...prevColumns[active.colIndex].tasks]
      const [task] = sourceTasks.splice(active.taskIndex, 1)
      const destTasks = [...prevColumns[overColIndex].tasks]
      if (overTaskIndex === -1) {
        destTasks.push(task)
      } else {
        destTasks.splice(overTaskIndex, 0, task)
      }

      return prevColumns.map((col, i) => {
        if (i === active.colIndex) return { ...col, tasks: sourceTasks }
        if (i === overColIndex) return { ...col, tasks: destTasks }
        return col
      })
    })
  }

  const handleDragEnd = (_event: DragEndEvent) => {
    // The reorder/move already happened during dragOver; just clear the overlay.
    setActiveTask(null)
  }

  const handleDragCancel = () => {
    setActiveTask(null)
  }

  return (
    <div className='kanban-container'>
      <div className='kanban-header'>
        <div className='kanban-header-content'>
          <div>
            <h1>Project board</h1>
            <p>{totalTasks} tasks &middot; drag a card to change its status</p>
          </div>
          <div className='kanban-header-stats'>
            {columns.map((col) => (
              <div key={col.id} className='kanban-stat'>
                <span className='kanban-stat-dot' style={{ backgroundColor: col.color }} />
                <div className='kanban-stat-count'>{col.tasks.length}</div>
                <div className='kanban-stat-label'>{col.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className='kanban-board'>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
          onDragCancel={handleDragCancel}
        >
          <div className='kanban-columns'>
            {columns.map((column) => (
              <ColumnComponent key={column.id} column={column} />
            ))}
          </div>
          <DragOverlay>
            {activeTask ? <TaskCard task={activeTask} isOverlay /> : null}
          </DragOverlay>
        </DndContext>
      </div>
    </div>
  )
}
