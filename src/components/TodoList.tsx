import { useState } from "react"
import type { Todo } from "../types/todo"
import TodoInput from "./TodoInput"
import TodoItem from "./TodoItem"

const TodoList = () => {

  const [todos,setTodos] = useState<Todo[]>([])

  const addTodo = (text: String) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false
    }
    setTodos(prev => [...prev,  newTodo])
  }


  const toggleTodo = (id: number) => {
    setTodos(prev => prev.map(todo => todo.id === id ? {...todo, completed: !todo.completed}: todo))
  }
  return (
    <div>
      <TodoInput onAddTodo={addTodo}/>

      {todos.map(todo => (
        <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo}/>
      ))}
    </div>
  )
}

export default TodoList