import {
  BookOpen,
  ChevronDown,
  FileCode,
  FileText,
  History,
  Moon,
  Sun,
  Upload,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface MobileOptionsMenuProps {
  open: boolean;
  isDark: boolean;
  historyOpen: boolean;
  onClose: () => void;
  onLoadSample: () => void;
  onUploadMarkdown: () => void;
  onUploadHtml: () => void;
  onToggleHistory: () => void;
  onToggleTheme: () => void;
}

export function MobileOptionsMenu({
  open,
  isDark,
  historyOpen,
  onClose,
  onLoadSample,
  onUploadMarkdown,
  onUploadHtml,
  onToggleHistory,
  onToggleTheme,
}: MobileOptionsMenuProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [uploadExpanded, setUploadExpanded] = useState(false);

  useEffect(() => {
    if (!open) {
      setUploadExpanded(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        const trigger = (e.target as HTMLElement).closest(
          '[data-mobile-options-trigger="true"]'
        );
        if (!trigger) onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={ref}
      role="menu"
      aria-label="Workspace options"
      className="recto-pop absolute right-0 top-full z-50 mt-2 w-[240px] rounded-xl border border-zinc-200 bg-white p-1.5 shadow-[0_16px_42px_-12px_rgba(0,0,0,0.16)] dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-[0_18px_46px_-12px_rgba(0,0,0,0.68)]"
    >
      {/* Upload (expandable inline) */}
      <button
        type="button"
        role="menuitem"
        aria-expanded={uploadExpanded}
        onClick={() => setUploadExpanded((v) => !v)}
        className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-zinc-900 transition-colors hover:bg-zinc-100/80 dark:text-zinc-100 dark:hover:bg-zinc-800/70"
      >
        <Upload className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
        <span className="flex-1">Upload</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-150 ${
            uploadExpanded ? 'rotate-180' : ''
          }`}
        />
      </button>

      {uploadExpanded && (
        <div className="mb-1 ml-2 mt-0.5 border-l border-zinc-200 pl-2 dark:border-zinc-800">
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onClose();
              onLoadSample();
            }}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12.5px] text-zinc-700 transition-colors hover:bg-zinc-100/80 dark:text-zinc-200 dark:hover:bg-zinc-800/70"
          >
            <BookOpen className="h-3.5 w-3.5 shrink-0 text-blue-600 dark:text-blue-400" />
            <span className="truncate">Load sample</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onClose();
              onUploadMarkdown();
            }}
            className="mt-0.5 flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12.5px] text-zinc-700 transition-colors hover:bg-zinc-100/80 dark:text-zinc-200 dark:hover:bg-zinc-800/70"
          >
            <FileText className="h-3.5 w-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
            <span className="flex-1 truncate">Markdown</span>
            <span className="font-mono text-[10.5px] text-zinc-400">.md</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onClose();
              onUploadHtml();
            }}
            className="mt-0.5 flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[12.5px] text-zinc-700 transition-colors hover:bg-zinc-100/80 dark:text-zinc-200 dark:hover:bg-zinc-800/70"
          >
            <FileCode className="h-3.5 w-3.5 shrink-0 text-zinc-500 dark:text-zinc-400" />
            <span className="flex-1 truncate">HTML</span>
            <span className="font-mono text-[10.5px] text-zinc-400">.html</span>
          </button>
        </div>
      )}

      {/* Version history */}
      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onClose();
          onToggleHistory();
        }}
        className={`mt-0.5 flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium transition-colors ${
          historyOpen
            ? 'bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
            : 'text-zinc-900 hover:bg-zinc-100/80 dark:text-zinc-100 dark:hover:bg-zinc-800/70'
        }`}
      >
        <History className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
        <span className="flex-1">Version history</span>
      </button>

      <div className="my-1 border-t border-zinc-100 dark:border-zinc-800" />

      {/* Theme switch */}
      <button
        type="button"
        role="menuitem"
        onClick={() => {
          onToggleTheme();
          onClose();
        }}
        className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[13px] font-medium text-zinc-900 transition-colors hover:bg-zinc-100/80 dark:text-zinc-100 dark:hover:bg-zinc-800/70"
      >
        {isDark ? (
          <Sun className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
        ) : (
          <Moon className="h-4 w-4 shrink-0 text-zinc-500 dark:text-zinc-400" />
        )}
        <span className="flex-1">{isDark ? 'Light mode' : 'Dark mode'}</span>
      </button>
    </div>
  );
}
