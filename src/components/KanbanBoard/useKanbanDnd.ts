'use client'

import { useMemo, useState } from 'react'
import {
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import { arrayMove } from '@dnd-kit/sortable'
import type { Column, Task } from './types'
import { locateTask } from './utils'

/** Encapsulates drag-and-drop state and column mutation logic for the board. */
export function useKanbanDnd(initialColumns: Column[]) {
  const [columns, setColumns] = useState<Column[]>(initialColumns)
  const [activeTask, setActiveTask] = useState<Task | null>(null)
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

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

  const selectedTask = selectedTaskId ? tasksById.get(selectedTaskId) ?? null : null

  const selectTask = (taskId: string) => {
    setSelectedTaskId(taskId)
  }

  const closeTaskDrawer = () => {
    setSelectedTaskId(null)
  }

  /** Applies a partial update to a task, wherever it currently lives. */
  const updateTask = (taskId: string, updates: Partial<Task>) => {
    setColumns((prevColumns) => {
      const located = locateTask(prevColumns, taskId)
      if (!located) return prevColumns
      const { colIndex, taskIndex } = located
      const updatedTasks = [...prevColumns[colIndex].tasks]
      updatedTasks[taskIndex] = { ...updatedTasks[taskIndex], ...updates }
      return prevColumns.map((col, i) =>
        i === colIndex ? { ...col, tasks: updatedTasks } : col
      )
    })
  }

  return {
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
  }
}
