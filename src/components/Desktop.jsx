import { useState, useEffect, useMemo, useCallback } from 'react'
import MenuBar from './MenuBar'
import Folder from './Folder'
import Dock from './Dock'
import FolderWindow from './FolderWindow'
import SystemSettings from './SystemSettings'
import Spotlight from './Spotlight'
import ContextMenu from './ContextMenu'
import { desktopFolder, trashFolder, getRootFolders, getFolderById } from '../data/folders'
import './Desktop.css'

const ROOT_FOLDERS = getRootFolders()

function Desktop({ active, onLogOut }) {
  const [selectedFolder, setSelectedFolder] = useState(null)
  const [openWindows, setOpenWindows] = useState([])
  const [activeWindowId, setActiveWindowId] = useState(null)
  const [folderPositions, setFolderPositions] = useState([])
  const [customPositions, setCustomPositions] = useState({})
  const [nextWindowId, setNextWindowId] = useState(1)
  const [nextZIndex, setNextZIndex] = useState(1002)
  const [showSystemSettings, setShowSystemSettings] = useState(false)
  const [settingsMinimized, setSettingsMinimized] = useState(false)
  const [settingsZIndex, setSettingsZIndex] = useState(1003)
  const [appearance, setAppearance] = useState('dark')
  const [wallpaper, setWallpaper] = useState('gradient-blue')
  const [trashedIds, setTrashedIds] = useState([])
  const [deletedIds, setDeletedIds] = useState([])
  const [spotlightOpen, setSpotlightOpen] = useState(false)
  const [contextMenu, setContextMenu] = useState(null)
  const [trashHot, setTrashHot] = useState(false)
  const [requestedView, setRequestedView] = useState(null)

  const visibleRootFolders = useMemo(
    () => ROOT_FOLDERS.filter((folder) => !trashedIds.includes(folder.id) && !deletedIds.includes(folder.id)),
    [trashedIds, deletedIds]
  )

  const clampPosition = useCallback((x, y) => {
    const maxX = Math.max(0, window.innerWidth - 110)
    const maxY = Math.max(24, window.innerHeight - 130)
    return {
      x: Math.max(0, Math.min(maxX, x)),
      y: Math.max(24, Math.min(maxY, y)),
    }
  }, [])

  useEffect(() => {
    const calculatePositions = () => {
      const width = window.innerWidth

      if (width > 1024) {
        const startX = width - 140
        const startY = 80
        const spacing = 120
        return visibleRootFolders.map((folder, index) => {
          if (customPositions[folder.id]) {
            const clamped = clampPosition(customPositions[folder.id].x, customPositions[folder.id].y)
            return { ...folder, ...clamped }
          }
          return {
            ...folder,
            x: startX,
            y: startY + (index * spacing)
          }
        })
      } else if (width > 768) {
        const startX = width - 120
        const startY = 60
        const spacing = 100
        return visibleRootFolders.map((folder, index) => ({
          ...folder,
          x: startX,
          y: startY + (index * spacing)
        }))
      } else {
        const startX = 20
        const startY = 20
        const spacingX = 90
        const spacingY = 100
        const itemsPerRow = width < 480 ? 3 : 4

        return visibleRootFolders.map((folder, index) => ({
          ...folder,
          x: startX + (index % itemsPerRow) * spacingX,
          y: startY + Math.floor(index / itemsPerRow) * spacingY
        }))
      }
    }

    setFolderPositions(calculatePositions())

    const handleResize = () => {
      setFolderPositions(calculatePositions())
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [visibleRootFolders, customPositions, clampPosition])

  const bringToFront = (windowId) => {
    setNextZIndex((z) => {
      const next = z + 1
      if (windowId === 'settings') {
        setSettingsZIndex(next)
      } else {
        setOpenWindows((windows) =>
          windows.map((win) => (win.id === windowId ? { ...win, zIndex: next } : win))
        )
      }
      return next
    })
    setActiveWindowId(windowId)
  }

  const openFolderWindow = (folder) => {
    const existingWindow = openWindows.find((w) => w.folder.id === folder.id && !w.minimized)
    const minimizedWindow = openWindows.find((w) => w.folder.id === folder.id && w.minimized)

    if (minimizedWindow) {
      setOpenWindows((windows) =>
        windows.map((win) => (win.id === minimizedWindow.id ? { ...win, minimized: false } : win))
      )
      bringToFront(minimizedWindow.id)
      return
    }

    if (existingWindow) {
      bringToFront(existingWindow.id)
      return
    }

    const windowId = nextWindowId
    const offset = (openWindows.filter((w) => !w.minimized).length % 5) * 28
    const zIndex = nextZIndex + 1

    setOpenWindows((windows) => [
      ...windows,
      {
        id: windowId,
        folder,
        initialOffset: offset,
        minimized: false,
        zIndex,
      },
    ])
    setActiveWindowId(windowId)
    setNextWindowId(windowId + 1)
    setNextZIndex(zIndex)
  }

  const handleFolderClick = (folderId) => {
    setSelectedFolder(folderId)
  }

  const handleFolderDoubleClick = (folder) => {
    openFolderWindow(folder)
  }

  const handleCloseWindow = (windowId) => {
    setOpenWindows((windows) => {
      const remaining = windows.filter((w) => w.id !== windowId)
      if (activeWindowId === windowId) {
        const next = [...remaining].reverse().find((w) => !w.minimized)
        setActiveWindowId(next ? next.id : showSystemSettings && !settingsMinimized ? 'settings' : null)
      }
      return remaining
    })
  }

  const handleMinimizeWindow = (windowId) => {
    setOpenWindows((windows) =>
      windows.map((win) => (win.id === windowId ? { ...win, minimized: true } : win))
    )
    if (activeWindowId === windowId) {
      const remaining = openWindows.filter((w) => w.id !== windowId && !w.minimized)
      setActiveWindowId(remaining.length ? remaining[remaining.length - 1].id : null)
    }
  }

  const handleRestoreWindow = (windowId) => {
    if (windowId === 'settings') {
      setSettingsMinimized(false)
      setShowSystemSettings(true)
      bringToFront('settings')
      return
    }
    setOpenWindows((windows) =>
      windows.map((win) => (win.id === windowId ? { ...win, minimized: false } : win))
    )
    bringToFront(windowId)
  }

  const handleFolderDragEnd = (folderId, newX, newY, clientX, clientY) => {
    setTrashHot(false)
    const trashEl = document.querySelector('[data-dock-id="trash"]')
    if (trashEl) {
      const rect = trashEl.getBoundingClientRect()
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        setTrashedIds((ids) => (ids.includes(folderId) ? ids : [...ids, folderId]))
        setSelectedFolder(null)
        setOpenWindows((windows) => windows.filter((w) => w.folder.id !== folderId))
        return
      }
    }

    if (window.innerWidth > 1024) {
      const clamped = clampPosition(newX, newY)
      setCustomPositions((prev) => ({
        ...prev,
        [folderId]: clamped,
      }))
    }
  }

  const handleOpenSystemSettings = () => {
    setShowSystemSettings(true)
    setSettingsMinimized(false)
    bringToFront('settings')
  }

  const handleCloseSystemSettings = () => {
    setShowSystemSettings(false)
    setSettingsMinimized(false)
    if (activeWindowId === 'settings') {
      const remaining = openWindows.filter((w) => !w.minimized)
      setActiveWindowId(remaining.length ? remaining[remaining.length - 1].id : null)
    }
  }

  const handleOpenSpotlightItem = (item) => {
    if (item.type === 'folder') {
      openFolderWindow(item)
      return
    }
    const parent = item.parent ? getFolderById(item.parent) : desktopFolder
    if (parent) openFolderWindow(parent)
  }

  const activeWindow = openWindows.find((w) => w.id === activeWindowId)
  const activeAppName =
    activeWindowId === 'settings'
      ? 'System Settings'
      : activeWindow
        ? 'Finder'
        : 'Finder'

  const minimizedWindows = [
    ...openWindows
      .filter((w) => w.minimized)
      .map((w) => ({ id: w.id, title: w.folder.name })),
    ...(showSystemSettings && settingsMinimized
      ? [{ id: 'settings', title: 'System Settings' }]
      : []),
  ]

  useEffect(() => {
    if (!active) return undefined

    const handleKey = (e) => {
      const meta = e.metaKey || e.ctrlKey
      if (meta && e.code === 'Space') {
        e.preventDefault()
        setSpotlightOpen((open) => !open)
        return
      }
      if (e.key === 'Escape') {
        setSpotlightOpen(false)
        setContextMenu(null)
        return
      }
      if (meta && e.key.toLowerCase() === 'w') {
        e.preventDefault()
        if (activeWindowId === 'settings') handleCloseSystemSettings()
        else if (typeof activeWindowId === 'number') handleCloseWindow(activeWindowId)
        return
      }
      if (meta && e.key.toLowerCase() === 'm') {
        e.preventDefault()
        if (activeWindowId === 'settings') {
          setSettingsMinimized(true)
          setActiveWindowId(null)
        } else if (typeof activeWindowId === 'number') {
          handleMinimizeWindow(activeWindowId)
        }
        return
      }
      if (meta && e.key.toLowerCase() === 'n') {
        e.preventDefault()
        openFolderWindow(desktopFolder)
        return
      }
      if (e.key === 'Enter' && selectedFolder && !activeWindowId) {
        const folder = visibleRootFolders.find((f) => f.id === selectedFolder)
        if (folder) openFolderWindow(folder)
      }
    }

    const handleMouseMove = (e) => {
      const trashEl = document.querySelector('[data-dock-id="trash"]')
      if (!trashEl) return
      const rect = trashEl.getBoundingClientRect()
      const over =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      setTrashHot(over && e.buttons === 1)
    }

    document.addEventListener('keydown', handleKey)
    document.addEventListener('mousemove', handleMouseMove)
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('mousemove', handleMouseMove)
    }
  }, [active, activeWindowId, selectedFolder, visibleRootFolders, openWindows, showSystemSettings, settingsMinimized])

  const openContextMenu = (e, items) => {
    e.preventDefault()
    setContextMenu({ x: e.clientX, y: e.clientY, items })
  }

  return (
    <div
      className={`screen desktop ${active ? 'active' : ''}`}
      data-appearance={appearance}
      data-wallpaper={wallpaper}
      onMouseDown={(e) => {
        if (e.target.classList.contains('desktop') || e.target.classList.contains('desktop-area')) {
          setSelectedFolder(null)
          setActiveWindowId(null)
        }
      }}
      onContextMenu={(e) => {
        if (e.target.classList.contains('desktop') || e.target.classList.contains('desktop-area')) {
          openContextMenu(e, [
            { id: 'finder', label: 'New Finder Window', onClick: () => openFolderWindow(desktopFolder) },
            { id: 'wallpaper', label: 'Change Desktop Background...', onClick: handleOpenSystemSettings },
          ])
        }
      }}
    >
      <MenuBar
        appearance={appearance}
        activeAppName={activeAppName}
        hasActiveWindow={Boolean(activeWindowId)}
        onOpenSystemSettings={handleOpenSystemSettings}
        onLogOut={onLogOut}
        onOpenFinder={() => openFolderWindow(desktopFolder)}
        onCloseActiveWindow={() => {
          if (activeWindowId === 'settings') handleCloseSystemSettings()
          else if (typeof activeWindowId === 'number') handleCloseWindow(activeWindowId)
        }}
        onMinimizeActiveWindow={() => {
          if (activeWindowId === 'settings') {
            setSettingsMinimized(true)
            setActiveWindowId(null)
          } else if (typeof activeWindowId === 'number') {
            handleMinimizeWindow(activeWindowId)
          }
        }}
        onZoomActiveWindow={() => {
          const el = document.querySelector('.folder-window.active .window-control.maximize')
          if (el) el.click()
        }}
        onOpenSpotlight={() => setSpotlightOpen(true)}
        onSetView={(view) => setRequestedView(view)}
      />

      <div className="desktop-area">
        {folderPositions.map(folder => (
          <Folder
            key={folder.id}
            folder={folder}
            isSelected={selectedFolder === folder.id}
            onClick={() => handleFolderClick(folder.id)}
            onDoubleClick={() => handleFolderDoubleClick(folder)}
            onDragEnd={handleFolderDragEnd}
            onContextMenu={(e, item) =>
              openContextMenu(e, [
                { id: 'open', label: 'Open', onClick: () => openFolderWindow(item) },
                { divider: true },
                {
                  id: 'trash',
                  label: 'Move to Trash',
                  onClick: () => {
                    setTrashedIds((ids) => (ids.includes(item.id) ? ids : [...ids, item.id]))
                    setSelectedFolder(null)
                    setOpenWindows((windows) => windows.filter((w) => w.folder.id !== item.id))
                  },
                },
              ])
            }
          />
        ))}
      </div>

      <Dock
        finderRunning={openWindows.some((w) => !w.minimized) || openWindows.length > 0}
        trashRunning={openWindows.some((w) => w.folder.id === trashFolder.id)}
        trashFull={trashedIds.length > 0}
        trashHot={trashHot}
        minimizedWindows={minimizedWindows}
        onOpenFinder={() => openFolderWindow(desktopFolder)}
        onOpenTrash={() => openFolderWindow(trashFolder)}
        onRestoreWindow={handleRestoreWindow}
        onContextMenu={(e, item) => {
          if (item.id === 'finder') {
            openContextMenu(e, [
              { id: 'open', label: 'New Finder Window', onClick: () => openFolderWindow(desktopFolder) },
            ])
          } else if (item.id === 'trash') {
            openContextMenu(e, [
              { id: 'open', label: 'Open', onClick: () => openFolderWindow(trashFolder) },
              {
                id: 'empty',
                label: 'Empty Trash',
                disabled: trashedIds.length === 0,
                onClick: () => {
                  setDeletedIds((ids) => [...ids, ...trashedIds])
                  setTrashedIds([])
                  setOpenWindows((windows) => windows.filter((w) => w.folder.id !== trashFolder.id))
                },
              },
            ])
          }
        }}
      />

      {openWindows.map((win) => (
        <FolderWindow
          key={win.id}
          windowId={win.id}
          folder={win.folder}
          initialOffset={win.initialOffset}
          isActive={activeWindowId === win.id}
          zIndex={win.zIndex}
          minimized={win.minimized}
          onClose={() => handleCloseWindow(win.id)}
          onMinimize={() => handleMinimizeWindow(win.id)}
          onFocus={() => bringToFront(win.id)}
          appearance={appearance}
          trashedIds={trashedIds}
          deletedIds={deletedIds}
          onRestoreItem={(id) => setTrashedIds((ids) => ids.filter((itemId) => itemId !== id))}
          requestedView={activeWindowId === win.id ? requestedView : null}
          onViewApplied={() => setRequestedView(null)}
        />
      ))}

      {showSystemSettings && (
        <SystemSettings
          onClose={handleCloseSystemSettings}
          onMinimize={() => {
            setSettingsMinimized(true)
            setActiveWindowId(null)
          }}
          appearance={appearance}
          setAppearance={setAppearance}
          wallpaper={wallpaper}
          setWallpaper={setWallpaper}
          isActive={activeWindowId === 'settings'}
          zIndex={settingsZIndex}
          hidden={settingsMinimized}
          onFocus={() => bringToFront('settings')}
        />
      )}

      <Spotlight
        open={spotlightOpen}
        appearance={appearance}
        onClose={() => setSpotlightOpen(false)}
        onOpenItem={handleOpenSpotlightItem}
      />

      {contextMenu && (
        <ContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          items={contextMenu.items}
          onClose={() => setContextMenu(null)}
        />
      )}
    </div>
  )
}

export default Desktop
