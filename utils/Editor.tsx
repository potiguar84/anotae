'use client';

import { BoldItalicUnderlineToggles, imagePlugin, insertMarkdown$, InsertTable, MDXEditorMethods, tablePlugin, UndoRedo, usePublisher, type CodeBlockEditorDescriptor } from '@mdxeditor/editor';
import '@mdxeditor/editor/style.css';
import React, { forwardRef, useEffect, useRef } from 'react';
const { MDXEditor,
  codeBlockPlugin,
  headingsPlugin,
  listsPlugin,
  linkPlugin,
  quotePlugin,
  markdownShortcutPlugin,
  useCodeBlockEditorContext,
  toolbarPlugin,
} = await import('@mdxeditor/editor')

import { Camera } from 'lucide-react';
import "./editor.css";


function CameraUploadButton({editorRef}: {editorRef: React.RefObject<MDXEditorMethods | null>}) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const insertMarkdown = usePublisher(insertMarkdown$)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const formData = new FormData()
      formData.append("file", file)

      try {
        const res = await fetch("/api/anotacao/anexo", {
          method: "POST",
          body: formData
        })

        const data = await res.json()

        console.log("DAATA => ", data, insertMarkdown)
        if (data.url) {
          // Usa a API do MDXEditor via publisher para inserir markdown no cursor atual
          // insertMarkdown(`![${Date.now()}](${data.url})`)
          // editorRef.current?.insertMarkdown(`![${Date.now()}](${data.url})`)
          editorRef.current?.insertMarkdown(`<img src="${data.url}" width="200" height="300" alt="Imagem adicionada" />`)
        } else {
          alert("Erro ao fazer upload da imagem")
        }
      } catch (err) {
        alert("Erro ao enviar imagem: " + String(err))
      }
    }
  }

  return (
    <div className="relative inline-block">
      <button
        className="p-2 bg-gray-100 hover:bg-gray-200 rounded text-sm"
        onClick={() => fileInputRef.current?.click()}
        title="Take Photo"
      >
        <Camera size={20}/>
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        capture="environment" // Opens rear camera directly on mobile devices
        className="hidden"
        onChange={handleFileChange}
      />
    </div>
  )
}

const PlainTextCodeEditorDescriptor: CodeBlockEditorDescriptor = {
  match: () => true,
  priority: 0,
  Editor: (props) => {
    const cb = useCodeBlockEditorContext()
    return (
      <div onKeyDown={(e) => e.nativeEvent.stopImmediatePropagation()}>
        <textarea rows={3} cols={20} defaultValue={props.code} onChange={(e) => cb.setCode(e.target.value)} />
      </div>
    )
  }
}

export type EditorHandle = {
  getMarkdown: () => string;
  setMarkdown: (md: string) => void;
};


const Editor = forwardRef<EditorHandle, { onChangeText: (t: string) => void; value: string }>(
  ({ onChangeText, value }, ref) => {
    const editorRef = useRef<MDXEditorMethods>(null);

    useEffect(() => editorRef?.current?.setMarkdown(value || ""), [value])
    
    const onChangeMarkdown = () => onChangeText(editorRef?.current?.getMarkdown()!)
    
    console.log({value}, editorRef?.current?.getMarkdown())
    return (
      <section id="editor-container">
        <MDXEditor
          trim={true}
          ref={editorRef}
          onChange={onChangeMarkdown}
          markdown={value || ""}
          placeholder={!value && "Anote aqui..."}
          plugins={[
            codeBlockPlugin({ codeBlockEditorDescriptors: [PlainTextCodeEditorDescriptor] }),
            headingsPlugin(),
            listsPlugin(),
            linkPlugin(),
            quotePlugin(),
            markdownShortcutPlugin(),
            imagePlugin(),
            tablePlugin(),
            toolbarPlugin({
              toolbarClassName: "editor-barra-ferramentas",
              toolbarContents: () => (
                <>
                  <UndoRedo />
                  <BoldItalicUnderlineToggles />
                  <InsertTable />
                  <CameraUploadButton  editorRef={editorRef}/>
                </>
              ),
            }),
          ]}
        />
      </section>
    );
  }
);

Editor.displayName = "Editor";

export default Editor
