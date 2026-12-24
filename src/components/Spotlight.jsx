import { useEffect, useMemo, useRef, useState } from 'react';
import { searchItems } from '../data/folders';
import './Spotlight.css';

function Spotlight({ open, onClose, onOpenItem, appearance = 'dark' }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const results = useMemo(() => searchItems(query).slice(0, 8), [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  const openResult = (item) => {
    if (!item) return;
    onOpenItem(item);
    onClose();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      openResult(results[activeIndex]);
    }
  };

  return (
    <div className="spotlight-overlay" onMouseDown={onClose}>
      <div
        className={`spotlight spotlight-${appearance}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <input
          ref={inputRef}
          className="spotlight-input"
          value={query}
          placeholder="Spotlight Search"
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        {query.trim() && (
          <div className="spotlight-results">
            {results.length === 0 ? (
              <div className="spotlight-empty">No results</div>
            ) : (
              results.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  className={`spotlight-result ${index === activeIndex ? 'active' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => openResult(item)}
                >
                  <span className="spotlight-result-name">{item.name}</span>
                  <span className="spotlight-result-kind">
                    {item.type === 'folder' ? 'Folder' : 'Document'}
                  </span>
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default Spotlight;
