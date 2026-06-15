import { useState } from 'react'
import { motion } from 'framer-motion'
import { useBoardStore } from '../store/useBoardStore'

const getAvatarForTask = (task) => {
  const title = task.title.toLowerCase();
  if (title.includes('deploy to staging')) {
    return { bg: '#FFF5EB', text: 'MQ', color: '#8A5246' };
  }
  if (title.includes('integrate zustand')) {
    return { bg: '#E0F5EB', text: 'MQ', color: '#2A5A44' };
  }
  if (title.includes('design dashboard')) {
    return { bg: '#EAE5F8', text: 'MQ', color: '#613B7A' };
  }
  if (title.includes('draft user analytics')) {
    return { bg: '#FFF0F2', text: 'MQ', color: '#9a5246' };
  }
  const avatars = [
    { bg: '#FFF0F2', text: 'AM', color: '#9a5246' }, // Muted dusty rose / warm gold
    { bg: '#EAE5F8', text: 'EL', color: '#613B7A' }, // Soft lavender
    { bg: '#E0F5EB', text: 'CH', color: '#2A5A44' }, // Soft mint
    { bg: '#FFF5EB', text: 'SO', color: '#8A5246' }  // Soft peach
  ];
  const index = Math.abs(task.id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0)) % avatars.length;
  return avatars[index];
};

export default function TaskCard({ task, onEdit }) {
  const deleteTask = useBoardStore((state) => state.deleteTask)
  const [isDragging, setIsDragging] = useState(false)

  const handleDragStart = (e) => {
    setIsDragging(true)
    e.dataTransfer.setData('text/plain', task.id)
    e.dataTransfer.effectAllowed = 'move'
    document.querySelector('.board-columns')?.classList.add('dragging-active')
    
    setTimeout(() => {
      const el = document.getElementById(`card-${task.id}`)
      if (el) el.classList.add('dragging')
    }, 0)
  }

  const handleDragEnd = () => {
    setIsDragging(false)
    document.querySelector('.board-columns')?.classList.remove('dragging-active')
    const el = document.getElementById(`card-${task.id}`)
    if (el) el.classList.remove('dragging')
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const date = new Date(dateStr)
    if (isNaN(date.getTime())) return dateStr
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const avatarInfo = getAvatarForTask(task);

  return (
    <motion.div
      id={`card-${task.id}`}
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      draggable="true"
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      className={`task-card ${isDragging ? 'dragging' : ''}`}
    >
      <div className="task-card-header">
        <h4 className="task-title">{task.title}</h4>
        {/* Hidden but kept for CSS priority strip targeting */}
        <span className={`task-priority-badge ${task.priority}`}>
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="task-description">{task.description}</p>
      )}

      <div className="task-card-footer">
        <div className="task-date">
          {/* Calendar SVG Icon in metallic rose gold */}
          <svg
            className="metallic-rose-gold-icon"
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          <span>{formatDate(task.date)}</span>
        </div>

        <div className="task-footer-right">
          <div className="task-actions">
            {/* Edit Button */}
            <button
              onClick={() => onEdit(task)}
              className="btn-icon"
              title="Edit Task"
              aria-label="Edit task"
            >
              <svg
                className="metallic-rose-gold-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
                <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4z"></path>
              </svg>
            </button>

            {/* Delete Button */}
            <button
              onClick={() => deleteTask(task.id)}
              className="btn-icon delete"
              title="Delete Task"
              aria-label="Delete task"
            >
              <svg
                className="metallic-rose-gold-icon"
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="3 6 5 6 21 6"></polyline>
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                <line x1="10" y1="11" x2="10" y2="17"></line>
                <line x1="14" y1="11" x2="14" y2="17"></line>
              </svg>
            </button>
          </div>

          <div 
            className="task-user-avatar" 
            style={{ 
              backgroundColor: avatarInfo.bg, 
              color: avatarInfo.color 
            }}
          >
            {avatarInfo.text}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

