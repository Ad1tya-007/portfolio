import { useState } from 'react'
import WelcomeScreen from './components/WelcomeScreen'
import LoadingScreen from './components/LoadingScreen'
import Desktop from './components/Desktop'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState('welcome') // welcome, loading, desktop
  const [desktopSession, setDesktopSession] = useState(0)

  const handleStart = () => {
    setCurrentScreen('loading')
    setTimeout(() => {
      setCurrentScreen('desktop')
    }, 3000)
  }

  const handleLogOut = () => {
    setCurrentScreen('welcome')
    setDesktopSession((session) => session + 1)
  }

  return (
    <div className="app">
      <WelcomeScreen active={currentScreen === 'welcome'} onStart={handleStart} />
      <LoadingScreen active={currentScreen === 'loading'} />
      <Desktop key={desktopSession} active={currentScreen === 'desktop'} onLogOut={handleLogOut} />
    </div>
  )
}

export default App
