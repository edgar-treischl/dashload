'use client'

import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import type { Task } from './types'
import { PRIORITY_CONFIG } from './data'
import { formatDueDate, getInitials } from './utils'
import { AttachmentIcon, CalendarIcon, CommentIcon, EditIcon } from './icons'

export function TaskCard({
  task,
  isOverlay = false,
  onSelect,
}: {
  task: Task
  isOverlay?: boolean
  onSelect?: (taskId: string) => void
}) {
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
        <div className='kanban-task-header-right'>
          <span className='kanban-task-id'>{task.id.split('-')[1]}</span>
          {!isOverlay && onSelect && (
            <button
              type='button'
              className='kanban-edit-btn'
              aria-label={`Edit ${task.title}`}
              // Stop the pointer event from reaching the drag listeners on
              // the card, otherwise clicking the icon starts a drag instead.
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation()
                onSelect(task.id)
              }}
            >
              <EditIcon />
            </button>
          )}
        </div>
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
