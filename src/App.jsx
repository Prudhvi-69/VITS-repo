import { useState } from 'react'
import Users from './Users.jsx'
import Students from './Students.jsx'

function App() {
  const [name, setName] = useState("")
  const [password, setPassword] = useState("")
  const [view, setView] = useState("login")

  function handleName(e) {
    setName(e.target.value)
  }

  function handlePassword(e) {
    setPassword(e.target.value)
  }

  function check() {
    if (name === "Vignan" && password === "V@12345") {
      alert("Login Successful")
    } else {
      alert("Login Failed")
    }
  }

  return (
    <>
      {view === "users" && (
        <>
          <button onClick={() => setView("login")}>Back to Login</button>
          <Users />
        </>
      )}
      {view === "students" && (
        <>
          <button onClick={() => setView("login")}>Back to Login</button>
          <Students />
        </>
      )}
      {view === "login" && (
        <>
          Enter Text: <input type="text" onChange={handleName} />
          Enter Password: <input type="password" onChange={handlePassword} />
          <button onClick={check}>Login</button>
          <button onClick={() => setView("users")}>Show Users</button>
          <button onClick={() => setView("students")}>Show Students (Backend)</button>
        </>
      )}
    </>
  )
}

export default App
