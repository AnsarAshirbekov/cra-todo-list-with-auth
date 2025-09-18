import { useDispatch } from "react-redux"
import { checkboxTodo, deleteTodo } from "../features/todos/todosSlice";

const TodoList = ({ todos, setTodos }) => {

    const dispatch = useDispatch();

    return <ul className="todo-list">
        {todos.map((todo, idx) => <li key={idx} className="todo-item">
            <input type="checkbox" checked={todo.done} value={todo.done} onChange={() => {
                // setTodos(prev => prev.map(el => {
                //     if (el.id === todo.id) {
                //         return { ...el, done: !el.done }
                //     }
                //     return el
                // }))
                dispatch(checkboxTodo(todo))
            }} />

            <span className={ `${todo.done ? "status-done" : ""}`}>{todo.title}</span> <button className="delete-btn btn" onClick={() => {
                // setTodos(prev => prev.filter(el => el.id !== todo.id))
                dispatch(deleteTodo(todo.id))
            }}>x</button>
        </li>).reverse()}
    </ul>
}

export default TodoList