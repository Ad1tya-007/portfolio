import { useMemo, useState } from 'react'
import AppWindow from './AppWindow'
import { getImageUrl } from './FilePreview'
import { getProjectScreenshots, getProjectsWithScreenshots } from '../data/photos'
import './PhotosApp.css'

function PhotosApp({
  appearance = 'dark',
  isActive,
  zIndex,
  minimized,
  initialOffset,
  onClose,
  onMinimize,
  onFocus,
}) {
  const photos = useMemo(() => getProjectScreenshots(), [])
  const groups = useMemo(() => getProjectsWithScreenshots(), [])
  const [selectedAlbum, setSelectedAlbum] = useState('library')
  const [openPhoto, setOpenPhoto] = useState(null)

  const visiblePhotos = useMemo(() => {
    if (selectedAlbum === 'library') return photos
    return photos.filter((photo) => String(photo.projectId) === String(selectedAlbum))
  }, [photos, selectedAlbum])

  const visibleGroups = useMemo(() => {
    if (selectedAlbum === 'library') return groups
    return groups.filter((group) => String(group.projectId) === String(selectedAlbum))
  }, [groups, selectedAlbum])

  const openIndex = openPhoto ? visiblePhotos.findIndex((photo) => photo.id === openPhoto.id) : -1

  const showNeighbor = (delta) => {
    if (openIndex < 0) return
    const next = visiblePhotos[openIndex + delta]
    if (next) setOpenPhoto(next)
  }

  return (
    <AppWindow
      appId="photos"
      title="Photos"
      appearance={appearance}
      isActive={isActive}
      zIndex={zIndex}
      minimized={minimized}
      initialOffset={initialOffset}
      width={980}
      height={720}
      onClose={onClose}
      onMinimize={onMinimize}
      onFocus={onFocus}
      className="photos-window"
    >
      <div className={`photos-app photos-app-${appearance}`}>
        <aside className="photos-sidebar">
          <div className="photos-sidebar-title">Photos</div>
          <button
            type="button"
            className={`photos-sidebar-item ${selectedAlbum === 'library' ? 'active' : ''}`}
            onClick={() => {
              setSelectedAlbum('library')
              setOpenPhoto(null)
            }}
          >
            Library
          </button>
          <div className="photos-sidebar-heading">Albums</div>
          {groups.map((group) => (
            <button
              key={group.projectId}
              type="button"
              className={`photos-sidebar-item ${
                String(selectedAlbum) === String(group.projectId) ? 'active' : ''
              }`}
              onClick={() => {
                setSelectedAlbum(group.projectId)
                setOpenPhoto(null)
              }}
            >
              {group.projectName}
            </button>
          ))}
        </aside>

        <section className="photos-main">
          {openPhoto ? (
            <div className="photos-detail">
              <div className="photos-toolbar">
                <button type="button" className="photos-back" onClick={() => setOpenPhoto(null)}>
                  ‹ Library
                </button>
                <div className="photos-toolbar-title">{openPhoto.projectName}</div>
                <div className="photos-toolbar-meta">
                  {openIndex + 1} of {visiblePhotos.length}
                </div>
              </div>
              <div className="photos-detail-stage">
                <button
                  type="button"
                  className="photos-nav"
                  onClick={() => showNeighbor(-1)}
                  disabled={openIndex <= 0}
                  aria-label="Previous photo"
                >
                  ‹
                </button>
                <img
                  src={getImageUrl(openPhoto.content)}
                  alt={`${openPhoto.projectName} ${openPhoto.name}`}
                  className="photos-detail-image"
                />
                <button
                  type="button"
                  className="photos-nav"
                  onClick={() => showNeighbor(1)}
                  disabled={openIndex >= visiblePhotos.length - 1}
                  aria-label="Next photo"
                >
                  ›
                </button>
              </div>
              <div className="photos-detail-caption">{openPhoto.name}</div>
            </div>
          ) : (
            <>
              <div className="photos-toolbar">
                <div className="photos-toolbar-title">
                  {selectedAlbum === 'library'
                    ? 'Library'
                    : groups.find((group) => String(group.projectId) === String(selectedAlbum))
                        ?.projectName}
                </div>
                <div className="photos-toolbar-meta">{visiblePhotos.length} Photos</div>
              </div>
              <div className="photos-library" data-photos-count={visiblePhotos.length}>
                {visibleGroups.map((group) => (
                  <div key={group.projectId} className="photos-group" data-project={group.projectName}>
                    <h2 className="photos-group-title">{group.projectName}</h2>
                    <div className="photos-grid">
                      {group.photos.map((photo) => (
                        <button
                          key={photo.id}
                          type="button"
                          className="photos-thumb"
                          data-photo-name={photo.name}
                          data-project={photo.projectName}
                          onClick={() => setOpenPhoto(photo)}
                        >
                          <img src={getImageUrl(photo.content)} alt={`${photo.projectName} ${photo.name}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </section>
      </div>
    </AppWindow>
  )
}

export default PhotosApp
