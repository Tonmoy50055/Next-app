import { SimpleEditor } from '@/components/tiptap-templates/simple/simple-editor'

interface TipTapEditorProps {
  setHtml: (html: string) => void
  defaultHtml: string
}

interface SimpleEditorOnUpdate {
  getHTML: () => string
}

export default function TipTapEditor({
  setHtml,
  defaultHtml,
}: TipTapEditorProps) {
  return (
    <div className='w-full'>
      <SimpleEditor
        defaultContent={defaultHtml}
        onUpdate={(editor: SimpleEditorOnUpdate) => {
          setHtml(editor.getHTML())
        }}
      />
    </div>
  )
}
