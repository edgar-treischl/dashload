'use client'

import { useSortable } from '@dnd-kit/sortable'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import type { Column } from './types'
import { TaskCard } from './TaskCard'
import { PlusIcon } from './icons'

export function KanbanColumn({
  column,
  onSelectTask,
}: {
  column: Column
  onSelectTask: (taskId: string) => void
}) {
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
        <div className='kanban-column-header-right'>
          <div className='kanban-column-count'>{tasks.length}</div>
          <button className='kanban-add-btn' aria-label={`Add task to ${column.title}`}>
            <PlusIcon />
          </button>
        </div>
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
                <TaskCard key={task.id} task={task} onSelect={onSelectTask} />
              ))}
            </div>
          </SortableContext>
        )}
      </div>
    </div>
  )
}
