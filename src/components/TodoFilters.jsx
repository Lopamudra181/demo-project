import './TodoFilters.css'

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
]

export default function TodoFilters({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}) {
  return (
    <div className="todo-filters">
      <div className="todo-filters-tabs" role="tablist" aria-label="Filter tasks">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={filter === f.id}
            className={`todo-filters-tab ${filter === f.id ? 'todo-filters-tab--active' : ''}`}
            onClick={() => onFilterChange(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="todo-filters-meta">
        <span className="todo-filters-count">
          {activeCount} {activeCount === 1 ? 'task' : 'tasks'} left
        </span>
        {completedCount > 0 && (
          <button
            type="button"
            className="todo-filters-clear"
            onClick={onClearCompleted}
          >
            Clear completed
          </button>
        )}
      </div>
    </div>
  )
}
