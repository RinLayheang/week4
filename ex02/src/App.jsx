const TaskItem = () => <li>Individual Task</li>;

const TaskContainer = () =>{
  return(
    <fieldset>
      <legend>My List</legend>
        <TaskItem/>
        <TaskItem/>
        <TaskItem/>
    </fieldset>
  );
};

function App(){
  return<TaskContainer/>;
}

export default App