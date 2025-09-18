import { createSlice } from '@reduxjs/toolkit'

const initialState = {
    todos: [],
}

export const todosSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            state.todos = [...state.todos, {
                id: Date.now() + Math.random(),
                title: action.payload,
                done: false
            }]
        },

        deleteTodo: (state, action) => {
            state.todos = state.todos.filter(el => el.id !== action.payload)
        },

        checkboxTodo: (state, action) => {
            state.todos = state.todos.map(todo => {
                if (todo.id === action.payload.id) {
                    return { ...todo, done: !todo.done }
                }
                return todo
            })
        },

        resetTodos: (state) => {
            state.todos = []
        }
    },
})

export const { addTodo, deleteTodo, checkboxTodo, resetTodos } = todosSlice.actions

export default todosSlice.reducer