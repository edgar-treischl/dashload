import Link from 'next/link'
import { KanbanBoard } from '@/components/KanbanBoard'

export default function KanbanPage() {
  return (
    <>
      <KanbanBoard />

      <footer>
        <div>
          <Link href="/">← Back to Home</Link>
        </div>
      </footer>
    </>
  )
}