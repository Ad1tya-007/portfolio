import './Dock.css';

function Dock({
  onOpenFinder,
  onOpenTrash,
  onRestoreWindow,
  onContextMenu,
  finderRunning = false,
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
      icon: (
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M464 128H272l-64-64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V176c0-26.51-21.49-48-48-48z"
            fill="currentColor"
          />
        </svg>
      ),
    },
    {
      id: 'safari',
      label: 'Safari',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
          <path d="M12 6L8 16L12 12L16 8L12 6Z" fill="currentColor" />
        </svg>
      ),
    },
    {
      id: 'photos',
      label: 'Photos',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
          <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
          <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      id: 'terminal',
      label: 'Terminal',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="2" />
          <path d="M6 9l4 4-4 4M12 17h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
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
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            {trashFull ? (
              <path
                d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14zM10 11v6M14 11v6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : (
              <path
                d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}
          </svg>
          {trashRunning && <span className="dock-dot" />}
        </button>
      </div>
    </div>
  );
}

export default Dock;
