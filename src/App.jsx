import { useState, useCallback } from 'react'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import TodoFilters from './components/TodoFilters'
import './App.css'

const STORAGE_KEY = 'demo-project-todos'

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) {}
  return []
}

function saveTodos(todos) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  } catch (_) {}
}

export default function App() {
  const [todos, setTodos] = useState(loadTodos)
  const [filter, setFilter] = useState('all')

  const persist = useCallback((next) => {
    setTodos((prev) => {
      const nextTodos = typeof next === 'function' ? next(prev) : next
      saveTodos(nextTodos)
      return nextTodos
    })
  }, [])

  const addTodo = useCallback((text) => {
    if (!text.trim()) return
    persist((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text: text.trim(), completed: false, createdAt: Date.now() },
    ])
  }, [persist])

  const toggleTodo = useCallback((id) => {
    persist((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }, [persist])

  const deleteTodo = useCallback((id) => {
    persist((prev) => prev.filter((t) => t.id !== id))
  }, [persist])

  const clearCompleted = useCallback(() => {
    persist((prev) => prev.filter((t) => !t.completed))
  }, [persist])

  const filtered =
    filter === 'active'
      ? todos.filter((t) => !t.completed)
      : filter === 'completed'
        ? todos.filter((t) => t.completed)
        : todos

  const activeCount = todos.filter((t) => !t.completed).length
  const completedCount = todos.filter((t) => t.completed).length

  return (
    <div className="app">
      <header className="app-header">
        <h1>To-Do</h1>
        <p className="subtitle">Tasks for today</p>
      </header>

      <TodoForm onSubmit={addTodo} />

      {todos.length > 0 && (
        <section className="todo-section">
          <TodoFilters
            filter={filter}
            onFilterChange={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
          />
          <TodoList
            todos={filtered}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
          />
        </section>
      )}

      {todos.length === 0 && (
        <div className="empty-state">
          <div className="empty-icon">✓</div>
          <p>No tasks yet</p>
          <p className="empty-hint">Add one above to get started.</p>
        </div>
      )}
    </div>
  )
}
