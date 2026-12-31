import {
  FinderDockIcon,
  MessagesDockIcon,
  PhotosDockIcon,
  SafariDockIcon,
  TerminalDockIcon,
  TrashDockIcon,
} from './MacIcons';
import './Dock.css';

function Dock({
  onOpenFinder,
  onOpenTrash,
  onOpenPhotos,
  onOpenMessages,
  onOpenTerminal,
  onRestoreWindow,
  onContextMenu,
  finderRunning = false,
  photosRunning = false,
  messagesRunning = false,
  terminalRunning = false,
  trashRunning = false,
  trashFull = false,
  minimizedWindows = [],
  trashHot = false,
}) {
  const dockItems = [
    {
      id: 'finder',
      label: 'Finder',
      running: finderRunning,
      onClick: onOpenFinder,
      icon: <FinderDockIcon />,
    },
    {
      id: 'safari',
      label: 'Safari',
      icon: <SafariDockIcon />,
    },
    {
      id: 'photos',
      label: 'Photos',
      running: photosRunning,
      onClick: onOpenPhotos,
      icon: <PhotosDockIcon />,
    },
    {
      id: 'messages',
      label: 'Messages',
      running: messagesRunning,
      onClick: onOpenMessages,
      icon: <MessagesDockIcon />,
    },
    {
      id: 'terminal',
      label: 'Terminal',
      running: terminalRunning,
      onClick: onOpenTerminal,
      icon: <TerminalDockIcon />,
    },
  ];

  return (
    <div className="dock">
      <div className="dock-container">
        {dockItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`dock-item ${item.running ? 'running' : ''}`}
            data-dock-id={item.id}
            title={item.label}
            aria-label={item.label}
            onClick={item.onClick}
            onContextMenu={(e) => {
              e.preventDefault();
              if (onContextMenu) onContextMenu(e, item);
            }}
          >
            {item.icon}
            {item.running && <span className="dock-dot" />}
          </button>
        ))}

        {minimizedWindows.length > 0 && <div className="dock-divider" />}

        {minimizedWindows.map((win) => (
          <button
            key={`min-${win.id}`}
            type="button"
            className="dock-item dock-minimized running"
            title={win.title}
            aria-label={win.title}
            onClick={() => onRestoreWindow && onRestoreWindow(win.id)}
          >
            <span className="dock-minimized-label">{win.title.slice(0, 1)}</span>
            <span className="dock-dot" />
          </button>
        ))}

        <div className="dock-divider" />

        <button
          type="button"
          className={`dock-item ${trashRunning ? 'running' : ''} ${trashHot ? 'trash-hot' : ''}`}
          data-dock-id="trash"
          title="Trash"
          aria-label="Trash"
          onClick={onOpenTrash}
          onContextMenu={(e) => {
            e.preventDefault();
            if (onContextMenu) onContextMenu(e, { id: 'trash', label: 'Trash' });
          }}
        >
          <TrashDockIcon full={trashFull} />
          {trashRunning && <span className="dock-dot" />}
        </button>
      </div>
    </div>
  );
}

export default Dock;
