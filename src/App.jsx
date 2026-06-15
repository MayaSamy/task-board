import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { useBoardStore } from './store/useBoardStore'
import BoardColumn from './components/BoardColumn'
import TaskModal from './components/TaskModal'
import { triggerPastelConfetti } from './utils/confetti'

export default function App() {
  const [activeTab, setActiveTab] = useState('board') // Default to Kanban Board view
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [taskToEdit, setTaskToEdit] = useState(null)

  // Interactive Wiki Doc Selection
  const [selectedDoc, setSelectedDoc] = useState('guidelines')

  const tasks = useBoardStore((state) => state.tasks)
  const addTask = useBoardStore((state) => state.addTask)
  const searchQuery = useBoardStore((state) => state.searchQuery)
  const setSearchQuery = useBoardStore((state) => state.setSearchQuery)
  const filterPriority = useBoardStore((state) => state.filterPriority)
  const setFilterPriority = useBoardStore((state) => state.setFilterPriority)

  // Interactive Backlog state
  const [backlogTasks, setBacklogTasks] = useState([
    {
      id: 'backlog-1',
      title: 'Implement Dark Mode Variables',
      description: 'Design and add CSS custom variable overrides for a cohesive dark aesthetic.',
      priority: 'medium',
      date: '2026-06-28'
    },
    {
      id: 'backlog-2',
      title: 'Add Drag & Drop Tests',
      description: 'Write unit and integration tests using React Testing Library for column transitions.',
      priority: 'low',
      date: '2026-07-05'
    },
    {
      id: 'backlog-3',
      title: 'V8 Bundle Optimization',
      description: 'Tune rollup configuration in vite.config.js to split chunks and minimize build size.',
      priority: 'high',
      date: '2026-07-12'
    },
    {
      id: 'backlog-4',
      title: 'Draft Interactive Onboarding',
      description: 'Create user flow diagrams and tooltip guides for onboarding new team members.',
      priority: 'low',
      date: '2026-07-20'
    }
  ])

  const handleOpenAddModal = () => {
    setTaskToEdit(null)
    setIsModalOpen(true)
  }

  const handleOpenEditModal = (task) => {
    setTaskToEdit(task)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setTaskToEdit(null)
  }

  const handlePromoteBacklog = (task) => {
    addTask({
      title: task.title,
      description: task.description,
      priority: task.priority,
      status: 'todo',
      date: task.date
    })
    setBacklogTasks(backlogTasks.filter(t => t.id !== task.id))
    triggerPastelConfetti() // Celebrate backlog promotion!
  }

  // Calculate dynamic metrics
  const totalTasks = tasks.length
  const doneTasks = tasks.filter((t) => t.status === 'done').length
  const inProgressTasks = tasks.filter((t) => t.status === 'in_progress').length
  const todoTasks = tasks.filter((t) => t.status === 'todo').length

  const completionRate = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0
  const totalImpactScore = doneTasks * 15 + inProgressTasks * 8 + todoTasks * 2

  // Circle SVG Dash calculations
  const circleRadius = 22
  const circumference = 2 * Math.PI * circleRadius
  const dashOffset = circumference - (completionRate / 100) * circumference

  return (
    <div className="workspace-layout">
      {/* Sleek Minimalist Left Sidebar Navigation */}
      <aside className="workspace-sidebar">
        <div className="sidebar-brand">
          <div className="brand-dot" />
          <span className="brand-name">AuraBoard</span>
        </div>

        <nav className="sidebar-nav">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
          >
            {/* Dashboard & Analytics Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
              <rect x="3" y="3" width="7" height="9" />
              <rect x="14" y="3" width="7" height="5" />
              <rect x="14" y="12" width="7" height="9" />
              <rect x="3" y="16" width="7" height="5" />
            </svg>
            <span>Dashboard & Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab('board')}
            className={`nav-item ${activeTab === 'board' ? 'active' : ''}`}
          >
            {/* Kanban Board Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="9" y1="3" x2="9" y2="21" />
              <line x1="15" y1="3" x2="15" y2="21" />
            </svg>
            <span>Kanban Board</span>
          </button>

          <button
            onClick={() => setActiveTab('roadmap')}
            className={`nav-item ${activeTab === 'roadmap' ? 'active' : ''}`}
          >
            {/* Roadmap Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
              <path d="M9 18l6-6-6-6" />
              <path d="M3 12h18" />
            </svg>
            <span>Project Roadmap</span>
          </button>

          <button
            onClick={() => setActiveTab('backlog')}
            className={`nav-item ${activeTab === 'backlog' ? 'active' : ''}`}
          >
            {/* Backlog Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
              <line x1="8" y1="6" x2="21" y2="6" />
              <line x1="8" y1="12" x2="21" y2="12" />
              <line x1="8" y1="18" x2="21" y2="18" />
              <line x1="3" y1="6" x2="3.01" y2="6" />
              <line x1="3" y1="12" x2="3.01" y2="12" />
              <line x1="3" y1="18" x2="3.01" y2="18" />
            </svg>
            <span>Backlog</span>
          </button>

          <button
            onClick={() => setActiveTab('workload')}
            className={`nav-item ${activeTab === 'workload' ? 'active' : ''}`}
          >
            {/* Team Workload Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
            <span>Team Workload</span>
          </button>

          <button
            onClick={() => setActiveTab('docs')}
            className={`nav-item ${activeTab === 'docs' ? 'active' : ''}`}
          >
            {/* Docs & Wiki Icon */}
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="nav-icon">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
            <span>Docs & Wiki</span>
          </button>
        </nav>

        {/* User profile details bottom of sidebar with server status */}
        <div className="sidebar-footer">
          <div className="sidebar-profile">
            <div className="profile-avatar">M</div>
            <div className="profile-info">
              <span className="profile-name">Maya Qatary</span>
              <span className="profile-role">Frontend Developer</span>
            </div>
          </div>
          <div className="server-status">
            <span className="pulsing-green-dot"></span>
            <span className="server-status-text">Staging Server: Live</span>
          </div>
        </div>
      </aside>

      {/* Main Content Pane */}
      <main className="workspace-content">

        {/* VIEW 1: Dashboard & Analytics */}
        {activeTab === 'dashboard' && (
          <div className="tab-pane">
            <header className="board-header">
              <div className="board-title-area">
                <h1 className="board-title">Workspace Analytics</h1>
                <p className="board-subtitle">Real-time stats, task completion graphs, and workload highlights.</p>
              </div>
            </header>

            {/* KPI Row above dashboard */}
            <section className="analytics-kpi-row">
              {/* Task Completion Rate */}
              <div className="kpi-card">
                <div className="kpi-card-content">
                  <span className="kpi-label">Task Completion Rate</span>
                  <span className="kpi-value">{completionRate}%</span>
                  <span className="kpi-subtext">{doneTasks} of {totalTasks} tasks finished</span>
                </div>
                <div className="kpi-visual">
                  <svg width="60" height="60" viewBox="0 0 60 60" className="progress-circle">
                    <circle cx="30" cy="30" r={circleRadius} className="circle-bg" />
                    <circle
                      cx="30"
                      cy="30"
                      r={circleRadius}
                      className="circle-fg"
                      style={{
                        strokeDasharray: circumference,
                        strokeDashoffset: dashOffset
                      }}
                    />
                  </svg>
                </div>
              </div>

              {/* Active Sprint Velocity */}
              <div className="kpi-card">
                <div className="kpi-card-content">
                  <span className="kpi-label">Active Sprint Velocity</span>
                  <span className="kpi-value">Lilac Wave</span>
                  <span className="kpi-subtext">{inProgressTasks} active in progress</span>
                </div>
                <div className="kpi-visual chart-visual">
                  <svg viewBox="0 0 100 30" width="80" height="35" className="productivity-wave">
                    <defs>
                      <linearGradient id="lilac-gradient-main" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C8A2C8" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#C8A2C8" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0,20 C15,10 25,25 40,15 C55,5 65,25 80,12 C90,6 95,18 100,10 L100,30 L0,30 Z"
                      fill="url(#lilac-gradient-main)"
                    />
                    <path
                      d="M0,20 C15,10 25,25 40,15 C55,5 65,25 80,12 C90,6 95,18 100,10"
                      fill="none"
                      stroke="#B894B8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Team Workload Status */}
              <div className="kpi-card">
                <div className="kpi-card-content">
                  <span className="kpi-label">Team Workload Status</span>
                  <span className="kpi-value">Balanced</span>
                  <span className="kpi-subtext">No bottlenecks reported</span>
                </div>
                <div className="kpi-visual impact-badge">
                  <span className="metallic-star">★</span>
                </div>
              </div>
            </section>

            {/* In-depth details */}
            <div className="analytics-grid">
              <div className="analytics-details-card">
                <h3>Sprint Distribution</h3>
                <div className="bar-chart-container">
                  <div className="chart-bar-item">
                    <span className="bar-label">To Do ({todoTasks})</span>
                    <div className="bar-track">
                      <div className="bar-fill todo-fill" style={{ width: `${totalTasks > 0 ? (todoTasks / totalTasks) * 100 : 0}%` }} />
                    </div>
                  </div>
                  <div className="chart-bar-item">
                    <span className="bar-label">In Progress ({inProgressTasks})</span>
                    <div className="bar-track">
                      <div className="bar-fill progress-fill" style={{ width: `${totalTasks > 0 ? (inProgressTasks / totalTasks) * 100 : 0}%` }} />
                    </div>
                  </div>
                  <div className="chart-bar-item">
                    <span className="bar-label">Done ({doneTasks})</span>
                    <div className="bar-track">
                      <div className="bar-fill done-fill" style={{ width: `${totalTasks > 0 ? (doneTasks / totalTasks) * 100 : 0}%` }} />
                    </div>
                  </div>
                </div>
              </div>

              <div className="analytics-details-card">
                <h3>Productivity Scorecard</h3>
                <table className="stats-table">
                  <tbody>
                    <tr>
                      <td>Impact Score</td>
                      <td className="bold">{totalImpactScore} points</td>
                    </tr>
                    <tr>
                      <td>Backlog Pending Items</td>
                      <td className="bold">{backlogTasks.length} features</td>
                    </tr>
                    <tr>
                      <td>Average Completion Rate</td>
                      <td className="bold">{completionRate}%</td>
                    </tr>
                    <tr>
                      <td>Milestones Reached</td>
                      <td className="bold">8 / 10</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: Kanban Board */}
        {activeTab === 'board' && (
          <div className="board-container">
            <header className="board-header">
              <div className="board-title-area">
                <div className="micro-kpi-row">
                  <span className="micro-kpi-badge">Total Tasks: {totalTasks}</span>
                  <span className="micro-kpi-badge">In Progress: {inProgressTasks}</span>
                  <span className="micro-kpi-badge">Completed: {completionRate}%</span>
                </div>
                <h1 className="board-title">Sprint Board</h1>
                <p className="board-subtitle">Drag and drop cards, edit titles, and prioritize tasks.</p>
              </div>

              <div className="board-controls">
                {/* Search bar completely rounded-full */}
                <div className="search-input-wrapper">
                  <svg
                    className="search-icon"
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search tasks..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input"
                  />
                </div>

                {/* Minimalist Filter Button */}
                <button className="btn-filter-sort">
                  <svg className="btn-filter-sort-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
                  </svg>
                  <span>Filter</span>
                </button>

                {/* Minimalist Sort Button */}
                <button className="btn-filter-sort">
                  <svg className="btn-filter-sort-icon" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 3 21 3 21 9"></polyline>
                    <polyline points="9 21 3 21 3 15"></polyline>
                    <line x1="21" y1="3" x2="14" y2="10"></line>
                    <line x1="3" y1="21" x2="10" y2="14"></line>
                  </svg>
                  <span>Sort</span>
                </button>

                {/* Delicate Metallic Rose Gold Notification Bell Icon */}
                <button className="header-bell-btn" aria-label="Notifications">
                  <svg className="metallic-rose-gold-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
                    <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
                  </svg>
                  <span className="bell-badge"></span>
                </button>

                {/* Elegant Circular User Profile Avatar with soft border */}
                <div className="header-user-avatar-wrapper">
                  <div className="header-profile-avatar" style={{ backgroundColor: '#FADADD', color: '#9a5246' }}>M</div>
                </div>

                {/* Pill-shaped capsule button with Rose Gold Gradient */}
                <button onClick={handleOpenAddModal} className="btn-primary">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="12" y1="5" x2="12" y2="19"></line>
                    <line x1="5" y1="12" x2="19" y2="12"></line>
                  </svg>
                  <span>Add Task</span>
                </button>
              </div>
            </header>

            {/* Main Floating Glass Kanban Grid */}
            <main className="board-columns">
              <BoardColumn
                status="todo"
                title="To Do"
                onEdit={handleOpenEditModal}
              />
              <BoardColumn
                status="in_progress"
                title="In Progress"
                onEdit={handleOpenEditModal}
              />
              <BoardColumn
                status="done"
                title="Done"
                onEdit={handleOpenEditModal}
              />
            </main>
          </div>
        )}

        {/* VIEW 3: Project Roadmap (Gantt Chart Timeline) */}
        {activeTab === 'roadmap' && (
          <div className="tab-pane">
            <header className="board-header">
              <div className="board-title-area">
                <h1 className="board-title">Project Roadmap</h1>
                <p className="board-subtitle">Visualize timelines, epics, and release cycles.</p>
              </div>
            </header>

            <div className="roadmap-container">
              {/* Gantt Timeline Headers */}
              <div className="roadmap-timeline-header">
                <div className="timeline-col epic-col">Epic Details</div>
                <div className="timeline-col">June W1</div>
                <div className="timeline-col">June W2</div>
                <div className="timeline-col">June W3</div>
                <div className="timeline-col">June W4</div>
                <div className="timeline-col">July W1</div>
                <div className="timeline-col">July W2</div>
              </div>

              {/* Gantt Timeline Rows */}
              <div className="roadmap-rows">
                <div className="roadmap-row">
                  <div className="timeline-col epic-col">
                    <strong>Core Engine Integration</strong>
                    <span>Milestone 1</span>
                  </div>
                  <div className="timeline-col span-all">
                    <div className="roadmap-bar bar-rose-gold" style={{ marginLeft: '0%', width: '60%' }}>
                      60% Complete
                    </div>
                  </div>
                </div>

                <div className="roadmap-row">
                  <div className="timeline-col epic-col">
                    <strong>Design System Specs</strong>
                    <span>Milestone 2</span>
                  </div>
                  <div className="timeline-col span-all">
                    <div className="roadmap-bar bar-lilac" style={{ marginLeft: '16.6%', width: '50%' }}>
                      90% Complete
                    </div>
                  </div>
                </div>

                <div className="roadmap-row">
                  <div className="timeline-col epic-col">
                    <strong>Interactive Charts</strong>
                    <span>Milestone 3</span>
                  </div>
                  <div className="timeline-col span-all">
                    <div className="roadmap-bar bar-mint" style={{ marginLeft: '50%', width: '40%' }}>
                      25% Complete
                    </div>
                  </div>
                </div>

                <div className="roadmap-row">
                  <div className="timeline-col epic-col">
                    <strong>V8 Engine Audit</strong>
                    <span>Milestone 4</span>
                  </div>
                  <div className="timeline-col span-all">
                    <div className="roadmap-bar bar-rose-gold-dark" style={{ marginLeft: '33.3%', width: '66.6%' }}>
                      In Planning
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: Backlog */}
        {activeTab === 'backlog' && (
          <div className="tab-pane">
            <header className="board-header">
              <div className="board-title-area">
                <h1 className="board-title">Backlog Management</h1>
                <p className="board-subtitle">Manage future tasks and promote them directly to the Kanban board.</p>
              </div>
            </header>

            <div className="backlog-container">
              {backlogTasks.length > 0 ? (
                <table className="backlog-table">
                  <thead>
                    <tr>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Priority</th>
                      <th>Target Date</th>
                      <th style={{ textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {backlogTasks.map((task) => (
                      <tr key={task.id}>
                        <td className="bold">{task.title}</td>
                        <td>{task.description}</td>
                        <td>
                          <span className={`badge-priority ${task.priority}`}>
                            {task.priority}
                          </span>
                        </td>
                        <td>{task.date}</td>
                        <td style={{ textAlign: 'right' }}>
                          <button
                            onClick={() => handlePromoteBacklog(task)}
                            className="btn-text-action"
                          >
                            Promote to Board
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="backlog-empty-state">
                  <p>All backlog items have been promoted to the active Sprint!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VIEW 5: Team Workload */}
        {activeTab === 'workload' && (
          <div className="tab-pane">
            <header className="board-header">
              <div className="board-title-area">
                <h1 className="board-title">Team Workload</h1>
                <p className="board-subtitle">Analyze active task distribution and workload limits for contributors.</p>
              </div>
            </header>

            <div className="workload-grid">
              <div className="workload-card">
                <div className="workload-header-card">
                  <div className="member-avatar" style={{ backgroundColor: '#FADADD', color: '#9a5246' }}>AM</div>
                  <div className="member-info">
                    <h4>Anna Miller</h4>
                    <p>Lead UX/UI Designer</p>
                  </div>
                </div>
                <div className="workload-progress-block">
                  <div className="workload-stats-row">
                    <span>Task Load (High)</span>
                    <span className="bold">85% Limit</span>
                  </div>
                  <div className="workload-progress-bar">
                    <div className="workload-progress-fill bar-high" style={{ width: '85%' }} />
                  </div>
                  <p className="workload-summary">Assigned to: Design Dashboard Mockups & Design System Specs</p>
                </div>
              </div>

              <div className="workload-card">
                <div className="workload-header-card">
                  <div className="member-avatar" style={{ backgroundColor: '#EAE5F8', color: '#613B7A' }}>EL</div>
                  <div className="member-info">
                    <h4>Emily Lucas</h4>
                    <p>Frontend Engineer</p>
                  </div>
                </div>
                <div className="workload-progress-block">
                  <div className="workload-stats-row">
                    <span>Task Load (Balanced)</span>
                    <span className="bold">50% Limit</span>
                  </div>
                  <div className="workload-progress-bar">
                    <div className="workload-progress-fill bar-medium" style={{ width: '50%' }} />
                  </div>
                  <p className="workload-summary">Assigned to: Integrate Zustand Store</p>
                </div>
              </div>

              <div className="workload-card">
                <div className="workload-header-card">
                  <div className="member-avatar" style={{ backgroundColor: '#E0F5EB', color: '#2A5A44' }}>CH</div>
                  <div className="member-info">
                    <h4>Chloe Hudson</h4>
                    <p>Data Analyst</p>
                  </div>
                </div>
                <div className="workload-progress-block">
                  <div className="workload-stats-row">
                    <span>Task Load (Low)</span>
                    <span className="bold">20% Limit</span>
                  </div>
                  <div className="workload-progress-bar">
                    <div className="workload-progress-fill bar-low" style={{ width: '20%' }} />
                  </div>
                  <p className="workload-summary">Assigned to: Draft User Analytics Feature</p>
                </div>
              </div>

              <div className="workload-card">
                <div className="workload-header-card">
                  <div className="member-avatar" style={{ backgroundColor: '#FFF5EB', color: '#8A5246' }}>SO</div>
                  <div className="member-info">
                    <h4>Sofia Owen</h4>
                    <p>Creative Director</p>
                  </div>
                </div>
                <div className="workload-progress-block">
                  <div className="workload-stats-row">
                    <span>Task Load (Optimal)</span>
                    <span className="bold">40% Limit</span>
                  </div>
                  <div className="workload-progress-bar">
                    <div className="workload-progress-fill bar-medium" style={{ width: '40%' }} />
                  </div>
                  <p className="workload-summary">Assigned to: Core Roadmap Planning & Milestones</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 6: Docs & Wiki */}
        {activeTab === 'docs' && (
          <div className="tab-pane">
            <header className="board-header">
              <div className="board-title-area">
                <h1 className="board-title">Docs & Wiki</h1>
                <p className="board-subtitle">Read and edit workspace documents, guidelines, and releases.</p>
              </div>
            </header>

            <div className="wiki-container">
              {/* Document Sidebar Selector */}
              <aside className="wiki-sidebar">
                <button
                  onClick={() => setSelectedDoc('guidelines')}
                  className={`wiki-nav-item ${selectedDoc === 'guidelines' ? 'active' : ''}`}
                >
                  Project Guidelines
                </button>
                <button
                  onClick={() => setSelectedDoc('themes')}
                  className={`wiki-nav-item ${selectedDoc === 'themes' ? 'active' : ''}`}
                >
                  Theme Specifications
                </button>
                <button
                  onClick={() => setSelectedDoc('release')}
                  className={`wiki-nav-item ${selectedDoc === 'release' ? 'active' : ''}`}
                >
                  Release Roadmap
                </button>
              </aside>

              {/* Document Content Panel */}
              <div className="wiki-content">
                {selectedDoc === 'guidelines' && (
                  <article className="wiki-article">
                    <h2>Project Guidelines</h2>
                    <p>Welcome to AuraBoard, the creative software development workspace workspace.</p>

                    <div className="wiki-alert alert-note">
                      <strong>Sprint Policy:</strong> Every active developer must limit their concurrent In Progress tasks to 3. This reduces bottlenecks and keeps team workload metrics green.
                    </div>

                    <h3>Design Philosophy</h3>
                    <ul>
                      <li><strong>Minimalist & Clean:</strong> Keep breathing spaces open with layout gaps and padding.</li>
                      <li><strong>Glassmorphic:</strong> Visual depth using translucent layers, rounded card shapes, and diffuse shadows.</li>
                      <li><strong>Metallic Accents:</strong> Action points utilize custom Rose Gold gradients.</li>
                    </ul>
                  </article>
                )}

                {selectedDoc === 'themes' && (
                  <article className="wiki-article">
                    <h2>Theme Specifications</h2>
                    <p>Theme specifications define variable custom properties mapping color systems for the light-mode UI.</p>

                    <table className="wiki-table">
                      <thead>
                        <tr>
                          <th>Token Name</th>
                          <th>Hex Color</th>
                          <th>Visual Application</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td>Deep Rose Gold</td>
                          <td><code>#b86f63</code></td>
                          <td>Primary buttons, capsule borders, focus accents</td>
                        </tr>
                        <tr>
                          <td>Muted Dusty Rose</td>
                          <td><code>#FFE8EA</code></td>
                          <td>To Do header badges</td>
                        </tr>
                        <tr>
                          <td>Gentle Lilac</td>
                          <td><code>#EAE5F8</code></td>
                          <td>In Progress header badges</td>
                        </tr>
                        <tr>
                          <td>Fresh Mint</td>
                          <td><code>#E0F5EB</code></td>
                          <td>Done header badges</td>
                        </tr>
                      </tbody>
                    </table>
                  </article>
                )}

                {selectedDoc === 'release' && (
                  <article className="wiki-article">
                    <h2>Release Roadmap</h2>
                    <p>Current release status and roadmap tasks for Sprint Alpha release cycles.</p>

                    <h3>Milestones Scheduled</h3>
                    <ul>
                      <li><strong>Sprint Alpha 1.0 (Released):</strong> Base core workspace engine compiled with custom state storage.</li>
                      <li><strong>Sprint Alpha 1.1 (Active):</strong> UI/UX Glassmorphism layout enhancements, dynamic KPI charts, and team workload gauges.</li>
                      <li><strong>Sprint Beta 1.0 (Backlog):</strong> Real-time database sync and collaborative wiki editing sessions.</li>
                    </ul>
                  </article>
                )}
              </div>
            </div>
          </div>
        )}

      </main>

      {/* Task Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <TaskModal
            isOpen={isModalOpen}
            onClose={handleCloseModal}
            taskToEdit={taskToEdit}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
