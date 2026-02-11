import React, {useState} from "react";

function App (){
  const [list, setList] = useState(["Task 1"]);
  const [task, setTask] = useState("");

  const handleAdd = () => {
    if (task.trim() === "") return;

    setList([...list, task]);  
    setTask(""); 
  };

  return (
    <div>
      <h2>Task List</h2>

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter a task"
      />

      <button onClick={handleAdd}>Add Item</button>
      
      <ul>
        {list.map((task, index) => (
          <li key={index}>{task}</li>
        ))}
      </ul>
    </div>
  );

};


export default App;