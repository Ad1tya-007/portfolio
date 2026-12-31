function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function renderInline(text) {
  let html = escapeHtml(text)

  html = html.replace(/`([^`]+)`/g, '<code>$1</code>')
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>')
  html = html.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>')
  html = html.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
    '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
  )
  html = html.replace(
    /(^|[\s(])((?:https?:\/\/)[^\s<]+)/g,
    '$1<a href="$2" target="_blank" rel="noopener noreferrer">$2</a>'
  )
  html = html.replace(
    /(^|[\s(])((?:www\.)?(?:github\.com|npmjs\.com|linkedin\.com)\/[^\s<]+)/g,
    '$1<a href="https://$2" target="_blank" rel="noopener noreferrer">$2</a>'
  )
  html = html.replace(
    /(^|[\s(])((?:[a-z0-9-]+\.)+(?:app|dev|com|io)(?:\/[^\s<]*)?)/gi,
    (match, prefix, host) => {
      if (host.startsWith('http') || prefix.includes('href="https://')) return match
      return `${prefix}<a href="https://${host}" target="_blank" rel="noopener noreferrer">${host}</a>`
    }
  )

  return html
}

function flushParagraph(lines, blocks) {
  if (!lines.length) return
  blocks.push(`<p>${renderInline(lines.join(' '))}</p>`)
  lines.length = 0
}

function flushList(list, blocks) {
  if (!list) return null
  const tag = list.type === 'ol' ? 'ol' : 'ul'
  const items = list.items.map((item) => `<li>${renderInline(item)}</li>`).join('')
  blocks.push(`<${tag}>${items}</${tag}>`)
  return null
}

export function renderMarkdown(source) {
  const lines = String(source ?? '').replace(/\r\n/g, '\n').split('\n')
  const blocks = []
  const paragraph = []
  let list = null
  let inCode = false
  let codeLines = []

  const closeOpenBlocks = () => {
    flushParagraph(paragraph, blocks)
    list = flushList(list, blocks)
  }

  for (const rawLine of lines) {
    const line = rawLine

    if (inCode) {
      if (line.trim().startsWith('```')) {
        blocks.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`)
        inCode = false
        codeLines = []
      } else {
        codeLines.push(line)
      }
      continue
    }

    if (line.trim().startsWith('```')) {
      closeOpenBlocks()
      inCode = true
      codeLines = []
      continue
    }

    if (!line.trim()) {
      closeOpenBlocks()
      continue
    }

    const heading = line.match(/^(#{1,6})\s+(.*)$/)
    if (heading) {
      closeOpenBlocks()
      const level = heading[1].length
      blocks.push(`<h${level}>${renderInline(heading[2])}</h${level}>`)
      continue
    }

    if (/^---+$/.test(line.trim()) || /^\*\*\*+$/.test(line.trim())) {
      closeOpenBlocks()
      blocks.push('<hr />')
      continue
    }

    const unordered = line.match(/^\s*[-*]\s+(.*)$/)
    if (unordered) {
      flushParagraph(paragraph, blocks)
      if (!list || list.type !== 'ul') {
        list = flushList(list, blocks)
        list = { type: 'ul', items: [] }
      }
      list.items.push(unordered[1])
      continue
    }

    const ordered = line.match(/^\s*\d+\.\s+(.*)$/)
    if (ordered) {
      flushParagraph(paragraph, blocks)
      if (!list || list.type !== 'ol') {
        list = flushList(list, blocks)
        list = { type: 'ol', items: [] }
      }
      list.items.push(ordered[1])
      continue
    }

    const quote = line.match(/^>\s?(.*)$/)
    if (quote) {
      closeOpenBlocks()
      blocks.push(`<blockquote>${renderInline(quote[1])}</blockquote>`)
      continue
    }

    list = flushList(list, blocks)
    paragraph.push(line.trim())
  }

  if (inCode) {
    blocks.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`)
  }
  closeOpenBlocks()

  return blocks.join('\n')
}

export function isMarkdownFile(name = '') {
  return /\.(md|markdown)$/i.test(name)
}
