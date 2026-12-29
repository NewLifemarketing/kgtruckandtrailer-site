import Link from 'next/link'

/* Inline links inside post copy, without letting HTML into the data files.
 *
 * `sections[].p` and `list` are plain strings and the renderer escapes them,
 * which is the right default: a <strong> written into one prints as text
 * rather than becoming markup nobody reviewed. The cost was that a post could
 * not link to anything, so every article was a dead end with one link in its
 * body against a house standard of six.
 *
 * So one syntax is understood, `[text](/path)`, and nothing else. The text and
 * the href are both still escaped by React; only the anchor itself is added.
 * An internal path uses next/link so it prefetches, an external URL gets rel
 * attributes. Anything that is not this exact shape stays literal text.
 */
const LINK = /\[([^\]]+)\]\((\/[^)\s]*|https?:\/\/[^)\s]+)\)/g

export function RichText({ children }: { children: string }) {
  const out: React.ReactNode[] = []
  let last = 0
  for (const m of children.matchAll(LINK)) {
    if (m.index > last) out.push(children.slice(last, m.index))
    const [, text, href] = m
    out.push(
      href.startsWith('/')
        ? <Link key={m.index} href={href}>{text}</Link>
        : <a key={m.index} href={href} target="_blank" rel="noopener noreferrer">{text}</a>,
    )
    last = m.index + m[0].length
  }
  out.push(children.slice(last))
  return <>{out}</>
}
