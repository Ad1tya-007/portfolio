import { useState, useRef, useEffect, useMemo } from 'react';
import {
  DESKTOP_ID,
  TRASH_ID,
  getChildrenOfFolder,
  getFolderById,
  getPathSegments,
  getRootFolders,
} from '../data/folders';
import FilePreview, { getImageUrl } from './FilePreview';
import './FolderWindow.css';

const MENU_BAR_HEIGHT = 24;
const DOCK_RESERVE = 88;
const MIN_WIDTH = 400;
const MIN_HEIGHT = 300;

function getCenteredFrame(offset = 0) {
  const width = Math.min(window.innerWidth * 0.8, 1200);
  const height = Math.min(window.innerHeight * 0.8, 800);
  return {
    width,
    height,
    x: Math.max(16, (window.innerWidth - width) / 2 + offset),
    y: Math.max(MENU_BAR_HEIGHT + 16, (window.innerHeight - height) / 2 + offset),
  };
}

function FolderWindow({
  windowId,
  folder,
  initialOffset = 0,
  isActive,
  zIndex = 1001,
  minimized = false,
  onClose,
  onMinimize,
  onFocus,
  appearance = 'dark',
  trashedIds = [],
  deletedIds = [],
  onRestoreItem,
  requestedView,
  onViewApplied,
}) {
  const initialFrame = useMemo(() => getCenteredFrame(initialOffset), [initialOffset]);
  const [isMaximized, setIsMaximized] = useState(false);
  const [currentView, setCurrentView] = useState('icon');
  const [currentFolderId, setCurrentFolderId] = useState(folder.id);
  const [navigationHistory, setNavigationHistory] = useState([folder.id]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [columnPath, setColumnPath] = useState([]);

  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: initialFrame.x, y: initialFrame.y });
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [snapToTop, setSnapToTop] = useState(false);
  const snapToTopRef = useRef(false);

  const [isResizing, setIsResizing] = useState(false);
  const [windowSize, setWindowSize] = useState({
    width: initialFrame.width,
    height: initialFrame.height,
  });
  const [resizeStart, setResizeStart] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    left: 0,
    top: 0,
    edge: 'se',
  });

  const [isResizingSidebar, setIsResizingSidebar] = useState(false);
  const [sidebarWidth, setSidebarWidth] = useState(180);
  const [openFile, setOpenFile] = useState(null);

  const windowRef = useRef(null);
  const titlebarRef = useRef(null);
  const snapThreshold = 28;

  useEffect(() => {
    if (requestedView) {
      setCurrentView(requestedView);
      if (onViewApplied) onViewApplied();
    }
  }, [requestedView, onViewApplied]);

  const handleMaximize = () => {
    setIsMaximized((value) => !value);
    setSnapToTop(false);
    snapToTopRef.current = false;
  };

  const handleMouseDown = (e) => {
    onFocus();
    if (window.innerWidth <= 1024) return;

    if (
      e.target === titlebarRef.current ||
      titlebarRef.current?.contains(e.target)
    ) {
      if (e.target.closest('.window-controls')) return;

      if (isMaximized) {
        setIsMaximized(false);
        const newX = e.clientX - windowSize.width / 2;
        setPosition({ x: newX, y: MENU_BAR_HEIGHT });
        setDragOffset({
          x: windowSize.width / 2,
          y: e.clientY - MENU_BAR_HEIGHT,
        });
      } else {
        const rect = windowRef.current.getBoundingClientRect();
        setDragOffset({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }

      setIsDragging(true);
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging) {
      const newX = e.clientX - dragOffset.x;
      const newY = e.clientY - dragOffset.y;
      const nearTop = newY <= snapThreshold;
      snapToTopRef.current = nearTop;
      setSnapToTop(nearTop);

      const maxX = window.innerWidth - 200;
      const maxY = window.innerHeight - 100;

      setPosition({
        x: Math.max(-windowSize.width + 200, Math.min(maxX, newX)),
        y: Math.max(MENU_BAR_HEIGHT, Math.min(maxY, newY)),
      });
    }

    if (isResizing) {
      const deltaX = e.clientX - resizeStart.x;
      const deltaY = e.clientY - resizeStart.y;
      let nextWidth = resizeStart.width;
      let nextHeight = resizeStart.height;
      let nextLeft = resizeStart.left;
      let nextTop = resizeStart.top;
      const edge = resizeStart.edge;

      if (edge.includes('e')) nextWidth = resizeStart.width + deltaX;
      if (edge.includes('s')) nextHeight = resizeStart.height + deltaY;
      if (edge.includes('w')) {
        nextWidth = resizeStart.width - deltaX;
        nextLeft = resizeStart.left + deltaX;
      }
      if (edge.includes('n')) {
        nextHeight = resizeStart.height - deltaY;
        nextTop = resizeStart.top + deltaY;
      }

      if (nextWidth < MIN_WIDTH) {
        if (edge.includes('w')) nextLeft -= MIN_WIDTH - nextWidth;
        nextWidth = MIN_WIDTH;
      }
      if (nextHeight < MIN_HEIGHT) {
        if (edge.includes('n')) nextTop -= MIN_HEIGHT - nextHeight;
        nextHeight = MIN_HEIGHT;
      }

      nextWidth = Math.min(nextWidth, window.innerWidth);
      nextHeight = Math.min(nextHeight, window.innerHeight - MENU_BAR_HEIGHT);
      nextTop = Math.max(MENU_BAR_HEIGHT, nextTop);

      setWindowSize({ width: nextWidth, height: nextHeight });
      setPosition({ x: nextLeft, y: nextTop });
    }

    if (isResizingSidebar) {
      const rect = windowRef.current.getBoundingClientRect();
      const newWidth = Math.max(120, Math.min(300, e.clientX - rect.left));
      setSidebarWidth(newWidth);
    }
  };

  const handleMouseUp = () => {
    if (isDragging && snapToTopRef.current) {
      setIsMaximized(true);
    }
    snapToTopRef.current = false;
    setSnapToTop(false);
    setIsDragging(false);
    setIsResizing(false);
    setIsResizingSidebar(false);
  };

  useEffect(() => {
    if (isDragging || isResizing || isResizingSidebar) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, isResizing, isResizingSidebar, dragOffset, resizeStart, windowSize, position]);

  const handleResizeStart = (e, edge) => {
    if (isMaximized) return;
    if (window.innerWidth <= 1024) return;
    e.preventDefault();
    e.stopPropagation();
    onFocus();
    const rect = windowRef.current.getBoundingClientRect();
    setPosition({ x: rect.left, y: rect.top });
    setWindowSize({ width: rect.width, height: rect.height });
    setIsResizing(true);
    setResizeStart({
      x: e.clientX,
      y: e.clientY,
      width: rect.width,
      height: rect.height,
      left: rect.left,
      top: rect.top,
      edge,
    });
  };

  const handleSidebarResizeStart = (e) => {
    if (window.innerWidth <= 1024) return;
    e.preventDefault();
    setIsResizingSidebar(true);
  };

  const getWindowStyle = () => {
    const baseStyle = { zIndex };

    if (minimized) {
      return { ...baseStyle, display: 'none' };
    }

    if (isMaximized) {
      return {
        ...baseStyle,
        width: '100vw',
        height: `calc(100vh - ${MENU_BAR_HEIGHT}px - ${DOCK_RESERVE}px)`,
        top: `${MENU_BAR_HEIGHT}px`,
        left: '0',
        transform: 'none',
        borderRadius: '0',
      };
    }

    return {
      ...baseStyle,
      width: `${windowSize.width}px`,
      height: `${windowSize.height}px`,
      top: `${position.y}px`,
      left: `${position.x}px`,
      transform: 'none',
    };
  };

  const currentFolder = getFolderById(currentFolderId);
  const contents = useMemo(() => {
    if (currentFolderId === TRASH_ID) {
      return getRootFolders().filter((item) => trashedIds.includes(item.id));
    }
    if (currentFolderId === DESKTOP_ID) {
      return getRootFolders().filter(
        (item) => !trashedIds.includes(item.id) && !deletedIds.includes(item.id)
      );
    }
    return getChildrenOfFolder(currentFolderId);
  }, [currentFolderId, trashedIds]);

  const pathSegments = getPathSegments(currentFolderId);
  const selectedItem = contents.find((item) => item.id === selectedItemId) || null;

  const navigateToFolder = (folderId) => {
    setCurrentFolderId(folderId);
    setSelectedItemId(null);
    setColumnPath([]);
    const newHistory = navigationHistory.slice(0, historyIndex + 1);
    newHistory.push(folderId);
    setNavigationHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const navigateBack = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      setCurrentFolderId(navigationHistory[newIndex]);
      setSelectedItemId(null);
    }
  };

  const navigateForward = () => {
    if (historyIndex < navigationHistory.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      setCurrentFolderId(navigationHistory[newIndex]);
      setSelectedItemId(null);
    }
  };

  const openItem = (item) => {
    if (!item) return;
    if (item.type === 'folder') {
      navigateToFolder(item.id);
    } else {
      setOpenFile(item);
    }
  };

  const handleItemClick = (item) => {
    setSelectedItemId(item.id);
    if (currentView === 'column' && item.type === 'folder') {
      setColumnPath((prev) => {
        const existing = prev.findIndex((id) => id === item.id);
        if (existing >= 0) return prev.slice(0, existing + 1);
        return [...prev, item.id];
      });
    }
  };

  const handleItemDoubleClick = (item) => {
    openItem(item);
  };

  useEffect(() => {
    if (!isActive || minimized) return undefined;

    const handleKey = (e) => {
      if (openFile) return;
      if (e.target.closest('input, textarea')) return;

      if (e.key === 'Enter' && selectedItem) {
        e.preventDefault();
        openItem(selectedItem);
      } else if (e.key === 'Escape') {
        setSelectedItemId(null);
      } else if ((e.metaKey || e.ctrlKey) && e.key === '[') {
        e.preventDefault();
        navigateBack();
      } else if ((e.metaKey || e.ctrlKey) && e.key === ']') {
        e.preventDefault();
        navigateForward();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const index = contents.findIndex((item) => item.id === selectedItemId);
        const next = contents[Math.min(contents.length - 1, Math.max(0, index + 1))];
        if (next) setSelectedItemId(next.id);
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const index = contents.findIndex((item) => item.id === selectedItemId);
        const next = contents[Math.max(0, (index < 0 ? 0 : index) - 1)];
        if (next) setSelectedItemId(next.id);
      }
    };

    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [isActive, minimized, openFile, selectedItem, selectedItemId, contents, historyIndex, navigationHistory]);

  const sidebarItems = [
    { id: 'desktop', label: 'Desktop', folderId: DESKTOP_ID },
    { id: 'about', label: 'About Me', folderId: 1 },
    { id: 'projects', label: 'Projects', folderId: 2 },
    { id: 'skills', label: 'Skills', folderId: 3 },
    { id: 'experience', label: 'Experience', folderId: 4 },
    { id: 'education', label: 'Education', folderId: 6 },
    { id: 'contact', label: 'Contact', folderId: 5 },
    { id: 'trash', label: 'Trash', folderId: TRASH_ID },
  ];

  const isSidebarActive = (folderId) => {
    if (folderId === DESKTOP_ID) return currentFolderId === DESKTOP_ID;
    if (folderId === TRASH_ID) return currentFolderId === TRASH_ID;
    return currentFolderId === folderId || pathSegments.some((segment) => segment.id === folderId);
  };

  const columnFolders = [currentFolderId, ...columnPath];

  return (
    <>
      {snapToTop && !minimized && <div className="snap-indicator" />}

      {openFile && (
        <FilePreview
          file={openFile}
          appearance={appearance}
          onClose={() => setOpenFile(null)}
        />
      )}

      <div
        ref={windowRef}
        className={`folder-window folder-window-${appearance} ${isMaximized ? 'maximized' : ''} ${
          isDragging ? 'dragging' : ''
        } ${isResizing ? 'resizing' : ''} ${isActive ? 'active' : ''}`}
        style={getWindowStyle()}
        onMouseDown={onFocus}
        data-appearance={appearance}
        data-window-id={windowId}
      >
        <div
          ref={titlebarRef}
          className="window-titlebar"
          onMouseDown={handleMouseDown}
          onDoubleClick={(e) => {
            if (!e.target.closest('.window-controls')) handleMaximize();
          }}
        >
          <div className="window-controls">
            <button type="button" className="window-control close" onClick={onClose} aria-label="Close" />
            <button type="button" className="window-control minimize" onClick={onMinimize} aria-label="Minimize" />
            <button type="button" className="window-control maximize" onClick={handleMaximize} aria-label="Zoom" />
          </div>
          <div className="window-title">
            {currentFolder?.name || folder.name}
          </div>
        </div>
        <div className="window-toolbar">
          <div className="toolbar-buttons">
            <button
              className="toolbar-btn"
              onClick={navigateBack}
              disabled={historyIndex === 0}
            >
              ←
            </button>
            <button
              className="toolbar-btn"
              onClick={navigateForward}
              disabled={historyIndex === navigationHistory.length - 1}
            >
              →
            </button>
          </div>
          <div className="toolbar-center">
            {pathSegments.map((segment, index) => (
              <span key={segment.id}>
                {index > 0 && <span className="path-sep"> › </span>}
                <button
                  type="button"
                  className="path-segment"
                  onClick={() => navigateToFolder(segment.id)}
                >
                  {segment.name}
                </button>
              </span>
            ))}
          </div>
          <div className="toolbar-right">
            <button
              className={`view-btn ${currentView === 'icon' ? 'active' : ''}`}
              onClick={() => setCurrentView('icon')}
              title="Icon view"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
            <button
              className={`view-btn ${currentView === 'list' ? 'active' : ''}`}
              onClick={() => setCurrentView('list')}
              title="List view"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <line x1="4" y1="6" x2="20" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="4" y1="12" x2="20" y2="12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <line x1="4" y1="18" x2="20" y2="18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            <button
              className={`view-btn ${currentView === 'column' ? 'active' : ''}`}
              onClick={() => setCurrentView('column')}
              title="Column view"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="7" height="18" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="3" width="7" height="18" rx="1" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
            <button
              className={`view-btn ${currentView === 'gallery' ? 'active' : ''}`}
              onClick={() => setCurrentView('gallery')}
              title="Gallery view"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <rect x="3" y="3" width="18" height="18" rx="1" stroke="currentColor" strokeWidth="2" />
                <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          </div>
        </div>
        <div className="window-main">
          <div className="window-sidebar" style={{ width: `${sidebarWidth}px` }}>
            <div className="sidebar-section">
              <div className="sidebar-title">Favorites</div>
              {sidebarItems.map((item) => (
                <div
                  key={item.id}
                  className={`sidebar-item ${isSidebarActive(item.folderId) ? 'active' : ''}`}
                  onClick={() => navigateToFolder(item.folderId)}
                >
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
            <div
              className="sidebar-resize-handle"
              onMouseDown={handleSidebarResizeStart}
            />
          </div>
          <div
            className="window-content"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) setSelectedItemId(null);
            }}
          >
            {currentView === 'column' ? (
              <div className="column-view">
                {columnFolders.map((folderId, columnIndex) => {
                  const columnItems =
                    folderId === TRASH_ID
                      ? getRootFolders().filter((item) => trashedIds.includes(item.id))
                      : folderId === DESKTOP_ID
                        ? getRootFolders().filter(
                            (item) => !trashedIds.includes(item.id) && !deletedIds.includes(item.id)
                          )
                        : getChildrenOfFolder(folderId);
                  const selectedInColumn =
                    columnIndex < columnPath.length ? columnPath[columnIndex] : selectedItemId;
                  return (
                    <div key={`${folderId}-${columnIndex}`} className="column-pane">
                      {columnItems.map((item) => (
                        <ContentItem
                          key={item.id}
                          item={item}
                          view="list"
                          isSelected={selectedInColumn === item.id}
                          onClick={() => {
                            setSelectedItemId(item.id);
                            if (item.type === 'folder') {
                              setColumnPath((prev) => [...prev.slice(0, columnIndex), item.id]);
                            } else {
                              setColumnPath((prev) => prev.slice(0, columnIndex));
                            }
                          }}
                          onDoubleClick={() => handleItemDoubleClick(item)}
                        />
                      ))}
                    </div>
                  );
                })}
              </div>
            ) : currentView === 'gallery' ? (
              <div className="gallery-view">
                <div className="gallery-preview">
                  {selectedItem ? (
                    <GalleryPreview item={selectedItem} />
                  ) : (
                    <p>Select an item to preview</p>
                  )}
                </div>
                <div className="gallery-strip">
                  {contents.map((item) => (
                    <ContentItem
                      key={item.id}
                      item={item}
                      view="icon"
                      isSelected={selectedItemId === item.id}
                      onClick={() => handleItemClick(item)}
                      onDoubleClick={() => handleItemDoubleClick(item)}
                    />
                  ))}
                </div>
              </div>
            ) : contents.length > 0 ? (
              <>
                {currentView === 'list' && (
                  <div className="list-header">
                    <span>Name</span>
                    <span>Kind</span>
                  </div>
                )}
                <div className={`content-grid ${currentView}`}>
                  {contents.map((item) => (
                    <ContentItem
                      key={item.id}
                      item={item}
                      view={currentView}
                      isSelected={selectedItemId === item.id}
                      onClick={() => handleItemClick(item)}
                      onDoubleClick={() => handleItemDoubleClick(item)}
                    />
                  ))}
                </div>
                {currentFolderId === TRASH_ID && selectedItem && onRestoreItem && (
                  <button
                    type="button"
                    className="trash-restore"
                    onClick={() => onRestoreItem(selectedItem.id)}
                  >
                    Put Back
                  </button>
                )}
              </>
            ) : (
              <div className="placeholder-content">
                <p className="placeholder-icon">📄</p>
                <p>This folder is empty</p>
                <p className="placeholder-subtitle">
                  {currentFolderId === TRASH_ID ? 'Trash is empty' : 'Add content to get started'}
                </p>
              </div>
            )}
          </div>
        </div>

        {!isMaximized && (
          <>
            <div className="resize-handle resize-n" onMouseDown={(e) => handleResizeStart(e, 'n')} />
            <div className="resize-handle resize-s" onMouseDown={(e) => handleResizeStart(e, 's')} />
            <div className="resize-handle resize-e" onMouseDown={(e) => handleResizeStart(e, 'e')} />
            <div className="resize-handle resize-w" onMouseDown={(e) => handleResizeStart(e, 'w')} />
            <div className="resize-handle resize-ne" onMouseDown={(e) => handleResizeStart(e, 'ne')} />
            <div className="resize-handle resize-nw" onMouseDown={(e) => handleResizeStart(e, 'nw')} />
            <div className="resize-handle resize-se" onMouseDown={(e) => handleResizeStart(e, 'se')} />
            <div className="resize-handle resize-sw" onMouseDown={(e) => handleResizeStart(e, 'sw')} />
          </>
        )}
      </div>
    </>
  );
}

function GalleryPreview({ item }) {
  if (item.type === 'file' && item.icon === 'image' && item.content) {
    const url = getImageUrl(item.content);
    if (url) {
      return <img src={url} alt={item.name} className="gallery-image" />;
    }
  }

  return (
    <div className="gallery-fallback">
      <div className="item-name">{item.name}</div>
      {item.type === 'file' && item.content && (
        <pre className="gallery-text">{String(item.content).slice(0, 600)}</pre>
      )}
    </div>
  );
}

function ContentItem({ item, view, isSelected, onClick, onDoubleClick }) {
  const lastTapRef = useRef(0);
  const tapTimeoutRef = useRef(null);

  const handleTouchEnd = (e) => {
    const currentTime = new Date().getTime();
    const tapLength = currentTime - lastTapRef.current;

    if (tapTimeoutRef.current) {
      clearTimeout(tapTimeoutRef.current);
    }

    if (tapLength < 300 && tapLength > 0) {
      e.preventDefault();
      onDoubleClick();
      lastTapRef.current = 0;
    } else {
      tapTimeoutRef.current = setTimeout(() => {
        onClick();
        lastTapRef.current = 0;
      }, 300);
      lastTapRef.current = currentTime;
    }
  };

  const handleClick = (e) => {
    e.stopPropagation();
    if (e.detail > 1) return;
    onClick();
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation();
    onDoubleClick();
  };

  const getIcon = () => {
    if (item.type === 'folder') {
      return (
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M464 128H272l-64-64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V176c0-26.51-21.49-48-48-48z"
            fill="currentColor"
          />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 384 512" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M224 136V0H24C10.7 0 0 10.7 0 24v464c0 13.3 10.7 24 24 24h336c13.3 0 24-10.7 24-24V160H248c-13.2 0-24-10.8-24-24zm160-14.1v6.1H256V0h6.1c6.4 0 12.5 2.5 17 7l97.9 98c4.5 4.5 7 10.6 7 16.9z"
          fill="currentColor"
        />
      </svg>
    );
  };

  return (
    <div
      className={`content-item ${isSelected ? 'selected' : ''}`}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onTouchEnd={handleTouchEnd}
    >
      <div className="item-icon">{getIcon()}</div>
      <div className="item-name">{item.name}</div>
      {view === 'list' && (
        <div className="item-kind">{item.type === 'folder' ? 'Folder' : 'Document'}</div>
      )}
    </div>
  );
}

export default FolderWindow;
