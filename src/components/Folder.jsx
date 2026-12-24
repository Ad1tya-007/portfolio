import { useRef, useState, useEffect } from 'react';
import './Folder.css';

function Folder({
  folder,
  isSelected,
  onClick,
  onDoubleClick,
  onDragEnd,
  onContextMenu,
}) {
  const lastTapRef = useRef(0);
  const tapTimeoutRef = useRef(null);
  const dragStartRef = useRef(null);
  const didDragRef = useRef(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [position, setPosition] = useState({ x: folder.x, y: folder.y });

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

  useEffect(() => {
    setPosition({ x: folder.x, y: folder.y });
  }, [folder.x, folder.y]);

  const handleClick = (e) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (e.detail > 1) return;
    onClick();
  };

  const handleDoubleClick = () => {
    onDoubleClick();
  };

  const handleMouseDown = (e) => {
    if (e.button !== 0) return;
    if (window.innerWidth <= 1024) return;
    if (e.detail === 2) return;

    dragStartRef.current = { x: e.clientX, y: e.clientY };
    didDragRef.current = false;
    setDragOffset({
      x: e.clientX - position.x,
      y: e.clientY - position.y,
    });
  };

  const handleMouseMove = (e) => {
    if (!dragStartRef.current) return;

    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (!isDragging && Math.hypot(dx, dy) < 4) return;

    if (!isDragging) {
      setIsDragging(true);
      didDragRef.current = true;
    }

    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;
    const maxX = window.innerWidth - 100;
    const maxY = window.innerHeight - 120;

    setPosition({
      x: Math.max(0, Math.min(maxX, newX)),
      y: Math.max(24, Math.min(maxY, newY)),
    });
  };

  const handleMouseUp = (e) => {
    if (isDragging && onDragEnd) {
      onDragEnd(folder.id, position.x, position.y, e.clientX, e.clientY);
    }
    setIsDragging(false);
    dragStartRef.current = null;
  };

  useEffect(() => {
    const move = (e) => handleMouseMove(e);
    const up = (e) => handleMouseUp(e);
    document.addEventListener('mousemove', move);
    document.addEventListener('mouseup', up);
    return () => {
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseup', up);
    };
  });

  return (
    <div
      className={`folder ${isSelected ? 'selected' : ''} ${isDragging ? 'dragging' : ''}`}
      style={{
        position: 'absolute',
        left: `${position.x}px`,
        top: `${position.y}px`,
        cursor: window.innerWidth > 1024 ? (isDragging ? 'grabbing' : 'grab') : 'pointer',
      }}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onMouseDown={handleMouseDown}
      onTouchEnd={handleTouchEnd}
      onContextMenu={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick();
        if (onContextMenu) onContextMenu(e, folder);
      }}
    >
      <div className="folder-icon">
        <svg viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
          <path d="M464 128H272l-64-64H48C21.49 64 0 85.49 0 112v288c0 26.51 21.49 48 48 48h416c26.51 0 48-21.49 48-48V176c0-26.51-21.49-48-48-48z" fill="currentColor"/>
        </svg>
      </div>
      <div className="folder-name">{folder.name}</div>
    </div>
  );
}

export default Folder;
