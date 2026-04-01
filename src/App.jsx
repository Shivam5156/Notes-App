import { useState } from 'react'
import './App.css'

function App() {

  const [text, setText] = useState('')
  const [items, setItems] = useState([])

  const addText = () => {
    if (text.trim() === "") {
      alert("Please Enter text")
      return;
    }

    setItems([...items, text])
    setText("")
  }

  const deleteText = (index) => {
    setItems(items.filter((item, i) => i !== index))
  }

  return (
    <div>

      <h1>Notes App</h1>

      <div>
        <textarea
          placeholder='Write Your Notes....'
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>

      <button onClick={addText}>Add Text</button>

      <ul>
        {items.map((item, index) => (
          <li key={index}>
            <span>  {item}</span>
            <button onClick={() => deleteText(index)}>
              Delete Text
            </button>
          </li>
        ))}
      </ul>

    </div>
  )
}

export default App