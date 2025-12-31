import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../features/todo/todoSlice'

const Todos = () => {
  const dispatch = useDispatch()
  const todos = useSelector((state) => state.todos)

  return (
    <>
      <div>Todos</div>
      <ul>
        {todos.map((todo) => {
          return (
            <li key={todo.id}>
              <h5>{todo.text}</h5>
              <button onClick={() => dispatch(removeTodo(todo.id))}>
                delete
              </button>
            </li>
          )
        })}
      </ul>
    </>
  )
}

export default Todos
