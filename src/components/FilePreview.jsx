import { useEffect, useMemo } from 'react';
import { isMarkdownFile, renderMarkdown } from '../utils/markdown';
import './FilePreview.css';

function getImageGlobKey(contentPath) {
  if (!contentPath || typeof contentPath !== 'string') return null;
  const withoutSrc = contentPath.replace(/^\/src\//, '');
  return withoutSrc ? `../${withoutSrc}` : null;
}

const imageModules = import.meta.glob('../data/projects/**/*.{jpeg,jpg,png,gif,webp}', {
  eager: true,
  import: 'default',
});

function getImageUrl(contentPath) {
  const key = getImageGlobKey(contentPath);
  if (!key) return null;
  const mod = imageModules[key];
  return mod ?? null;
}

const TEXT_EXT = new Set(['.txt']);
const MARKDOWN_EXT = new Set(['.md', '.markdown']);
const IMAGE_EXT = new Set(['.jpeg', '.jpg', '.png', '.gif', '.webp']);
const PDF_EXT = new Set(['.pdf']);

function getPublicUrl(contentPath) {
  if (!contentPath || typeof contentPath !== 'string') return null;
  if (/^https?:\/\//.test(contentPath) || contentPath.startsWith('blob:')) {
    return contentPath;
  }
  const base = import.meta.env.BASE_URL || '/';
  return `${base}${contentPath.replace(/^\//, '')}`;
}

function getExtension(name) {
  const i = name.lastIndexOf('.');
  return i >= 0 ? name.slice(i).toLowerCase() : '';
}

function FilePreview({ file, appearance = 'dark', onClose }) {
  const ext = useMemo(() => getExtension(file?.name ?? ''), [file?.name]);
  const isMarkdown = MARKDOWN_EXT.has(ext) || isMarkdownFile(file?.name);
  const isText = TEXT_EXT.has(ext);
  const isImage = IMAGE_EXT.has(ext);
  const isPdf = PDF_EXT.has(ext);
  const imageUrl = useMemo(
    () => (isImage && file?.content ? getImageUrl(file.content) : null),
    [isImage, file?.content]
  );
  const pdfUrl = useMemo(
    () => (isPdf && file?.content ? getPublicUrl(file.content) : null),
    [isPdf, file?.content]
  );
  const markdownHtml = useMemo(
    () => (isMarkdown ? renderMarkdown(file?.content ?? '') : ''),
    [isMarkdown, file?.content]
  );

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape' || e.key === ' ') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  if (!file) return null;

  return (
    <div
      className={`file-preview-overlay file-preview-${appearance} ${isImage ? 'file-preview-is-image' : ''} ${isPdf ? 'file-preview-is-pdf' : ''} ${isMarkdown ? 'file-preview-is-markdown' : ''}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="file-preview-window"
        onClick={(e) => e.stopPropagation()}>
        <div className="file-preview-titlebar">
          <div className="file-preview-controls">
            <button type="button" className="window-control close" onClick={onClose} aria-label="Close" />
            <span className="window-control minimize" aria-hidden="true" />
            <span className="window-control maximize" aria-hidden="true" />
          </div>
          <span className="file-preview-title">{file.name}</span>
        </div>
        <div className="file-preview-body">
          {isMarkdown && (
            <article
              className="file-preview-markdown"
              dangerouslySetInnerHTML={{ __html: markdownHtml }}
            />
          )}
          {isText && (
            <div className="file-preview-text-editor">
              <pre className="file-preview-text-content">
                {file.content ?? ''}
              </pre>
            </div>
          )}
          {isImage && (
            <div className="file-preview-image-wrap">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  alt={file.name}
                  className="file-preview-image"
                />
              ) : (
                <div className="file-preview-image-placeholder">
                  Unable to load image
                </div>
              )}
            </div>
          )}
          {isPdf && (
            <div className="file-preview-pdf-wrap">
              {pdfUrl ? (
                <iframe
                  title={file.name}
                  src={pdfUrl}
                  className="file-preview-pdf"
                />
              ) : (
                <div className="file-preview-unsupported">
                  <p>Unable to load PDF.</p>
                  <p className="file-preview-filename">{file.name}</p>
                </div>
              )}
            </div>
          )}
          {!isMarkdown && !isText && !isImage && !isPdf && (
            <div className="file-preview-unsupported">
              <p>Preview not available for this file type.</p>
              <p className="file-preview-filename">{file.name}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FilePreview;
export { getImageUrl };
