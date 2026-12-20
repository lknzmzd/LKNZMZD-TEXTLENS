// Compare on request. The cap bounds both CPU and the size of the LCS table.
export type Span = { kind: 'equal' | 'remove' | 'add'; text: string }
const split = (text: string) =>
  text.match(/[\p{L}\p{N}\p{M}]+(?:['’][\p{L}\p{N}\p{M}]+)*|\s+|[^\s]/gu) ?? []
export function compare(before: string, after: string) {
  const a = split(before),
    b = split(after)
  const spans: Span[] = []
  function push(kind: Span['kind'], text: string) {
    if (!text) return
    const prev = spans.at(-1)
    if (prev?.kind === kind) prev.text += text
    else spans.push({ kind, text })
  }
  let start = 0,
    m = a.length,
    n = b.length
  while (start < m && start < n && a[start] === b[start]) start++
  while (m > start && n > start && a[m - 1] === b[n - 1]) {
    m--
    n--
  }
  push('equal', a.slice(0, start).join(''))
  const rows = m - start + 1,
    cols = n - start + 1
  const coarse = rows * cols > 600000
  if (coarse || rows === 1 || cols === 1) {
    push('remove', a.slice(start, m).join(''))
    push('add', b.slice(start, n).join(''))
  } else {
    const lens = new Uint16Array(rows * cols)
    for (let i = rows - 2; i >= 0; i--) {
      for (let j = cols - 2; j >= 0; j--) {
        const k = i * cols + j
        lens[k] =
          a[start + i] === b[start + j]
            ? 1 + lens[k + cols + 1]
            : Math.max(lens[k + 1], lens[k + cols])
      }
    }
    let i = start,
      j = start
    while (i < m || j < n) {
      const k = (i - start) * cols + (j - start)
      if (i < m && j < n && a[i] === b[j]) {
        push('equal', a[i++])
        j++
      } else if (j === n || (i < m && lens[k + cols] >= lens[k + 1])) push('remove', a[i++])
      else push('add', b[j++])
    }
  }
  push('equal', a.slice(m).join(''))
  // Keep a multi-word replacement together when its only shared tokens are spaces.
  const grouped: Span[] = []
  let removed = '',
    added = ''
  function flush() {
    if (removed) grouped.push({ kind: 'remove', text: removed })
    if (added) grouped.push({ kind: 'add', text: added })
    removed = added = ''
  }
  spans.forEach((span, i) => {
    if (span.kind === 'remove') removed += span.text
    else if (span.kind === 'add') added += span.text
    else if (i > 0 && i < spans.length - 1 && /^[ \t]+$/.test(span.text)) {
      removed += span.text
      added += span.text
    } else {
      flush()
      grouped.push(span)
    }
  })
  flush()
  return { spans: grouped, coarse }
}
export function saveText(text: string, label: string) {
  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
  const link = document.createElement('a')
  link.download = 'TextLens-' + label + '.txt'
  link.href = URL.createObjectURL(blob)
  try {
    link.click()
  } finally {
    setTimeout(() => URL.revokeObjectURL(link.href), 30000)
  }
}
