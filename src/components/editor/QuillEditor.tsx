"use client";

import { useEffect, useRef, useState, forwardRef, useImperativeHandle } from "react";
import "quill/dist/quill.snow.css";

interface QuillInstance {
  root: HTMLElement;
  on: (event: string, callback: () => void) => void;
}

export interface QuillEditorRef {
  getContent: () => string;
  setContent: (content: string) => void;
}

interface QuillEditorProps {
  defaultValue?: string;
  placeholder?: string;
  onChange?: (content: string) => void;
}

const TOOLBAR_OPTIONS = [
  [{ header: [1, 2, 3, 4, false] }],
  ["bold", "italic", "underline", "strike"],
  [{ color: [] }, { background: [] }],
  [{ list: "ordered" }, { list: "bullet" }],
  [{ align: [] }],
  ["blockquote", "code-block"],
  ["link", "image", "video"],
  ["clean"],
];

const QuillEditor = forwardRef<QuillEditorRef, QuillEditorProps>(
  ({ defaultValue = "", placeholder = "Write something...", onChange }, ref) => {
    const wrapperRef = useRef<HTMLDivElement>(null);
    const quillRef = useRef<QuillInstance | null>(null);
    const onChangeRef = useRef(onChange);
    const appliedInitialRef = useRef(false);
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
      onChangeRef.current = onChange;
    }, [onChange]);

    useImperativeHandle(ref, () => ({
      getContent: () => (quillRef.current ? quillRef.current.root.innerHTML : ""),
      setContent: (content: string) => {
        if (quillRef.current) {
          quillRef.current.root.innerHTML = content;
        }
      },
    }));

    useEffect(() => {
      let cancelled = false;
      const wrapper = wrapperRef.current;

      const initQuill = async () => {
        if (!wrapper) return;

        const Quill = (await import("quill")).default;
        if (cancelled || !wrapper) return;

        wrapper.innerHTML = "";
        const editorEl = document.createElement("div");
        wrapper.appendChild(editorEl);

        const quill = new Quill(editorEl, {
          theme: "snow",
          placeholder,
          modules: {
            toolbar: TOOLBAR_OPTIONS,
          },
        }) as unknown as QuillInstance;

        if (cancelled) {
          wrapper.innerHTML = "";
          return;
        }

        quillRef.current = quill;

        if (defaultValue) {
          quill.root.innerHTML = defaultValue;
          appliedInitialRef.current = true;
        }

        quill.on("text-change", () => {
          onChangeRef.current?.(quill.root.innerHTML ?? "");
        });

        setIsReady(true);
      };

      initQuill();

      return () => {
        cancelled = true;
        quillRef.current = null;
        appliedInitialRef.current = false;
        if (wrapper) {
          wrapper.innerHTML = "";
        }
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Apply async defaultValue (e.g. on Edit page after API fetch)
    useEffect(() => {
      if (isReady && quillRef.current && defaultValue && !appliedInitialRef.current) {
        quillRef.current.root.innerHTML = defaultValue;
        appliedInitialRef.current = true;
      }
    }, [defaultValue, isReady]);

    return (
      <div className="quill-editor-wrapper">
        {!isReady && (
          <div className="flex items-center justify-center h-64 bg-[#070b14] border border-white/[0.08] rounded-xl text-gray-400 text-sm">
            Loading editor...
          </div>
        )}
        <div
          ref={wrapperRef}
          className={!isReady ? "hidden" : ""}
        />
      </div>
    );
  }
);

QuillEditor.displayName = "QuillEditor";

export default QuillEditor;
