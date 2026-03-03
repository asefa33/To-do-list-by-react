import React, { useState } from 'react'
import {
  BiCheckDouble,
  BiRefresh,
  BiEdit,
  BiTrash,
  BiReset,
  BiCheckCircle,
} from "react-icons/bi";

import './Todolist.css'

function Todolist() {
  const [todos, steTodos] = useState([])
  const [inputvalue, setInputvalue] = useState('')
  const [editIndex, setEditIndex] = useState(-1)

  const addTodo = () => {
    if (inputvalue.trim() !== '') {
      if (editIndex !== -1) {
        const updatedTodos = [...todos]
        updatedTodos[editIndex] = {
          ...updatedTodos[editIndex],
          task: inputvalue
        }
        steTodos(updatedTodos)
        setEditIndex(-1)
      } else {
        steTodos([...todos, { task: inputvalue, completed: false }])
      }
      setInputvalue('')
    }
  }

  const startEdit = (index) => {
    setInputvalue(todos[index].task)
    setEditIndex(index)
  }

  const cancelEdit = () => {
    setInputvalue('')
    setEditIndex(-1)
  }

  const removeTodo = (index) => {
    steTodos(todos.filter((_, i) => i !== index))
  }

  const toggleCompleted = (index) => {
    const updatedTodos = [...todos]
    updatedTodos[index].completed = !updatedTodos[index].completed
    steTodos(updatedTodos)
  }

  return (
    <div className="todo-container">
      <h1>To-Do List</h1>

      <div className="input-section">
        <input
          type="text"
          value={inputvalue}
          onChange={(e) => setInputvalue(e.target.value)}
          className="input-field"
          placeholder="Enter a new task"
        />

        {editIndex !== -1 ? (
          <>
            <button onClick={addTodo} className="update-btn">
              <BiCheckDouble />
            </button>
            <button onClick={cancelEdit} className="cancel-btn">
              <BiRefresh />
            </button>
          </>
        ) : (
          <button onClick={addTodo} className="add-btn">Add</button>
        )}
      </div>

      <ul className="todo-list">
        {todos.map((todo, index) => (
          <li
            key={index}
            className={`todo-item ${todo.completed ? 'completed' : ''}`}
          >
            <span className="task-text">{todo.task}</span>

            <div className="btn-group">
              <button
                className="btn-edit"
                onClick={() => startEdit(index)}
              >
                <BiEdit />
              </button>

              <button
                className="btn-remove"
                onClick={() => removeTodo(index)}
              >
                <BiTrash />
              </button>

              <button
                className="btn-done"
                onClick={() => toggleCompleted(index)}
              >
                {todo.completed ? <BiReset /> : <BiCheckCircle />}
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Todolist
