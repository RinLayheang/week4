import { useState } from 'react'
import './App.css'

function ProfileIcon({user}){

  return (
    <div>
      {user}
    </div>
  );
}

function Header({ user }) {
  return (
      <header>
        <ProfileIcon user={user}/>
      </header>
  );
} 

function App() {
  const user = "Heang";

  return (
    <div>
      <Header user={user}/>
    </div>
  );
}

export default App
