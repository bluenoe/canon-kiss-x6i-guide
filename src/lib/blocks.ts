import type { Block, Rich } from '../data/types.ts'

/** Lấy mọi chuỗi có nội dung trong một block, theo thứ tự đọc. */
export function blockStrings(block: Block): Rich[] {
  switch (block.type) {
    case 'p':
    case 'h3':
      return [block.text]
    case 'ul':
    case 'steps':
      return block.items
    case 'defs':
      return block.items.flatMap((item) => [item.name, item.text])
    case 'callout':
      return [block.title, ...block.text]
    case 'figure':
      return [block.caption]
    case 'table':
      return [...block.head, ...block.rows.flat(), ...(block.caption ? [block.caption] : [])]
    case 'recipe':
      return [block.title, ...block.settings.flatMap((s) => [s.label, s.value, ...(s.note ? [s.note] : [])])]
  }
}
