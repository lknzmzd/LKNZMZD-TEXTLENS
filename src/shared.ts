export const LIMIT = 12000
export const CHANNEL = 'textlens:selection:v1'
export type Capture = { kind: 'text'; text: string } | { kind: 'empty' | 'long' | 'field' }
export type Connection = 'waiting' | 'linked' | 'manual' | 'sample'

const fields = 'input, textarea, [role="textbox"], [contenteditable]:not([contenteditable=false])'
function asElement(node: Node) {
  return node instanceof Element ? node : node.parentElement
}
function endsAtStart(range: Range, field: Element) {
  if (range.endOffset !== 0) return false
  let node: Node | null = range.endContainer
  // A triple click may extend to offset zero in the next (editable) block.
  while (node && node !== field) {
    if (node.previousSibling) return false
    node = node.parentNode
  }
  return node === field
}
export function readSelection(doc: Document): Capture {
  let active = doc.activeElement
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement
  if (active?.closest(fields) || (active instanceof HTMLElement && active.isContentEditable))
    return { kind: 'field' }
  const selected = doc.getSelection()
  if (!selected?.rangeCount || selected.isCollapsed) return { kind: 'empty' }
  const range = selected.getRangeAt(0)
  if (asElement(range.startContainer)?.closest(fields)) return { kind: 'field' }
  const root = asElement(range.commonAncestorContainer)
  // Exclude fields inside a larger selection as well as either endpoint.
  if (
    root &&
    (range.startContainer !== range.endContainer ||
      range.startContainer.nodeType === Node.ELEMENT_NODE)
  ) {
    for (const field of root.querySelectorAll(fields)) {
      if (range.intersectsNode(field) && !endsAtStart(range, field)) return { kind: 'field' }
    }
  }
  const text = selected.toString().trim()
  if (!text) return { kind: 'empty' }
  return text.length > LIMIT ? { kind: 'long' } : { kind: 'text', text }
}
