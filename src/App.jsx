import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useRef, useEffect } from 'react'

import MainMenu from './screens/MainMenu'
import SaveSelect from './screens/SaveSelect'
import Game from './screens/Game'
import CasaSly from './screens/CasaSly'
import CasaIselda from './screens/CasaIselda'

import menuMusic from './assets/sounds/menu_music.mp3'

function AppContent() {
  const audioRef = useRef(null)
  const location = useLocation()

  // Música menú
  useEffect(() => {
    const startAudio = () => {
      audioRef.current?.play().catch(() => {})
      document.removeEventListener('click', startAudio)
    }

    document.addEventListener('click', startAudio)

    return () => {
      document.removeEventListener('click', startAudio)
    }
  }, [])

  // Control música por pantalla
  useEffect(() => {
    const menuScreens = ['/', '/save-select']

    if (menuScreens.includes(location.pathname)) {
      audioRef.current?.play().catch(() => {})
    } else {
      audioRef.current?.pause()
      audioRef.current.currentTime = 0
    }
  }, [location])

  // Cursor por pantalla
  useEffect(() => {
    const cursorScreens = ['/', '/save-select']

    if (cursorScreens.includes(location.pathname)) {
      document.body.style.cursor = 'url("/cursor.png") 0 0, auto'
    } else {
      document.body.style.cursor = 'none'
    }
  }, [location])

  return (
    <>
      <audio ref={audioRef} src={menuMusic} loop />

      <Routes>
        <Route path="/" element={<MainMenu />} />
        <Route path="/save-select" element={<SaveSelect />} />
        <Route path="/game" element={<Game />} />
        <Route path="/casa-sly" element={<CasaSly />} />
        <Route path="/casa-iselda" element={<CasaIselda />} />
      </Routes>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App