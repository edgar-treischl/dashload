import Image from 'next/image'
import Link from 'next/link'
import { fileURLToPath } from 'url'

import './styles.css'

export default async function HomePage() {
  const fileURL = `vscode://file/${fileURLToPath(import.meta.url)}`

  return (
    <div className="home">
      <div className="content">
        <picture>
          <source srcSet="https://raw.githubusercontent.com/payloadcms/payload/3.x/packages/ui/src/assets/payload-favicon.svg" />
          <Image
            alt="Payload Logo"
            height={65}
            src="https://raw.githubusercontent.com/payloadcms/payload/3.x/packages/ui/src/assets/payload-favicon.svg"
            width={65}
          />
        </picture>
        <h1>Backlog Manager</h1>
        <div className="links">
          <Link href="/kanban" className="btn btn-primary">
            📊 Kanban Board
          </Link>
          <Link href="/tasks" className="btn btn-primary">
            📋 View Tasks
          </Link>
          <a
            href="/admin"
            className="btn btn-secondary"
          >
            ⚙️ Admin Panel
          </a>
          <a
            className="btn btn-tertiary"
            href="https://payloadcms.com/docs"
            rel="noopener noreferrer"
            target="_blank"
          >
            📖 Documentation
          </a>
        </div>
      </div>
      <div className="footer">
        <p>Manage tasks in the admin panel or view them here</p>
      </div>
    </div>
  )
}
