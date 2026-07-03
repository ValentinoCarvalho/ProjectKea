import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { ModeCard } from './elements/ModeCard/ModeCard'
import { HeaderNavOne } from './elements/HeaderNavOne/HeaderNavOne'
import { Modes } from './elements/Modes/Modes'
import { PlayMode } from './PlayMode'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <PlayMode />
    </>
  )
}

export default App
