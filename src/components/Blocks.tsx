import type { Block, CalloutKind, RecipeBlock, TableBlock } from '../data/types.ts'
import { toPlainText } from '../lib/markup.ts'
import { figures } from './figures/index.tsx'
import { Icon } from './Icon.tsx'
import { RichText } from './RichText.tsx'

const calloutLabels: Record<CalloutKind, string> = {
  tip: 'Mẹo',
  warning: 'Cảnh báo',
  tradeoff: 'Đánh đổi',
  remember: 'Ghi nhớ',
}

function Callout({ kind, title, text }: { kind: CalloutKind; title: string; text: string[] }) {
  return (
    <aside className={`callout callout-${kind}`}>
      <p className="callout-title">
        <Icon name={kind} />
        <span>
          <span className="callout-kind">{calloutLabels[kind]}:</span> {title}
        </span>
      </p>
      {text.map((paragraph) => (
        <p key={paragraph}>
          <RichText text={paragraph} />
        </p>
      ))}
    </aside>
  )
}

function DataTable({ head, rows, caption }: TableBlock) {
  return (
    <figure className="table-figure">
      <div className="table-scroll" tabIndex={0} role="group" aria-label={`Bảng: ${head.map((h) => toPlainText(h)).filter(Boolean).join(', ')}`}>
        <table>
          <thead>
            <tr>
              {head.map((cell, i) => (cell ? <th key={i} scope="col"><RichText text={cell} /></th> : <td key={i} />))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) =>
                  c === 0 ? (
                    <th key={c} scope="row"><RichText text={cell} /></th>
                  ) : (
                    <td key={c}><RichText text={cell} /></td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {caption && <figcaption><RichText text={caption} /></figcaption>}
    </figure>
  )
}

function Recipe({ title, settings }: RecipeBlock) {
  return (
    <section className="recipe" aria-label={title}>
      <p className="recipe-title">{title}</p>
      <dl>
        {settings.map(({ label, value, note }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <span className="recipe-value">{value}</span>
              {note && <span className="recipe-note"><RichText text={note} /></span>}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p><RichText text={block.text} /></p>
    case 'h3':
      return <h3>{block.text}</h3>
    case 'ul':
      return <ul className="bullets">{block.items.map((item) => <li key={item}><RichText text={item} /></li>)}</ul>
    case 'steps':
      return <ol className="steps">{block.items.map((item) => <li key={item}><div><RichText text={item} /></div></li>)}</ol>
    case 'defs':
      return (
        <dl className="defs">
          {block.items.map(({ marker, name, text }) => (
            <div key={name}>
              <dt>
                {marker && <span className="marker">{marker}</span>}
                <span><RichText text={name} /></span>
              </dt>
              <dd><RichText text={text} /></dd>
            </div>
          ))}
        </dl>
      )
    case 'callout':
      return <Callout kind={block.kind} title={block.title} text={block.text} />
    case 'table':
      return <DataTable {...block} />
    case 'recipe':
      return <Recipe {...block} />
    case 'figure': {
      const Figure = figures[block.id]
      return (
        <figure className="figure">
          <Figure />
          <figcaption><RichText text={block.caption} /></figcaption>
        </figure>
      )
    }
  }
}
