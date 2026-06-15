import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useBoardStore } from '../store/useBoardStore'
import TaskCard from './TaskCard'
import { triggerPastelConfetti } from '../utils/confetti'

export default function BoardColumn({ status, title, onEdit }) {
  const [isDragOver, setIsDragOver] = useState(false)
  const tasks = useBoardStore((state) => state.tasks)
  const searchQuery = useBoardStore((state) => state.searchQuery)
  const filterPriority = useBoardStore((state) => state.filterPriority)
  const moveTask = useBoardStore((state) => state.moveTask)

  // Filter tasks belonging to this column, applying search and priority filters
  const filteredTasks = tasks.filter((task) => {
    if (task.status !== status) return false

    // Filter by priority
    if (filterPriority !== 'all' && task.priority !== filterPriority) {
      return false
    }

    // Filter by search query (case-insensitive search in title or description)
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase()
      const titleMatch = task.title.toLowerCase().includes(query)
      const descMatch = task.description
        ? task.description.toLowerCase().includes(query)
        : false
      if (!titleMatch && !descMatch) return false
    }

    return true
  })

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = () => {
    setIsDragOver(false)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragOver(false)
    const taskId = e.dataTransfer.getData('text/plain')
    if (taskId) {
      const task = tasks.find((t) => t.id === taskId)
      // If dropping into Done column from any other column, trigger confetti celebration!
      if (status === 'done' && task && task.status !== 'done') {
        triggerPastelConfetti(e.clientX, e.clientY)
      }
      moveTask(taskId, status)
    }
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`board-column ${isDragOver ? 'drag-over' : ''}`}
    >
      <div className="column-header">
        <div className="column-title-group">
          <span className={`column-indicator ${status}`} />
          <h3 className="column-title">{title}</h3>
        </div>
        <span className="column-count">{filteredTasks.length}</span>
      </div>

      <div className="column-tasks-list">
        <AnimatePresence mode="popLayout">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskCard key={task.id} task={task} onEdit={onEdit} />
            ))
          ) : (
            <div className="column-empty-state">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <span>No tasks found</span>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
