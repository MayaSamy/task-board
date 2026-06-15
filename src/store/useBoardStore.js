import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useBoardStore = create(
  persist(
    (set) => ({
      tasks: [
        {
          id: 'task-1',
          title: 'Design Dashboard Mockups',
          description: 'Create high-fidelity mockups for the user dashboard featuring dark mode and glassmorphism elements.',
          status: 'todo',
          priority: 'medium',
          date: '2026-06-18',
          createdAt: new Date(Date.now() - 3600000 * 24).toISOString() // 1 day ago
        },
        {
          id: 'task-2',
          title: 'Integrate Zustand Store',
          description: 'Set up global state management using Zustand and connect drag-and-drop actions to columns.',
          status: 'in_progress',
          priority: 'medium',
          date: '2026-06-20',
          createdAt: new Date(Date.now() - 3600000 * 12).toISOString() // 12 hours ago
        },
        {
          id: 'task-3',
          title: 'Deploy to Staging Environment',
          description: 'Configure CI/CD pipelines and push the initial release of the Kanban board to staging.',
          status: 'done',
          priority: 'high',
          date: '2026-06-14',
          createdAt: new Date(Date.now() - 3600000 * 48).toISOString() // 2 days ago
        },
        {
          id: 'task-4',
          title: 'Draft User Analytics Feature',
          description: 'Outline the data requirements and schema design for tracking task interactions and board statistics.',
          status: 'todo',
          priority: 'low',
          date: '2026-06-25',
          createdAt: new Date(Date.now()).toISOString()
        }
      ],
      searchQuery: '',
      filterPriority: 'all',

      addTask: (task) => set((state) => ({
        tasks: [
          ...state.tasks,
          {
            ...task,
            id: `task-${Date.now()}`,
            createdAt: new Date().toISOString()
          }
        ]
      })),

      updateTask: (id, updatedFields) => set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, ...updatedFields } : task
        )
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id)
      })),

      moveTask: (id, newStatus) => set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, status: newStatus } : task
        )
      })),

      setSearchQuery: (query) => set({ searchQuery: query }),
      setFilterPriority: (priority) => set({ filterPriority: priority })
    }),
    {
      name: 'kanban-board-store', // name of the item in localStorage
    }
  )
)
