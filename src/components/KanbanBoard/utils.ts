import type { Column } from './types'

export const formatDueDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export const getInitials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join('')
    .toUpperCase()

/** Locates a task's column index and position by id, without cloning state. */
export function locateTask(columns: Column[], taskId: string) {
  for (let colIndex = 0; colIndex < columns.length; colIndex++) {
    const taskIndex = columns[colIndex].tasks.findIndex((t) => t.id === taskId)
    if (taskIndex !== -1) return { colIndex, taskIndex }
  }
  return null
}
