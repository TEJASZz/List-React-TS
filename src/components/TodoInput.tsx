import { useState } from 'react'

interface Props {
  onAddTodo: (text: String) => void
}

const TodoInput = ({ onAddTodo }: Props) => {

  const [text, setText] = useState("")

  const handleSubmit = () => {
    if (!text.trim()) return
    onAddTodo(text)
    setText("")

  }

  return (
    <div>
      <input type="text" value={text} onChange={e => setText(e.target.value)} placeholder='Add a Todo' />
      <button onClick={handleSubmit}>Add</button>
    </div>

  )
}

export default TodoInput