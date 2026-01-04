
import type { Todo } from "../types/todo";

interface Props{
  todo: Todo,
  onToggle: (id: number) => void
}

const TodoItem = ({todo, onToggle}: Props) => {
  return (
    <div>
      <input type="checkbox" checked={todo.completed} onChange={() => onToggle(todo.id)} />
      <span
        style={{
          textDecoration: todo.completed ? "line-through" : "none",
        }}
      >
        {todo.text}
      </span>
    </div>
    
  )
}

export default TodoItem
