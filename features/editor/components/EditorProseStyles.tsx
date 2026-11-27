"use client";

export default function EditorProseStyles() {
  return (
    <style jsx global>{`
      .rich-text-editor .ProseMirror {
        color: #1e293b;
        font-family: "Georgia", serif;
        line-height: 1.6;
        min-height: 200px;
        font-size: 0.95rem;
      }

      @media (min-width: 640px) {
        .rich-text-editor .ProseMirror {
          line-height: 1.8;
          min-height: 300px;
          font-size: 1rem;
        }
      }

      @media (min-width: 768px) {
        .rich-text-editor .ProseMirror {
          min-height: 400px;
          font-size: 1.1rem;
        }
      }

      html.dark .rich-text-editor .ProseMirror {
        color: #e5e7eb;
      }

      .rich-text-editor .ProseMirror p.is-editor-empty:first-child::before {
        content: attr(data-placeholder);
        float: left;
        color: #94a3b8;
        pointer-events: none;
        height: 0;
      }

      html.dark .rich-text-editor .ProseMirror p.is-editor-empty:first-child::before {
        color: #6b7280;
      }

      .rich-text-editor .ProseMirror:focus {
        outline: none;
      }

      .rich-text-editor .ProseMirror h1 {
        font-size: 1.5rem;
        font-weight: bold;
        margin-top: 1.25rem;
        margin-bottom: 0.75rem;
        color: #0f172a;
      }

      @media (min-width: 640px) {
        .rich-text-editor .ProseMirror h1 {
          font-size: 2rem;
          margin-top: 1.5rem;
          margin-bottom: 1rem;
        }
      }

      @media (min-width: 768px) {
        .rich-text-editor .ProseMirror h1 {
          font-size: 2.5rem;
          margin-top: 2rem;
        }
      }

      html.dark .rich-text-editor .ProseMirror h1 {
        color: #fff;
      }

      .rich-text-editor .ProseMirror h2 {
        font-size: 1.25rem;
        font-weight: bold;
        margin-top: 1.25rem;
        margin-bottom: 0.625rem;
        color: #0f172a;
      }

      @media (min-width: 640px) {
        .rich-text-editor .ProseMirror h2 {
          font-size: 1.5rem;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }
      }

      @media (min-width: 768px) {
        .rich-text-editor .ProseMirror h2 {
          font-size: 2rem;
          margin-top: 1.75rem;
          margin-bottom: 0.875rem;
        }
      }

      html.dark .rich-text-editor .ProseMirror h2 {
        color: #fff;
      }

      .rich-text-editor .ProseMirror h3 {
        font-size: 1.1rem;
        font-weight: bold;
        margin-top: 1rem;
        margin-bottom: 0.5rem;
        color: #0f172a;
      }

      @media (min-width: 640px) {
        .rich-text-editor .ProseMirror h3 {
          font-size: 1.25rem;
          margin-top: 1.25rem;
          margin-bottom: 0.625rem;
        }
      }

      @media (min-width: 768px) {
        .rich-text-editor .ProseMirror h3 {
          font-size: 1.5rem;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }
      }

      html.dark .rich-text-editor .ProseMirror h3 {
        color: #fff;
      }

      .rich-text-editor .ProseMirror ul,
      .rich-text-editor .ProseMirror ol {
        padding-left: 1.5rem;
        margin: 1rem 0;
      }

      .rich-text-editor .ProseMirror ul li {
        list-style-type: disc;
      }

      .rich-text-editor .ProseMirror ol li {
        list-style-type: decimal;
      }

      .rich-text-editor .ProseMirror li {
        margin: 0.5rem 0;
      }

      .rich-text-editor .ProseMirror blockquote {
        border-left: 4px solid #a855f7;
        padding-left: 1rem;
        margin: 1.5rem 0;
        font-style: italic;
        color: #475569;
      }

      html.dark .rich-text-editor .ProseMirror blockquote {
        color: #d1d5db;
      }

      .rich-text-editor .ProseMirror code {
        background-color: rgba(168, 85, 247, 0.1);
        color: #9333ea;
        padding: 0.2rem 0.4rem;
        border-radius: 0.25rem;
        font-family: "Courier New", monospace;
        font-size: 0.9em;
      }

      html.dark .rich-text-editor .ProseMirror code {
        color: #c084fc;
      }

      .rich-text-editor .ProseMirror pre {
        background-color: #f1f5f9;
        border: 1px solid #cbd5e1;
        border-radius: 0.5rem;
        padding: 1rem;
        margin: 1rem 0;
        overflow-x: auto;
      }

      html.dark .rich-text-editor .ProseMirror pre {
        background-color: rgba(0, 0, 0, 0.3);
        border: 1px solid rgba(255, 255, 255, 0.1);
      }

      .rich-text-editor .ProseMirror pre code {
        background: none;
        color: #0f172a;
        padding: 0;
      }

      html.dark .rich-text-editor .ProseMirror pre code {
        color: #e5e7eb;
      }

      .rich-text-editor .ProseMirror hr {
        border: none;
        border-top: 2px solid rgba(168, 85, 247, 0.3);
        margin: 2rem 0;
      }

      .rich-text-editor .ProseMirror a {
        color: #9333ea;
        text-decoration: underline;
        cursor: pointer;
      }

      html.dark .rich-text-editor .ProseMirror a {
        color: #a855f7;
      }

      .rich-text-editor .ProseMirror strong {
        font-weight: bold;
        color: #0f172a;
      }

      html.dark .rich-text-editor .ProseMirror strong {
        color: #fff;
      }

      .rich-text-editor .ProseMirror em {
        font-style: italic;
      }

      .rich-text-editor .ProseMirror u {
        text-decoration: underline;
      }

      .rich-text-editor .ProseMirror s {
        text-decoration: line-through;
      }
    `}</style>
  );
}

