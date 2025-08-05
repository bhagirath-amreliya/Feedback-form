import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ValidationCom from './Componet/Validation-Com'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <ValidationCom/>
      </div>
    </>
  )
}

export default App
