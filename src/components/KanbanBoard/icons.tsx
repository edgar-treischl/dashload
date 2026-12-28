export function CalendarIcon() {
  return (
    <svg className='kanban-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
      <rect x='3' y='5' width='18' height='16' rx='2' strokeWidth={1.5} />
      <path d='M3 9h18M8 3v4M16 3v4' strokeWidth={1.5} strokeLinecap='round' />
    </svg>
  )
}

export function CommentIcon() {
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

export function AttachmentIcon() {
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

export function EditIcon() {
  return (
    <svg className='kanban-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
      <path
        d='M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z'
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </svg>
  )
}

export function PlusIcon() {
  return (
    <svg className='kanban-icon' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
      <path d='M12 5v14M5 12h14' strokeWidth={1.75} strokeLinecap='round' />
    </svg>
  )
}
