import { useEffect, useState } from 'react'
import LoadingScreen from './components/LoadingScreen'
import Desktop from './components/Desktop'
import './App.css'

function App() {
  const [currentScreen, setCurrentScreen] = useState('loading')
  const [desktopSession, setDesktopSession] = useState(0)

  useEffect(() => {
    if (currentScreen !== 'loading') return undefined
    const timer = setTimeout(() => {
      setCurrentScreen('desktop')
    }, 3000)
    return () => clearTimeout(timer)
  }, [currentScreen])

  const handleLogOut = () => {
    setCurrentScreen('loading')
    setDesktopSession((session) => session + 1)
  }

  return (
    <div className="app">
      <LoadingScreen active={currentScreen === 'loading'} />
      <Desktop key={desktopSession} active={currentScreen === 'desktop'} onLogOut={handleLogOut} />
    </div>
  )
}

export default App
