import { useState } from 'react'
import './App.css'

const StatusBadge = ({ active, onToggle }) => (
    <button onClick = {onToggle}>{active ? "Done" : "Pending"}</button>
);
function App() {
  const [isDone, setIsDone] = useState(false);
  return (
    <div>
      <StatusBadge active={isDone} onToggle={() => setIsDone(!isDone)}/>
    </div>
  )
}

export default App
