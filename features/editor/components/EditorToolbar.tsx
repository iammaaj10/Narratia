"use client";

import type { Editor } from "@tiptap/react";
import type { RefObject } from "react";
import AIToolbar, { type AIToolbarRef } from "@/app/(protected)/dashboard/[projectId]/module/[moduleId]/phase/[phaseId]/components/AIToolbar";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  List,
  ListOrdered,
  Quote,
  Heading1,
  Heading2,
  Heading3,
  Minus,
  Undo,
  Redo,
  Link as LinkIcon,
  Code,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
} from "lucide-react";

interface EditorToolbarProps {
  editor: Editor;
  aiToolbarRef: RefObject<AIToolbarRef | null>;
  selectedText: string;
  fullContent: string;
  onAIInsert: (text: string) => void;
  onAIReplace: (text: string) => void;
  onSetAlign: (alignment: string) => void;
  onSetLink: () => void;
}

export default function EditorToolbar({
  editor,
  aiToolbarRef,
  selectedText,
  fullContent,
  onAIInsert,
  onAIReplace,
  onSetAlign,
  onSetLink,
}: EditorToolbarProps) {
  return (
    <div className="border-b border-slate-200/80 dark:border-white/[0.08] bg-slate-50/95 dark:bg-[#181724]/95 backdrop-blur-md sticky top-[94px] sm:top-[106px] z-20">
      <div className="flex items-center gap-0.5 sm:gap-1 p-1 sm:p-2 overflow-x-auto custom-scrollbar flex-nowrap">
        <AIToolbar
          ref={aiToolbarRef}
          selectedText={selectedText}
          fullContent={fullContent}
          onInsert={onAIInsert}
          onReplace={onAIReplace}
        />

        {/* Text Formatting */}
        <div className="flex items-center gap-0.5 pr-1 sm:pr-2 border-r border-slate-200 dark:border-white/10 shrink-0">
          <button
            onClick={() => editor.chain().focus().toggleBold().run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("bold")
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Bold (Ctrl+B)"
          >
            <Bold className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleItalic().run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("italic")
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Italic (Ctrl+I)"
          >
            <Italic className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("underline")
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Underline (Ctrl+U)"
          >
            <UnderlineIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleStrike().run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("strike")
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Strikethrough"
          >
            <Strikethrough className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Text Alignment */}
        <div className="hidden sm:flex items-center gap-0.5 sm:gap-1 px-1.5 sm:px-2 border-r border-slate-200 dark:border-white/10 shrink-0">
          <button
            onClick={() => onSetAlign("left")}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive({ textAlign: "left" })
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Align Left"
          >
            <AlignLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => onSetAlign("center")}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive({ textAlign: "center" })
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Align Center"
          >
            <AlignCenter className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => onSetAlign("right")}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive({ textAlign: "right" })
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Align Right"
          >
            <AlignRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => onSetAlign("justify")}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive({ textAlign: "justify" })
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Justify Text"
          >
            <AlignJustify className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Headings */}
        <div className="flex items-center gap-0.5 px-1 sm:px-2 border-r border-slate-200 dark:border-white/10 shrink-0">
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("heading", { level: 1 })
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Heading 1"
          >
            <Heading1 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("heading", { level: 2 })
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Heading 2"
          >
            <Heading2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("heading", { level: 3 })
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Heading 3"
          >
            <Heading3 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Lists */}
        <div className="flex items-center gap-0.5 px-1 sm:px-2 border-r border-slate-200 dark:border-white/10 shrink-0">
          <button
            onClick={() => editor.chain().focus().toggleBulletList().run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("bulletList")
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Bullet List"
          >
            <List className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("orderedList")
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Numbered List"
          >
            <ListOrdered className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Blocks */}
        <div className="flex items-center gap-0.5 px-1 sm:px-2 border-r border-slate-200 dark:border-white/10 shrink-0">
          <button
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("blockquote")
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Quote"
          >
            <Quote className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("codeBlock")
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Code Block"
          >
            <Code className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => editor.chain().focus().setHorizontalRule().run()}
            className="p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-gray-400"
            title="Horizontal Rule (Scene Break)"
          >
            <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Link */}
        <div className="flex items-center gap-0.5 px-1 sm:px-2 border-r border-slate-200 dark:border-white/10 shrink-0">
          <button
            onClick={onSetLink}
            className={`p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors ${
              editor.isActive("link")
                ? "bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-bold"
                : "text-slate-600 dark:text-gray-400"
            }`}
            title="Add Link"
          >
            <LinkIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Undo/Redo */}
        <div className="flex items-center gap-0.5 px-1 sm:px-2 shrink-0">
          <button
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
            className="p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-gray-400 disabled:opacity-30 disabled:cursor-not-allowed"
            title="Undo (Ctrl+Z)"
          >
            <Undo className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
          <button
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
            className="p-1.5 sm:p-2 rounded hover:bg-slate-200/70 dark:hover:bg-white/10 transition-colors text-slate-600 dark:text-gray-400 disabled:opacity-30 disabled:cursor-not-allowed"
            title="Redo (Ctrl+Shift+Z)"
          >
            <Redo className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </button>
        </div>

        {/* Word Count */}
        <div className="ml-auto flex items-center gap-1.5 sm:gap-3 px-2 sm:px-3 text-[10px] sm:text-xs text-slate-500 dark:text-gray-400 font-medium shrink-0">
          <div>{editor.storage.characterCount.words()}w</div>
          <div>{editor.storage.characterCount.characters()}c</div>
        </div>
      </div>
    </div>
  );
}

