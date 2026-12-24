import { useEffect } from 'react';
import './ContextMenu.css';

function ContextMenu({ x, y, items, onClose }) {
  useEffect(() => {
    const handlePointer = (e) => {
      if (!e.target.closest('.context-menu')) {
        onClose();
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('mousedown', handlePointer);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handlePointer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const left = Math.min(x, window.innerWidth - 220);
  const top = Math.min(y, window.innerHeight - items.length * 28 - 16);

  return (
    <div
      className="context-menu"
      style={{ left: `${Math.max(8, left)}px`, top: `${Math.max(28, top)}px` }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {items.map((item, index) =>
        item.divider ? (
          <div key={`divider-${index}`} className="context-menu-divider" />
        ) : (
          <button
            key={item.id || item.label}
            type="button"
            className="context-menu-item"
            disabled={item.disabled}
            onClick={() => {
              if (!item.disabled && item.onClick) item.onClick();
              onClose();
            }}
          >
            {item.label}
          </button>
        )
      )}
    </div>
  );
}

export default ContextMenu;
