import React, { useState } from 'react'
import useTodoStore from './stores/todoStore'
import CourseForm from './components/CourseForm'
import CourseList from './components/CourseList'
import CourseDrop from './components/CourseDrop'
import './App.css'

const App: React.FC = () => {
  // Todo State
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodoStore()
  const [todoInput, setTodoInput] = useState('')

  // Handle Todo Submit
  const handleTodoSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (todoInput.trim()) {
      addTodo(todoInput)
      setTodoInput('')
    }
  }

  return (
    <div className="app">
      <h1>Assignment: State Management with Zustand</h1>
      
      {/* Section 1: Todo List */}
      <section className="todo-section">
        <h2>1. Todo List</h2>
        <div className="todo-container">
          <form onSubmit={handleTodoSubmit} className="todo-form">
            <input
              type="text"
              value={todoInput}
              onChange={(e) => setTodoInput(e.target.value)}
              placeholder="เพิ่มข้อมูล (เก็บที่ Store)"
              className="todo-input"
            />
            <button type="submit">เพิ่ม</button>
          </form>

          <div className="todo-list">
            {todos.length === 0 ? (
              <p>ไม่มีรายการ</p>
            ) : (
              todos.map(todo => (
                <div key={todo.id} className="todo-item">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span className={todo.completed ? 'completed' : ''}>
                    {todo.text}
                  </span>
                  <button 
                    onClick={() => deleteTodo(todo.id)}
                    className="delete-btn"
                  >
                    ลบข้อมูล (เก็บที่ Store)
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="todo-status">
            <p>แสดงผลข้อมูล (จากข้อมูล Store)</p>
            <p>จำนวนทั้งหมด: {todos.length} รายการ</p>
            <p>เสร็จแล้ว: {todos.filter(t => t.completed).length} รายการ</p>
          </div>
        </div>
      </section>

      <hr />

      {/* Section 2: Course Registration */}
      <section className="course-section">
        <h2>2. ระบบการลงทะเบียนรายวิชา</h2>
        <div className="course-container">
          <div className="course-left">
            <CourseForm />
            <CourseList />
          </div>
          <div className="course-right">
            <CourseDrop />
          </div>
        </div>
      </section>
    </div>
  )
}

export default App