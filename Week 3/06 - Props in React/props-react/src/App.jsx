// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
import Student from './Students'
import './App.css'

function App() {
  const students = [
    { name: 'John Doe', age: 20, grade: 'A' },
    { name: 'Jane Smith', age: 22, grade: 'B' },
    { name: 'Michael Johnson', age: 19, grade: 'C' },
  ];

  return (
    <div className="App">
      <h1>Student Information</h1>
      {students.map((student, index) => (
        <Student key={index} name={student.name} age={student.age} grade={student.grade} />
      ))}
    </div>
  );
}

export default App