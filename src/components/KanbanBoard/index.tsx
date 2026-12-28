'use client'

import { DndContext, DragOverlay, closestCorners } from '@dnd-kit/core'
import './kanban.css'
import { DEFAULT_COLUMNS } from './data'
import { TaskCard } from './TaskCard'
import { TaskDrawer } from './TaskDrawer'
import { KanbanColumn } from './KanbanColumn'
import { useKanbanDnd } from './useKanbanDnd'

export function KanbanBoard() {
  const {
    columns,
    activeTask,
    sensors,
    handleDragStart,
    handleDragOver,
    handleDragEnd,
    handleDragCancel,
    selectedTask,
    selectTask,
    closeTaskDrawer,
    updateTask,
  } = useKanbanDnd(DEFAULT_COLUMNS)

  const totalTasks = columns.reduce((sum, col) => sum + col.tasks.length, 0)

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
              <KanbanColumn key={column.id} column={column} onSelectTask={selectTask} />
            ))}
          </div>
          <DragOverlay>
            {activeTask ? <TaskCard task={activeTask} isOverlay /> : null}
          </DragOverlay>
        </DndContext>
      </div>

      <TaskDrawer task={selectedTask} onClose={closeTaskDrawer} onSave={updateTask} />
    </div>
  )
}
