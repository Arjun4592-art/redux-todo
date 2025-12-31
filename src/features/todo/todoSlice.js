import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  todos: [{ id: nanoid(), text: 'Hello World' }],
}

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      console.log(action)
      const todo = { 
        id: nanoid(),
        text: action.payload,
      }
      state.todos.push(todo)
    },
    updateTodo: (state, action) => {
      const index = state.todos.findIndex(
        (todo) => todo.id === action.payload.id
      )
      if (index > -1) {
        state.todos[index].text = action.payload
      } else {
        console.log(`${action.payload.id} not present`)
      }
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id != action.payload)
    },
  },
})

export const { addTodo, removeTodo, updateTodo } = todoSlice.actions

export default todoSlice.reducer
