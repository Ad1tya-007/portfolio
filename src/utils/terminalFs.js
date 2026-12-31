import {
  DESKTOP_ID,
  getChildrenOfFolder,
  getFolderById,
  getRootFolders,
} from '../data/folders'

export const HOME_ID = DESKTOP_ID

function tokenize(input) {
  const tokens = []
  let current = ''
  let quote = null

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i]
    if (quote) {
      if (char === quote) {
        quote = null
      } else {
        current += char
      }
      continue
    }
    if (char === '"' || char === "'") {
      quote = char
      continue
    }
    if (char === '\\' && i + 1 < input.length) {
      current += input[i + 1]
      i += 1
      continue
    }
    if (/\s/.test(char)) {
      if (current) {
        tokens.push(current)
        current = ''
      }
      continue
    }
    current += char
  }

  if (current) tokens.push(current)
  return tokens
}

function namesMatch(a, b) {
  return a.toLowerCase() === b.toLowerCase()
}

function listChildren(folderId, hiddenIds = []) {
  if (folderId === DESKTOP_ID) {
    return getRootFolders().filter((item) => !hiddenIds.includes(item.id))
  }
  return getChildrenOfFolder(folderId)
}

function findChild(folderId, name, hiddenIds = []) {
  return listChildren(folderId, hiddenIds).find((item) => namesMatch(item.name, name)) || null
}

export function getTerminalPath(folderId) {
  if (folderId === DESKTOP_ID) return '~'
  const parts = []
  let current = getFolderById(folderId)
  while (current && current.id !== DESKTOP_ID) {
    parts.unshift(current.name)
    current = current.parent ? getFolderById(current.parent) : getFolderById(DESKTOP_ID)
    if (current && current.id === DESKTOP_ID) break
  }
  return parts.length ? `~/${parts.join('/')}` : '~'
}

export function resolvePath(cwdId, rawPath, hiddenIds = []) {
  if (!rawPath || rawPath === '.') {
    return { ok: true, item: getFolderById(cwdId) }
  }

  if (rawPath === '~') {
    return { ok: true, item: getFolderById(DESKTOP_ID) }
  }

  let path = rawPath.trim()
  let currentId = cwdId

  if (path === '/' || path === '~/' || path === '~/Desktop' || path.toLowerCase() === 'desktop') {
    return { ok: true, item: getFolderById(DESKTOP_ID) }
  }

  if (path.startsWith('~/')) {
    currentId = DESKTOP_ID
    path = path.slice(2)
  } else if (path.startsWith('/')) {
    currentId = DESKTOP_ID
    path = path.replace(/^\/+/, '')
    if (path.toLowerCase().startsWith('desktop/')) {
      path = path.slice('desktop/'.length)
    } else if (path.toLowerCase() === 'desktop') {
      path = ''
    }
  }

  if (!path) {
    return { ok: true, item: getFolderById(currentId) }
  }

  const segments = path.split('/').filter(Boolean)
  let current = getFolderById(currentId)

  for (let i = 0; i < segments.length; i += 1) {
    const segment = segments[i]
    if (segment === '.') continue
    if (segment === '..') {
      if (!current || current.id === DESKTOP_ID || current.parent == null) {
        current = getFolderById(DESKTOP_ID)
      } else {
        current = getFolderById(current.parent) || getFolderById(DESKTOP_ID)
      }
      continue
    }
    if (!current || current.type !== 'folder') {
      return { ok: false, error: `not a directory: ${rawPath}` }
    }
    const child = findChild(current.id, segment, hiddenIds)
    if (!child) {
      return { ok: false, error: `No such file or directory: ${rawPath}` }
    }
    current = child
  }

  return { ok: true, item: current }
}

function formatListing(items, longFormat) {
  if (!items.length) return ''
  if (!longFormat) {
    return items.map((item) => (item.type === 'folder' ? `${item.name}/` : item.name)).join('  ')
  }
  return items
    .map((item) => {
      const kind = item.type === 'folder' ? 'dir ' : 'file'
      return `${kind}  ${item.name}`
    })
    .join('\n')
}

function fileText(item) {
  if (!item || item.type !== 'file') return null
  if (item.icon === 'image') return `[image] ${item.name}`
  if (item.icon === 'pdf') return `[pdf] ${item.name}`
  return item.content ?? ''
}

export function runTerminalCommand(rawInput, cwdId, hiddenIds = []) {
  const input = rawInput.trim()
  if (!input) {
    return { cwdId, lines: [] }
  }

  const tokens = tokenize(input)
  const command = tokens[0].toLowerCase()
  const args = tokens.slice(1)

  if (command === 'help') {
    return {
      cwdId,
      lines: [
        'Portfolio terminal — browse folders and files.',
        '',
        '  help              Show this list',
        '  ls [path]         List a folder',
        '  cd [path]         Change folder (~, .., and names with spaces)',
        '  pwd               Print the current folder',
        '  cat <file>        Print a text file',
        '  open <path>       Open a folder or file on the desktop',
        '  clear             Clear the terminal',
        '',
        'This is a portfolio browser, not a real shell.',
      ],
    }
  }

  if (command === 'clear') {
    return { cwdId, lines: [], clear: true }
  }

  if (command === 'pwd') {
    return { cwdId, lines: [getTerminalPath(cwdId)] }
  }

  if (command === 'whoami') {
    return { cwdId, lines: ['guest'] }
  }

  if (command === 'ls') {
    const longFormat = args.includes('-l') || args.includes('-la') || args.includes('-al')
    const pathArg = args.find((arg) => !arg.startsWith('-'))
    const target = pathArg ? resolvePath(cwdId, pathArg, hiddenIds) : { ok: true, item: getFolderById(cwdId) }
    if (!target.ok) {
      return { cwdId, lines: [`ls: ${target.error}`] }
    }
    if (target.item.type !== 'folder') {
      return { cwdId, lines: [target.item.name] }
    }
    return {
      cwdId,
      lines: [formatListing(listChildren(target.item.id, hiddenIds), longFormat)].filter(Boolean),
    }
  }

  if (command === 'cd') {
    const pathArg = args[0] || '~'
    const target = resolvePath(cwdId, pathArg, hiddenIds)
    if (!target.ok) {
      return { cwdId, lines: [`cd: ${target.error}`] }
    }
    if (target.item.type !== 'folder') {
      return { cwdId, lines: [`cd: not a directory: ${pathArg}`] }
    }
    return { cwdId: target.item.id, lines: [] }
  }

  if (command === 'cat') {
    if (!args[0]) {
      return { cwdId, lines: ['cat: missing file'] }
    }
    const target = resolvePath(cwdId, args[0], hiddenIds)
    if (!target.ok) {
      return { cwdId, lines: [`cat: ${target.error}`] }
    }
    if (target.item.type === 'folder') {
      return { cwdId, lines: [`cat: ${args[0]}: is a directory`] }
    }
    return { cwdId, lines: [fileText(target.item)] }
  }

  if (command === 'open') {
    if (!args[0]) {
      return { cwdId, lines: ['open: missing path'] }
    }
    const target = resolvePath(cwdId, args[0], hiddenIds)
    if (!target.ok) {
      return { cwdId, lines: [`open: ${target.error}`] }
    }
    return {
      cwdId,
      lines: [`Opening ${target.item.name}...`],
      openItem: target.item,
    }
  }

  return {
    cwdId,
    lines: [`command not found: ${tokens[0]}`, 'Type help for available commands.'],
  }
}
