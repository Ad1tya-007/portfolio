import { useEffect, useRef, useState } from 'react'
import './AppWindow.css'

const MENU_BAR_HEIGHT = 25
const DOCK_RESERVE = 88

function AppWindow({
  appId,
  title,
  appearance = 'dark',
  isActive,
  zIndex,
  minimized = false,
  initialOffset = 0,
  width = 860,
  height = 560,
  onClose,
  onMinimize,
  onFocus,
  children,
  className = '',
}) {
  const windowRef = useRef(null)
  const titlebarRef = useRef(null)
  const [isMaximized, setIsMaximized] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const [frame, setFrame] = useState(() => {
    const nextWidth = Math.min(width, window.innerWidth - 32)
    const nextHeight = Math.min(height, window.innerHeight - MENU_BAR_HEIGHT - DOCK_RESERVE - 24)
    return {
      width: nextWidth,
      height: nextHeight,
      x: Math.max(16, (window.innerWidth - nextWidth) / 2 + initialOffset),
      y: Math.max(MENU_BAR_HEIGHT + 16, (window.innerHeight - nextHeight) / 2 + initialOffset),
    }
  })

  const handleMouseDown = (e) => {
    onFocus()
    if (window.innerWidth <= 1024) return
    if (e.target === titlebarRef.current || titlebarRef.current?.contains(e.target)) {
      if (e.target.closest('.window-controls')) return
      const rect = windowRef.current.getBoundingClientRect()
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      })
      setIsDragging(true)
    }
  }

  useEffect(() => {
    if (!isDragging) return undefined

    const handleMouseMove = (e) => {
      const maxX = window.innerWidth - 200
      const maxY = window.innerHeight - 100
      setFrame((current) => ({
        ...current,
        x: Math.max(-current.width + 200, Math.min(maxX, e.clientX - dragOffset.x)),
        y: Math.max(MENU_BAR_HEIGHT, Math.min(maxY, e.clientY - dragOffset.y)),
      }))
    }

    const handleMouseUp = () => setIsDragging(false)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, dragOffset])

  const getWindowStyle = () => {
    if (minimized) return { display: 'none', zIndex }
    if (isMaximized) {
      return {
        zIndex,
        width: '100vw',
        height: `calc(100vh - ${MENU_BAR_HEIGHT}px - ${DOCK_RESERVE}px)`,
        top: `${MENU_BAR_HEIGHT}px`,
        left: 0,
      }
    }
    return {
      zIndex,
      width: `${frame.width}px`,
      height: `${frame.height}px`,
      top: `${frame.y}px`,
      left: `${frame.x}px`,
    }
  }

  return (
    <div
      ref={windowRef}
      className={`app-window app-window-${appearance} ${isActive ? 'active' : ''} ${
        isMaximized ? 'maximized' : ''
      } ${isDragging ? 'dragging' : ''} ${className}`}
      style={getWindowStyle()}
      onMouseDown={onFocus}
      data-app={appId}
      data-appearance={appearance}
    >
      <div
        ref={titlebarRef}
        className="window-titlebar app-window-titlebar"
        onMouseDown={handleMouseDown}
        onDoubleClick={(e) => {
          if (!e.target.closest('.window-controls')) setIsMaximized((value) => !value)
        }}
      >
        <div className="window-controls">
          <button type="button" className="window-control close" onClick={onClose} aria-label="Close" />
          <button type="button" className="window-control minimize" onClick={onMinimize} aria-label="Minimize" />
          <button
            type="button"
            className="window-control maximize"
            onClick={() => setIsMaximized((value) => !value)}
            aria-label="Zoom"
          />
        </div>
        <div className="window-title">{title}</div>
      </div>
      <div className="app-window-body">{children}</div>
    </div>
  )
}

export default AppWindow
