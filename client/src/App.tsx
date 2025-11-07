import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    // fetch('/api/message') // Use this line if proxy is enabled in vite.config.ts
    fetch('http://localhost:5000/api/message')
    .then((res) => res.json())
    .then((data) => setMessage(data.message))
    .catch((err) => console.error("Error fetching message from server:", err));
  }, [])

  return (
    <>
      <h1>Welcome to the client of the app</h1>
      <h2>Here is the message from the server: {message}</h2>
    </>
  )
}

export default App
