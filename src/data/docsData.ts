import { chapter1 } from './chapters/01-phan-cung.ts'
import { chapter2 } from './chapters/02-che-do-chup.ts'
import { chapter3 } from './chapters/03-tam-giac-phoi-sang.ts'
import { chapter4 } from './chapters/04-ong-kinh.ts'
import { chapter5 } from './chapters/05-lay-net.ts'
import { chapter6 } from './chapters/06-thuc-chien.ts'
import type { Chapter, Lesson } from './types.ts'

/** Thứ tự trong mảng cũng là thứ tự mục lục và nút Bài trước / Bài tiếp theo. */
export const chapters: Chapter[] = [chapter1, chapter2, chapter3, chapter4, chapter5, chapter6]

/** Chương 7 là trang từ điển, nội dung nằm ở glossaryData.ts. */
export const glossaryPage = {
  number: 7,
  slug: 'tu-dien',
  title: 'Từ điển thuật ngữ',
  description: 'Tra mọi chữ viết tắt trên màn hình Kiss X6i và các thuật ngữ trong bài, có ô lọc tức thì.',
}

export interface LessonEntry {
  chapter: Chapter
  lesson: Lesson
}

export const lessonEntries: LessonEntry[] = chapters.flatMap((chapter) =>
  chapter.lessons.map((lesson) => ({ chapter, lesson })),
)

const bySlug = new Map(lessonEntries.map((entry) => [entry.lesson.slug, entry]))

export const getLesson = (slug: string): LessonEntry | undefined => bySlug.get(slug)

export interface PageRef {
  slug: string
  title: string
}

/** Danh sách trang theo thứ tự đọc: các bài rồi tới từ điển. */
export const readingOrder: PageRef[] = [
  ...lessonEntries.map(({ lesson }) => ({ slug: lesson.slug, title: lesson.navTitle })),
  { slug: glossaryPage.slug, title: glossaryPage.title },
]
