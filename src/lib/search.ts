import { chapters } from '../data/docsData.ts'
import { getTerm, glossaryTerms } from '../data/glossaryData.ts'
import type { GlossaryTerm } from '../data/types.ts'
import { blockStrings } from './blocks.ts'
import { toPlainText } from './markup.ts'

/**
 * Bỏ dấu và viết thường để gõ "khau do" vẫn ra "Khẩu độ".
 * Với chuỗi NFC, độ dài không đổi nên vị trí khớp dùng lại được trên chuỗi gốc.
 */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
}

const plain = (text: string) => toPlainText(text, (id) => getTerm(id)?.vi ?? id).normalize('NFC')

export interface SearchResult {
  kind: 'term' | 'lesson'
  key: string
  path: string
  title: string
  context: string
  snippet: string
}

interface IndexEntry extends SearchResult {
  titleNorm: string
  keywordsNorm: string
  bodyNorm: string
}

function termEntry(term: GlossaryTerm): IndexEntry {
  const body = plain([term.definition, term.example].join(' '))
  return {
    kind: 'term',
    key: `term:${term.id}`,
    path: `tu-dien/${term.id}`,
    title: term.vi,
    context: term.en,
    snippet: plain(term.definition),
    titleNorm: normalize(term.vi),
    keywordsNorm: normalize([term.en, term.onCamera ?? '', ...(term.aliases ?? [])].join(' ')),
    bodyNorm: normalize(body),
  }
}

let cachedIndex: IndexEntry[] | null = null

function getIndex(): IndexEntry[] {
  cachedIndex ??= [
    ...glossaryTerms.map(termEntry),
    ...chapters.flatMap((chapter) =>
      chapter.lessons.flatMap((lesson) => [
        {
          kind: 'lesson' as const,
          key: lesson.slug,
          path: lesson.slug,
          title: lesson.title,
          context: `Chương ${chapter.number}`,
          snippet: plain(lesson.summary),
          titleNorm: normalize(lesson.title),
          keywordsNorm: normalize(lesson.navTitle),
          bodyNorm: normalize(plain(lesson.summary)),
        },
        ...lesson.sections.map((section) => {
          const body = section.blocks.flatMap(blockStrings).map(plain).join(' ')
          return {
            kind: 'lesson' as const,
            key: `${lesson.slug}#${section.id}`,
            path: `${lesson.slug}/${section.id}`,
            title: section.title,
            context: `Chương ${chapter.number} · ${lesson.navTitle}`,
            snippet: body,
            titleNorm: normalize(section.title),
            keywordsNorm: '',
            bodyNorm: normalize(body),
          }
        }),
      ]),
    ),
  ]
  return cachedIndex
}

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')

/** Khớp ở đầu từ, để "is" không khớp vào giữa chữ khác. */
const atWordStart = (word: string) => new RegExp(`(?<![a-z0-9])${escapeRegExp(word)}`)

function score(entry: IndexEntry, words: string[], phrase: string): number {
  let total = 0
  for (const word of words) {
    const pattern = atWordStart(word)
    if (pattern.test(entry.titleNorm)) total += 10
    else if (pattern.test(entry.keywordsNorm)) total += 8
    else if (pattern.test(entry.bodyNorm)) total += 2
    else return 0
  }
  if (entry.titleNorm === phrase) total += 40
  else if (entry.titleNorm.startsWith(phrase)) total += 15
  else if (entry.titleNorm.includes(phrase)) total += 8
  if (entry.bodyNorm.includes(phrase)) total += 3
  return total
}

function makeSnippet(entry: IndexEntry, words: string[]): string {
  const LENGTH = 120
  if (entry.snippet.length <= LENGTH) return entry.snippet
  const position = normalize(entry.snippet).search(atWordStart(words[0]))
  const start = position > 50 ? entry.snippet.indexOf(' ', position - 40) + 1 : 0
  const end = entry.snippet.lastIndexOf(' ', start + LENGTH)
  return `${start > 0 ? '…' : ''}${entry.snippet.slice(start, end)}…`
}

export function search(query: string, limitPerKind = 6): SearchResult[] {
  const phrase = normalize(query.trim())
  const words = phrase.split(/\s+/).filter(Boolean)
  if (words.length === 0) return []

  const ranked = getIndex()
    .map((entry) => ({ entry, points: score(entry, words, phrase) }))
    .filter(({ points }) => points > 0)
    .sort((a, b) => b.points - a.points)

  const pick = (kind: SearchResult['kind']) =>
    ranked
      .filter(({ entry }) => entry.kind === kind)
      .slice(0, limitPerKind)
      .map(({ entry }) => ({ ...entry, snippet: makeSnippet(entry, words) }))

  return [...pick('term'), ...pick('lesson')]
}

/** Lọc cho trang từ điển: giữ nguyên thứ tự, mọi từ khóa đều phải khớp. */
export function filterTerms(query: string): GlossaryTerm[] {
  const words = normalize(query.trim()).split(/\s+/).filter(Boolean)
  if (words.length === 0) return glossaryTerms
  return glossaryTerms.filter((term) => {
    const haystack = normalize(
      plain([term.vi, term.en, term.onCamera ?? '', term.definition, ...(term.aliases ?? [])].join(' ')),
    )
    return words.every((word) => atWordStart(word).test(haystack))
  })
}
