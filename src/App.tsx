import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import TaskManager from './task.tsx'

function App() {
  const [count, setCount] = useState(0)

  return (
   <><TaskManager>
    </TaskManager></>
  )
}

export default App
