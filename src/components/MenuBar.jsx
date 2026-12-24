import { useState, useEffect, useRef } from 'react';
import './MenuBar.css';

function MenuBar({
  appearance = 'dark',
  activeAppName = 'Finder',
  hasActiveWindow = false,
  onOpenSystemSettings,
  onLogOut,
  onOpenFinder,
  onCloseActiveWindow,
  onMinimizeActiveWindow,
  onZoomActiveWindow,
  onOpenSpotlight,
  onSetView,
}) {
  const [currentTime, setCurrentTime] = useState('');
  const [openMenu, setOpenMenu] = useState(null);
  const barRef = useRef(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeString = now.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
      });
      const dateString = now.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      });
      setCurrentTime(`${dateString} ${timeString}`);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (openMenu && !e.target.closest('.menu-bar')) {
        setOpenMenu(null);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [openMenu]);

  const toggleMenu = (id) => {
    setOpenMenu((current) => (current === id ? null : id));
  };

  const run = (fn) => {
    setOpenMenu(null);
    if (fn) fn();
  };

  const menus = {
    apple: [
      { label: 'About This Portfolio', disabled: true },
      { divider: true },
      { label: 'System Settings...', onClick: onOpenSystemSettings },
      { divider: true },
      { label: 'Log Out...', onClick: onLogOut },
    ],
    app: [
      { label: `About ${activeAppName}`, disabled: true },
      { divider: true },
      { label: 'Hide', disabled: !hasActiveWindow, onClick: onMinimizeActiveWindow },
    ],
    file: [
      { label: 'New Finder Window', onClick: onOpenFinder },
      { divider: true },
      { label: 'Close Window', disabled: !hasActiveWindow, onClick: onCloseActiveWindow },
    ],
    edit: [
      { label: 'Undo', disabled: true },
      { label: 'Redo', disabled: true },
    ],
    view: [
      { label: 'as Icons', onClick: () => onSetView && onSetView('icon') },
      { label: 'as List', onClick: () => onSetView && onSetView('list') },
      { label: 'as Columns', onClick: () => onSetView && onSetView('column') },
      { label: 'as Gallery', onClick: () => onSetView && onSetView('gallery') },
      { divider: true },
      { label: 'Enter Full Screen', disabled: !hasActiveWindow, onClick: onZoomActiveWindow },
    ],
  };

  const renderDropdown = (id) =>
    openMenu === id && (
      <div className="apple-menu-dropdown" onClick={(e) => e.stopPropagation()}>
        {menus[id].map((item, index) =>
          item.divider ? (
            <div key={`d-${index}`} className="menu-dropdown-divider" />
          ) : (
            <div
              key={item.label}
              className={`menu-dropdown-item ${item.disabled ? 'disabled' : ''}`}
              onClick={() => {
                if (!item.disabled) run(item.onClick);
              }}
            >
              <span>{item.label}</span>
            </div>
          )
        )}
      </div>
    );

  return (
    <div
      ref={barRef}
      className={`menu-bar menu-bar-${appearance}`}
      data-appearance={appearance}
    >
      <div className="menu-left">
        <div
          className={`apple-menu ${openMenu === 'apple' ? 'open' : ''}`}
          onClick={() => toggleMenu('apple')}
          onMouseEnter={() => openMenu && setOpenMenu('apple')}
        >
          <svg width="14" height="17" viewBox="0 0 814 1000" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57-155.5-127C46.7 790.7 0 663 0 541.8c0-194.4 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8 1.3 15.6 1.9 18.1 3.2.6 8.4 1.3 13.6 1.3 45.4 0 102.5-30.4 135.5-71.3z"
              fill="currentColor"
            />
          </svg>
          {renderDropdown('apple')}
        </div>
        <div
          className={`menu-item menu-item-app ${openMenu === 'app' ? 'open' : ''}`}
          onClick={() => toggleMenu('app')}
          onMouseEnter={() => openMenu && setOpenMenu('app')}
        >
          {activeAppName}
          {renderDropdown('app')}
        </div>
        <div
          className={`menu-item ${openMenu === 'file' ? 'open' : ''}`}
          onClick={() => toggleMenu('file')}
          onMouseEnter={() => openMenu && setOpenMenu('file')}
        >
          File
          {renderDropdown('file')}
        </div>
        <div
          className={`menu-item ${openMenu === 'edit' ? 'open' : ''}`}
          onClick={() => toggleMenu('edit')}
          onMouseEnter={() => openMenu && setOpenMenu('edit')}
        >
          Edit
          {renderDropdown('edit')}
        </div>
        <div
          className={`menu-item ${openMenu === 'view' ? 'open' : ''}`}
          onClick={() => toggleMenu('view')}
          onMouseEnter={() => openMenu && setOpenMenu('view')}
        >
          View
          {renderDropdown('view')}
        </div>
      </div>
      <div className="menu-right">
        <div className="menu-icon" title="Control Center">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div
          className="menu-icon"
          title="Spotlight"
          onClick={() => onOpenSpotlight && onOpenSpotlight()}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
            <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="menu-icon" title="Notifications">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <div className="menu-item">{currentTime}</div>
      </div>
    </div>
  );
}

export default MenuBar;
