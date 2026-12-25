import { createContext, Fragment, useContext } from 'react'
import { getTerm } from '../data/glossaryData.ts'
import type { Rich } from '../data/types.ts'
import { parseMarkup, type Token } from '../lib/markup.ts'
import { Link } from './Link.tsx'
import { Term } from './Term.tsx'

/** Slug của bài đang hiển thị, để liên kết dạng `#muc` biết trỏ về đâu. */
export const LessonSlugContext = createContext('')

function Tokens({ tokens }: { tokens: Token[] }) {
  const currentSlug = useContext(LessonSlugContext)

  return tokens.map((token, index) => {
    switch (token.type) {
      case 'text':
        return <Fragment key={index}>{token.text}</Fragment>
      case 'code':
        return <code key={index}>{token.text}</code>
      case 'bold':
        return (
          <strong key={index}>
            <Tokens tokens={token.children} />
          </strong>
        )
      case 'term':
        return (
          <Term key={index} id={token.id}>
            {token.label ?? getTerm(token.id)?.vi ?? token.id}
          </Term>
        )
      case 'link': {
        const [slug, anchor] = token.href.split('#')
        return (
          <Link key={index} to={[slug || currentSlug, anchor].filter(Boolean).join('/')}>
            <Tokens tokens={token.children} />
          </Link>
        )
      }
    }
  })
}

export function RichText({ text }: { text: Rich }) {
  return <Tokens tokens={parseMarkup(text)} />
}
