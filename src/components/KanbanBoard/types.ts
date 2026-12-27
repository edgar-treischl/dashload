export interface Task {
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

export interface Column {
  id: string
  title: string
  color: string
  icon: string
  tasks: Task[]
}
