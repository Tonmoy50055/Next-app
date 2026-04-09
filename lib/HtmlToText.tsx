import DOMPurify from 'dompurify'

export default function HtmlToText({
  html,
  shortDescription,
}: {
  html: string
  shortDescription?: boolean
}) {
  const safeContent = DOMPurify.sanitize(html)
  return (
    <div className={`${shortDescription ? 'line-clamp-3' : ''}`}>
      <div dangerouslySetInnerHTML={{ __html: safeContent }} />
    </div>
  )
}
