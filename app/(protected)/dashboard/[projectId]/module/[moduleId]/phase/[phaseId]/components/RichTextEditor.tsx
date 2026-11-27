"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import CharacterCount from "@tiptap/extension-character-count";
import TextAlign from "@tiptap/extension-text-align";
import { type AIToolbarRef } from "./AIToolbar";
import { SlashCommand, getSuggestionItems, renderItems } from "./SlashCommandExtension";
import { useCallback, useEffect, useState, useRef } from "react";
import EditorToolbar from "@/features/editor/components/EditorToolbar";
import EditorProseStyles from "@/features/editor/components/EditorProseStyles";

type RichTextEditorProps = {
  content: string;
  onChange: (content: string) => void;
  placeholder?: string;
};

export default function RichTextEditor({
  content,
  onChange,
  placeholder = "Start writing your story...",
}: RichTextEditorProps) {
  const [selectedText, setSelectedText] = useState("");
  const [isEditorReady, setIsEditorReady] = useState(false);
  const aiToolbarRef = useRef<AIToolbarRef>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3],
        },
      }),
      Underline,
      TextAlign.configure({
        types: ["heading", "paragraph"],
        alignments: ["left", "center", "right", "justify"],
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: "text-purple-400 underline hover:text-purple-300 cursor-pointer",
        },
      }),
      Placeholder.configure({
        placeholder,
      }),
      CharacterCount,
      // eslint-disable-next-line react-hooks/refs
      SlashCommand.configure({
        suggestion: {
          items: ({ query }: { query: string }) =>
            getSuggestionItems(query, {
              handleAIContinue: () => aiToolbarRef.current?.triggerAI("suggest"),
              handleAIExpand: () => aiToolbarRef.current?.triggerAI("expand"),
              handleAIShorten: () => aiToolbarRef.current?.triggerAI("shorten"),
              handleAIFixGrammar: () => aiToolbarRef.current?.triggerAI("fix"),
            }),
          render: renderItems,
        },
      }),
    ],
    content: content || "",
    editorProps: {
      attributes: {
        class:
          "prose prose-invert prose-lg max-w-none focus:outline-none min-h-[200px] sm:min-h-[300px] md:min-h-[400px] px-3 py-3 sm:px-5 sm:py-4 md:px-8 md:py-6",
      },
    },
    onUpdate: ({ editor }) => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
      debounceTimerRef.current = setTimeout(() => {
        onChange(editor.getHTML());
        debounceTimerRef.current = null;
      }, 500);
    },
    onCreate: ({ editor }) => {
      if (content) {
        editor.commands.setContent(content);
      }
      setIsEditorReady(true);
    },
  });

  useEffect(() => {
    if (editor && isEditorReady && content !== undefined) {
      const currentContent = editor.getHTML();
      if (content !== currentContent && !debounceTimerRef.current) {
        editor.commands.setContent(content || "");
      }
    }
  }, [content, editor, isEditorReady]);

  useEffect(() => {
    if (!editor) return;

    let selectionTimer: NodeJS.Timeout;
    const updateSelection = () => {
      clearTimeout(selectionTimer);
      selectionTimer = setTimeout(() => {
        const { from, to } = editor.state.selection;
        const text = editor.state.doc.textBetween(from, to, " ");
        setSelectedText(text);
      }, 300);
    };

    editor.on("selectionUpdate", updateSelection);

    return () => {
      editor.off("selectionUpdate", updateSelection);
      clearTimeout(selectionTimer);
    };
  }, [editor]);

  const setLink = useCallback(() => {
    if (!editor) return;

    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter URL:", previousUrl);

    if (url === null) return;

    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  }, [editor]);

  const handleAIInsert = (text: string) => {
    if (editor) {
      editor.chain().focus().insertContent(text).run();
    }
  };

  const handleAIReplace = (text: string) => {
    if (editor) {
      editor.chain().focus().deleteSelection().insertContent(text).run();
    }
  };

  const handleSetAlign = (alignment: string) => {
    if (!editor) return;
    try {
      const chain = editor.chain().focus() as any;
      if (typeof chain.setTextAlign === "function") {
        chain.setTextAlign(alignment).run();
      } else {
        editor.chain().focus().updateAttributes("paragraph", { textAlign: alignment }).run();
      }
    } catch (e) {
      console.warn("TextAlign fallback:", e);
    }
  };

  if (!editor) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-slate-500 dark:text-gray-400 font-medium">Loading editor...</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-transparent rich-text-editor transition-colors">
      <EditorToolbar
        editor={editor}
        aiToolbarRef={aiToolbarRef}
        selectedText={selectedText}
        fullContent={content}
        onAIInsert={handleAIInsert}
        onAIReplace={handleAIReplace}
        onSetAlign={handleSetAlign}
        onSetLink={setLink}
      />

      <div className="flex-1 px-2 py-3 sm:p-4 md:p-6 md:px-8 bg-white dark:bg-[#13121a]">
        <EditorContent editor={editor} />
      </div>

      <EditorProseStyles />
    </div>
  );
}
