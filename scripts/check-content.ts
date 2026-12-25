/**
 * Kiểm tra tính toàn vẹn của nội dung trước khi build:
 * thuật ngữ và liên kết phải trỏ tới nơi có thật, slug và id không trùng nhau, bảng đủ cột.
 */
import { chapters, getLesson, glossaryPage, lessonEntries } from '../src/data/docsData.ts'
import { getTerm, glossaryTerms } from '../src/data/glossaryData.ts'
import { blockStrings } from '../src/lib/blocks.ts'
import { parseMarkup, type Token } from '../src/lib/markup.ts'

const errors: string[] = []
const usedTerms = new Set<string>()

function findDuplicates(values: string[]): string[] {
  return values.filter((value, index) => values.indexOf(value) !== index)
}

function checkTokens(tokens: Token[], where: string, currentSlug: string) {
  for (const token of tokens) {
    if (token.type === 'text' && /\*\*|`|\[\[|\]\]|\]\(/.test(token.text)) {
      errors.push(`${where}: đánh dấu chưa đóng trong "${token.text}"`)
    }
    if (token.type === 'term') {
      usedTerms.add(token.id)
      if (!getTerm(token.id)) errors.push(`${where}: không có thuật ngữ "${token.id}"`)
    }
    if (token.type === 'link') {
      const [slug, anchor] = token.href.split('#')
      const target = getLesson(slug || currentSlug)
      if (!target && slug !== glossaryPage.slug) errors.push(`${where}: liên kết hỏng "${token.href}"`)
      if (target && anchor && !target.lesson.sections.some((s) => s.id === anchor)) {
        errors.push(`${where}: không có mục "${token.href}"`)
      }
    }
    if ('children' in token) checkTokens(token.children, where, currentSlug)
  }
}

for (const slug of findDuplicates([...lessonEntries.map((e) => e.lesson.slug), glossaryPage.slug])) {
  errors.push(`Slug bị trùng: ${slug}`)
}
for (const id of findDuplicates(glossaryTerms.map((t) => t.id))) errors.push(`Thuật ngữ bị trùng id: ${id}`)

for (const { lesson } of lessonEntries) {
  checkTokens(parseMarkup(lesson.summary), lesson.slug, lesson.slug)
  for (const id of findDuplicates(lesson.sections.map((s) => s.id))) errors.push(`${lesson.slug}: mục trùng id ${id}`)

  for (const section of lesson.sections) {
    const where = `${lesson.slug}#${section.id}`
    if (section.blocks.length === 0) errors.push(`${where}: mục trống`)
    for (const block of section.blocks) {
      for (const text of blockStrings(block)) checkTokens(parseMarkup(text), where, lesson.slug)
      if (block.type === 'table' && block.rows.some((row) => row.length !== block.head.length)) {
        errors.push(`${where}: bảng lệch số cột`)
      }
    }
  }
}

for (const term of glossaryTerms) {
  for (const id of term.related) {
    if (!getTerm(id)) errors.push(`glossary/${term.id}: thuật ngữ liên quan "${id}" không tồn tại`)
  }
  for (const text of [term.definition, term.example, ...term.impacts.map((i) => i.text)]) {
    checkTokens(parseMarkup(text), `glossary/${term.id}`, '')
  }
}

const unused = glossaryTerms.filter((t) => !usedTerms.has(t.id)).map((t) => t.id)
if (unused.length > 0) console.log(`Thuật ngữ chỉ có trong từ điển: ${unused.join(', ')}`)

if (errors.length > 0) {
  console.error(`Nội dung có ${errors.length} lỗi:\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log(
  `Nội dung hợp lệ: ${chapters.length + 1} chương, ${lessonEntries.length} bài, ${glossaryTerms.length} thuật ngữ.`,
)
