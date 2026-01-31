import { useState } from 'react'
import './TodoForm.css'

export default function TodoForm({ onSubmit }) {
  const [value, setValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(value)
    setValue('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        type="text"
        className="todo-input"
        placeholder="What needs to be done?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-label="New todo"
      />
      <button type="submit" className="todo-submit" aria-label="Add todo">
        Add
      </button>
    </form>
  )
}
