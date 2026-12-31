import { folders, getChildrenOfFolder } from './folders'

const PROJECTS_FOLDER_ID = 2

export function getProjectScreenshots() {
  const projects = getChildrenOfFolder(PROJECTS_FOLDER_ID)
  const screenshots = []

  for (const project of projects) {
    if (project.type !== 'folder') continue
    const children = getChildrenOfFolder(project.id)
    const screenshotsFolder = children.find(
      (item) => item.type === 'folder' && item.name.toLowerCase() === 'screenshots'
    )
    if (!screenshotsFolder) continue

    for (const file of getChildrenOfFolder(screenshotsFolder.id)) {
      if (file.type === 'file' && file.icon === 'image') {
        screenshots.push({
          ...file,
          projectName: project.name,
          projectId: project.id,
        })
      }
    }
  }

  return screenshots
}

export function getProjectsWithScreenshots() {
  const screenshots = getProjectScreenshots()
  const groups = []

  for (const shot of screenshots) {
    const last = groups[groups.length - 1]
    if (last && last.projectId === shot.projectId) {
      last.photos.push(shot)
    } else {
      groups.push({
        projectId: shot.projectId,
        projectName: shot.projectName,
        photos: [shot],
      })
    }
  }

  return groups
}

export function getAllImageFiles() {
  return folders.filter((item) => item.type === 'file' && item.icon === 'image')
}
