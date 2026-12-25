import type { LessonEntry } from '../data/docsData.ts'
import { BlockView } from './Blocks.tsx'
import { Pager } from './Pager.tsx'
import { LessonSlugContext, RichText } from './RichText.tsx'
import { InlineToc, Toc } from './Toc.tsx'

export function LessonPage({ entry: { chapter, lesson } }: { entry: LessonEntry }) {
  return (
    <LessonSlugContext value={lesson.slug}>
      <article className="content">
        <header className="page-head">
          <p className="breadcrumb">Chương {chapter.number}: {chapter.title}</p>
          <h1>{lesson.title}</h1>
          <p className="lead"><RichText text={lesson.summary} /></p>
        </header>
        <InlineToc slug={lesson.slug} items={lesson.sections} />
        {lesson.sections.map((section) => (
          <section key={section.id} className="lesson-section">
            <h2 id={section.id}>{section.title}</h2>
            {section.blocks.map((block, index) => (
              <BlockView key={index} block={block} />
            ))}
          </section>
        ))}
        <Pager slug={lesson.slug} />
      </article>
      <Toc slug={lesson.slug} items={lesson.sections} />
    </LessonSlugContext>
  )
}
