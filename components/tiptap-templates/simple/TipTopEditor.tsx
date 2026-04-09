import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor'

export default function TipTapEditor({
  setHtml,
  defaultHtml,
}: {
  setHtml: (html: string) => void
  defaultHtml?: string
}) {
  return (
    <div>
      <SimpleEditor
        defaultContent={defaultHtml}
        onUpdate={(editor) => {
          setHtml(editor.getHTML())
        }}
      />
    </div>
  )
}
