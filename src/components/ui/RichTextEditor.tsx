'use client'

import { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'

// Importação dinâmica do React Quill para evitar problemas de SSR
const ReactQuill = dynamic(() => import('react-quill'), {
  ssr: false,
  loading: () => <div className="h-32 bg-gray-100 rounded animate-pulse"></div>
})

import 'react-quill/dist/quill.snow.css'

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export default function RichTextEditor({ 
  value, 
  onChange, 
  placeholder = "Digite seu conteúdo aqui...",
  className = ""
}: RichTextEditorProps) {

  // Configuração dos módulos do Quill - Simplificada
  const modules = {
    toolbar: [
      ['bold', 'italic', 'underline'],
      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
      ['link'],
      ['clean']
    ],
    clipboard: {
      matchVisual: false,
    }
  }

  const formats = [
    'bold', 'italic', 'underline',
    'list', 'bullet',
    'link'
  ]

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Editor de texto rico */}
      <div className="border border-gray-300 rounded-lg overflow-hidden">
        <ReactQuill
          theme="snow"
          value={value}
          onChange={onChange}
          modules={modules}
          formats={formats}
          placeholder={placeholder}
          className="min-h-[200px]"
        />
      </div>

      {/* Estilos customizados para o Quill */}
      <style jsx global>{`
        .ql-editor {
          min-height: 200px;
          font-size: 14px;
          line-height: 1.6;
          color: #374151;
        }
        
        .ql-toolbar {
          border-top: 1px solid #e5e7eb;
          border-left: 1px solid #e5e7eb;
          border-right: 1px solid #e5e7eb;
          background-color: #f9fafb;
        }
        
        .ql-container {
          border-bottom: 1px solid #e5e7eb;
          border-left: 1px solid #e5e7eb;
          border-right: 1px solid #e5e7eb;
        }
        
        .ql-editor p {
          margin-bottom: 1em;
        }
        
        .ql-editor h1, .ql-editor h2, .ql-editor h3 {
          margin-bottom: 0.5em;
          font-weight: 600;
        }
        
        .ql-editor img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          margin: 1em 0;
        }
        
        .ql-editor blockquote {
          border-left: 4px solid #10b981;
          padding-left: 1em;
          margin: 1em 0;
          font-style: italic;
          color: #6b7280;
        }
        
        .ql-editor ul, .ql-editor ol {
          padding-left: 2em;
          margin: 1em 0;
        }
        
        .ql-editor li {
          margin-bottom: 0.5em;
        }
        
        /* Remover possíveis elementos estranhos */
        .ql-editor::before,
        .ql-editor::after {
          display: none !important;
        }
        
        .ql-editor *::before,
        .ql-editor *::after {
          display: none !important;
        }
      `}</style>
    </div>
  )
} 