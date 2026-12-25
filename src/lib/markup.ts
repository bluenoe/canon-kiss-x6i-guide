/** Phân tích cú pháp đánh dấu trong chuỗi `Rich` (mô tả ở src/data/types.ts). */
export type Token =
  | { type: 'text'; text: string }
  | { type: 'code'; text: string }
  | { type: 'bold'; children: Token[] }
  | { type: 'term'; id: string; label?: string }
  | { type: 'link'; href: string; children: Token[] }

const PATTERN = /\[\[([\w-]+)(?:\|([^\]]+))?\]\]|\*\*(.+?)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g

export function parseMarkup(source: string): Token[] {
  const tokens: Token[] = []
  let last = 0

  for (const match of source.matchAll(PATTERN)) {
    if (match.index > last) tokens.push({ type: 'text', text: source.slice(last, match.index) })
    const [whole, termId, termLabel, bold, code, linkText, href] = match

    if (termId) tokens.push({ type: 'term', id: termId, label: termLabel })
    else if (bold) tokens.push({ type: 'bold', children: parseMarkup(bold) })
    else if (code) tokens.push({ type: 'code', text: code })
    else if (linkText && href) tokens.push({ type: 'link', href, children: parseMarkup(linkText) })

    last = match.index + whole.length
  }

  if (last < source.length) tokens.push({ type: 'text', text: source.slice(last) })
  return tokens
}

/** Bỏ đánh dấu, chỉ giữ chữ. Dùng cho tìm kiếm và nhãn trợ năng. */
export function toPlainText(source: string, termName: (id: string) => string = (id) => id): string {
  const flatten = (tokens: Token[]): string =>
    tokens
      .map((token) => {
        switch (token.type) {
          case 'text':
          case 'code':
            return token.text
          case 'term':
            return token.label ?? termName(token.id)
          default:
            return flatten(token.children)
        }
      })
      .join('')
  return flatten(parseMarkup(source))
}
