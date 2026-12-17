import {
  Bold,
  Check,
  ChevronDown,
  ClipboardPaste,
  Code,
  Eraser,
  Highlighter,
  Italic,
  Languages,
  List,
  ListOrdered,
  Loader2,
  Palette,
  Quote,
  Redo2,
  Strikethrough,
  Superscript,
  Trash2,
  Type,
  Underline,
  Undo2,
} from 'lucide-react';
import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  filterLanguages,
  isAvailableLanguageName,
  type LanguageOption,
} from '../lib/languages';
import type { SheetFont } from '../types';

const TEXT_COLORS = [
  { label: 'Default ink', value: null, swatch: '#18181b' },
  { label: 'Cobalt', value: '#1d4ed8', swatch: '#1d4ed8' },
  { label: 'Teal', value: '#0f766e', swatch: '#0f766e' },
  { label: 'Crimson', value: '#be123c', swatch: '#be123c' },
  { label: 'Amber', value: '#b45309', swatch: '#b45309' },
  { label: 'Slate', value: '#64748b', swatch: '#64748b' },
];

const HIGHLIGHT_COLORS = [
  { label: 'Clear highlight', value: null, swatch: '#ffffff' },
  { label: 'Warm yellow', value: '#fef08a', swatch: '#fef08a' },
  { label: 'Soft mint', value: '#bbf7d0', swatch: '#bbf7d0' },
  { label: 'Light sky', value: '#bae6fd', swatch: '#bae6fd' },
  { label: 'Blush', value: '#fecdd3', swatch: '#fecdd3' },
  { label: 'Stone', value: '#e4e4e7', swatch: '#e4e4e7' },
];

const SHEET_FONTS: { id: SheetFont; label: string; previewClass: string }[] = [
  { id: 'serif', label: 'Serif', previewClass: 'font-serif' },
  { id: 'sans', label: 'Sans', previewClass: 'font-sans' },
  { id: 'mono', label: 'Mono', previewClass: 'font-mono' },
];

export interface ActiveMarks {
  bold: boolean;
  italic: boolean;
  underline: boolean;
  strikethrough: boolean;
  code: boolean;
  blockTag: string;
}

interface EditorToolbarProps {
  canUndo: boolean;
  canRedo: boolean;
  activeMarks: ActiveMarks;
  sheetFont: SheetFont;
  isEmpty: boolean;
  hasSelection: boolean;
  detectedSourceLanguage: string;
  isDetectingLanguage: boolean;
  lastTargetLanguage: string;
  isTranslating: boolean;
  translateError: string | null;
  onUndo: () => void;
  onRedo: () => void;
  onBlockChange: (tag: string) => void;
  onToggleMark: (mark: 'bold' | 'italic' | 'underline' | 'strikethrough' | 'code') => void;
  onToggleList: (type: 'ul' | 'ol') => void;
  onApplyColor: (color: string | null) => void;
  onApplyHighlight: (color: string | null) => void;
  onClearFormatting: () => void;
  onInsertFootnote: () => void;
  onOpenTranslate: () => void;
  onTranslateMenuOpenChange?: (isOpen: boolean, restoreSelection?: boolean) => void;
  onTranslate: (sourceLanguage: string, targetLanguage: string) => Promise<boolean>;
  onSheetFontChange: (font: SheetFont) => void;
  onPasteClick: () => void;
  onClearDoc: () => void;
}

interface LanguageInputProps {
  label: string;
  placeholder: string;
  value: string;
  inputRef?: React.RefObject<HTMLInputElement | null>;
  isDetecting?: boolean;
  suggestions: LanguageOption[];
  suggestionsOpen: boolean;
  activeIndex: number;
  listboxId: string;
  onChange: (nextValue: string) => void;
  onOpenSuggestions: () => void;
  onCloseSuggestions: () => void;
  onMoveIndex: (delta: number) => void;
  onPickLanguage: (name: string) => void;
  onSubmitReady: () => void;
}

function LanguageInput({
  label,
  placeholder,
  value,
  inputRef,
  isDetecting = false,
  suggestions,
  suggestionsOpen,
  activeIndex,
  listboxId,
  onChange,
  onOpenSuggestions,
  onCloseSuggestions,
  onMoveIndex,
  onPickLanguage,
  onSubmitReady,
}: LanguageInputProps) {
  const inputId = useId();
  const fallbackRef = useRef<HTMLInputElement>(null);
  const resolvedRef = inputRef ?? fallbackRef;

  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <label
          htmlFor={inputId}
          className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400"
        >
          {label}
        </label>
        {isDetecting && (
          <span className="inline-flex items-center gap-1 text-[10px] text-zinc-400 dark:text-zinc-500">
            <Loader2 className="h-2.5 w-2.5 animate-spin" />
            Detecting
          </span>
        )}
      </div>
      <div className="relative flex items-center">
        <input
          ref={resolvedRef}
          id={inputId}
          type="text"
          value={value}
          placeholder={placeholder}
          autoComplete="off"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={suggestionsOpen && suggestions.length > 0}
          aria-controls={listboxId}
          onChange={(e) => {
            onChange(e.target.value);
            onOpenSuggestions();
          }}
          onBlur={() => {
            onCloseSuggestions();
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              if (!suggestionsOpen) {
                onOpenSuggestions();
              } else {
                onMoveIndex(1);
              }
              return;
            }
            if (e.key === 'ArrowUp') {
              if (suggestionsOpen && suggestions.length > 0) {
                e.preventDefault();
                onMoveIndex(-1);
              }
              return;
            }
            if (e.key === 'Escape') {
              if (suggestionsOpen) {
                e.preventDefault();
                e.stopPropagation();
                onCloseSuggestions();
              }
              return;
            }
            if (e.key === 'Enter') {
              if (suggestionsOpen && suggestions.length > 0) {
                e.preventDefault();
                const chosen = suggestions[activeIndex] ?? suggestions[0];
                if (chosen) {
                  onPickLanguage(chosen.name);
                }
                return;
              }
              e.preventDefault();
              onSubmitReady();
            }
          }}
          className="h-8 w-full rounded-lg border border-zinc-200 bg-zinc-50/70 pl-2.5 pr-7 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-blue-500 focus:bg-white focus:outline-none dark:border-zinc-700 dark:bg-zinc-800/70 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-blue-400 dark:focus:bg-zinc-800"
        />
        <button
          type="button"
          tabIndex={-1}
          aria-label={`Toggle ${label} language options`}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            resolvedRef.current?.focus();
            if (suggestionsOpen) {
              onCloseSuggestions();
            } else {
              onOpenSuggestions();
            }
          }}
          className="absolute right-1.5 flex h-5 w-5 items-center justify-center rounded text-zinc-400 transition-colors hover:text-zinc-600 dark:text-zinc-500 dark:hover:text-zinc-300"
        >
          <ChevronDown
            className={`h-3 w-3 transition-transform duration-150 ${
              suggestionsOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>
    </div>
  );
}

export function EditorToolbar({
  canUndo,
  canRedo,
  activeMarks,
  sheetFont,
  isEmpty,
  hasSelection,
  detectedSourceLanguage,
  isDetectingLanguage,
  lastTargetLanguage,
  isTranslating,
  translateError,
  onUndo,
  onRedo,
  onBlockChange,
  onToggleMark,
  onToggleList,
  onApplyColor,
  onApplyHighlight,
  onClearFormatting,
  onInsertFootnote,
  onOpenTranslate,
  onTranslateMenuOpenChange,
  onTranslate,
  onSheetFontChange,
  onPasteClick,
  onClearDoc,
}: EditorToolbarProps) {
  const [openMenu, setOpenMenu] = useState<'color' | 'highlight' | 'font' | 'translate' | null>(
    null
  );
  const [popoverCoords, setPopoverCoords] = useState<{ left: number; top: number }>({
    left: 0,
    top: 0,
  });
  const [isAtTop, setIsAtTop] = useState(false);
  const [sourceInput, setSourceInput] = useState('');
  const [sourceEdited, setSourceEdited] = useState(false);
  const [targetInput, setTargetInput] = useState('');
  const [suggestField, setSuggestField] = useState<'from' | 'to' | null>(null);
  const [suggestIndex, setSuggestIndex] = useState(0);
  const suggestListboxId = useId();

  const isSourceValid =
    (!sourceEdited && Boolean(sourceInput.trim())) ||
    isAvailableLanguageName(sourceInput);
  const isTargetValid = isAvailableLanguageName(targetInput);
  const canShowTranslateAction = isSourceValid && isTargetValid;

  const activeSuggestions = useMemo(() => {
    if (!suggestField) return [];
    const query = suggestField === 'from' ? sourceInput : targetInput;
    return filterLanguages(query, 6);
  }, [suggestField, sourceInput, targetInput]);

  const toolbarRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const sourceInputRef = useRef<HTMLInputElement>(null);
  const targetInputRef = useRef<HTMLInputElement>(null);
  const onTranslateMenuOpenChangeRef = useRef(onTranslateMenuOpenChange);

  useEffect(() => {
    onTranslateMenuOpenChangeRef.current = onTranslateMenuOpenChange;
  }, [onTranslateMenuOpenChange]);

  const runTranslate = (srcRaw: string, tgtRaw: string) => {
    const src = srcRaw.trim();
    const tgt = tgtRaw.trim();
    if (!src || !tgt || isTranslating) return;
    setSuggestField(null);
    setSuggestIndex(0);
    void onTranslate(src, tgt).then((ok) => {
      if (ok) {
        onTranslateMenuOpenChangeRef.current?.(false, false);
        setOpenMenu(null);
      }
    });
  };

  const submitTranslate = () => {
    if (!isSourceValid || !isTargetValid) return;
    runTranslate(sourceInput, targetInput);
  };

  const togglePopover = (
    kind: 'color' | 'highlight' | 'font' | 'translate',
    buttonEl: HTMLButtonElement
  ) => {
    if (kind === 'translate' && !hasSelection) return;
    if (openMenu === kind) {
      if (kind === 'translate') {
        onTranslateMenuOpenChangeRef.current?.(false, true);
      }
      setOpenMenu(null);
      return;
    }
    if (openMenu === 'translate') {
      onTranslateMenuOpenChangeRef.current?.(false, true);
    }
    const rect = buttonEl.getBoundingClientRect();
    const menuWidth = kind === 'translate' ? 288 : kind === 'font' ? 148 : 172;
    const menuHeight = kind === 'translate' ? 226 : kind === 'font' ? 116 : 38;
    const desiredLeft =
      kind === 'font'
        ? rect.right - menuWidth
        : rect.left + rect.width / 2 - menuWidth / 2;
    const left = Math.max(
      12,
      Math.min(desiredLeft, window.innerWidth - menuWidth - 12)
    );
    const fitsBelow = rect.bottom + 8 + menuHeight <= window.innerHeight - 12;
    const top = fitsBelow ? rect.bottom + 8 : Math.max(12, rect.top - menuHeight - 8);
    setPopoverCoords({ left, top });

    if (kind === 'translate') {
      setSourceEdited(false);
      setSourceInput(detectedSourceLanguage);
      setTargetInput(lastTargetLanguage);
      setSuggestField(null);
      setSuggestIndex(0);
      onOpenTranslate();
      onTranslateMenuOpenChangeRef.current?.(true, false);
      setOpenMenu('translate');
      window.requestAnimationFrame(() => {
        const targetEl = targetInputRef.current;
        if (!targetEl) return;
        targetEl.focus();
        if (lastTargetLanguage) {
          targetEl.select();
        }
      });
      return;
    }

    setOpenMenu(kind);
  };

  useEffect(() => {
    if (openMenu === 'translate' && !sourceEdited) {
      setSourceInput(detectedSourceLanguage);
    }
  }, [openMenu, sourceEdited, detectedSourceLanguage]);

  useEffect(() => {
    if (openMenu === 'translate' && !hasSelection) {
      onTranslateMenuOpenChangeRef.current?.(false, false);
      setOpenMenu(null);
    }
  }, [openMenu, hasSelection]);

  useEffect(() => {
    if (!openMenu) return;
    const close = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        toolbarRef.current &&
        !toolbarRef.current.contains(target) &&
        (!popoverRef.current || !popoverRef.current.contains(target))
      ) {
        if (openMenu === 'translate') {
          onTranslateMenuOpenChangeRef.current?.(false, false);
        }
        setOpenMenu(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (openMenu === 'translate') {
          onTranslateMenuOpenChangeRef.current?.(false, true);
        }
        setOpenMenu(null);
      }
    };
    const onScrollOrResize = () => {
      if (openMenu !== 'translate') {
        setOpenMenu(null);
      }
    };
    const toolbarEl = toolbarRef.current;
    window.addEventListener('mousedown', close, true);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    toolbarEl?.addEventListener('scroll', onScrollOrResize, { passive: true });
    return () => {
      window.removeEventListener('mousedown', close, true);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      toolbarEl?.removeEventListener('scroll', onScrollOrResize);
    };
  }, [openMenu]);

  useEffect(() => {
    const updateShadow = () => {
      const toolbarTop = toolbarRef.current?.getBoundingClientRect().top;
      setIsAtTop(window.scrollY > 0 && toolbarTop !== undefined && toolbarTop <= 12);
    };

    updateShadow();
    window.addEventListener('scroll', updateShadow, { passive: true });
    window.addEventListener('resize', updateShadow);
    return () => {
      window.removeEventListener('scroll', updateShadow);
      window.removeEventListener('resize', updateShadow);
    };
  }, []);

  const iconBtn = (active = false) =>
    `flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors ${
      active
        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
    }`;

  return (
    <div
      ref={toolbarRef}
      role="toolbar"
      aria-label="Formatting toolbar"
      className={`no-print sticky top-3 z-30 mx-auto mb-4 flex max-w-[840px] items-center justify-between gap-2 overflow-x-auto rounded-xl border border-zinc-200/90 px-2.5 py-1.5 backdrop-blur-md transition-[box-shadow,background-color,border-color] duration-200 ease-out ${
        isAtTop
          ? 'bg-white/95 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.18)] dark:border-zinc-800 dark:bg-zinc-900/95 dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.55)]'
          : 'bg-white dark:border-zinc-800 dark:bg-zinc-900 shadow-none'
      }`}
    >
      <div className="flex items-center gap-0.5 shrink-0">
        {/* History */}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (⌘Z)"
          aria-label="Undo"
          className={`${iconBtn(false)} disabled:opacity-30 disabled:pointer-events-none`}
        >
          <Undo2 className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (⌘⇧Z)"
          aria-label="Redo"
          className={`${iconBtn(false)} disabled:opacity-30 disabled:pointer-events-none`}
        >
          <Redo2 className="h-3.5 w-3.5" />
        </button>

        <span className="mx-1.5 h-4 w-px bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />

        {/* Block selector */}
        <select
          aria-label="Block style"
          value={
            ['h1', 'h2', 'h3', 'blockquote', 'pre'].includes(activeMarks.blockTag)
              ? activeMarks.blockTag
              : 'p'
          }
          onChange={(e) => onBlockChange(e.target.value)}
          className="h-8 rounded-md bg-transparent px-2 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 focus:outline-none dark:text-zinc-200 dark:hover:bg-zinc-800"
        >
          <option value="p" className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
            Body
          </option>
          <option value="h1" className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
            Heading 1
          </option>
          <option value="h2" className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
            Heading 2
          </option>
          <option value="h3" className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
            Heading 3
          </option>
          <option
            value="blockquote"
            className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
          >
            Quote
          </option>
          <option value="pre" className="bg-white text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100">
            Code block
          </option>
        </select>

        <span className="mx-1.5 h-4 w-px bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />

        {/* Inline styles */}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onToggleMark('bold')}
          title="Bold (⌘B)"
          aria-label="Bold"
          aria-pressed={activeMarks.bold}
          className={iconBtn(activeMarks.bold)}
        >
          <Bold className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onToggleMark('italic')}
          title="Italic (⌘I)"
          aria-label="Italic"
          aria-pressed={activeMarks.italic}
          className={iconBtn(activeMarks.italic)}
        >
          <Italic className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onToggleMark('underline')}
          title="Underline (⌘U)"
          aria-label="Underline"
          aria-pressed={activeMarks.underline}
          className={iconBtn(activeMarks.underline)}
        >
          <Underline className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onToggleMark('strikethrough')}
          title="Strikethrough"
          aria-label="Strikethrough"
          aria-pressed={activeMarks.strikethrough}
          className={iconBtn(activeMarks.strikethrough)}
        >
          <Strikethrough className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onToggleMark('code')}
          title="Inline code"
          aria-label="Inline code"
          aria-pressed={activeMarks.code}
          className={iconBtn(activeMarks.code)}
        >
          <Code className="h-3.5 w-3.5" />
        </button>

        {/* Text color */}
        <div className="relative">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => togglePopover('color', e.currentTarget)}
            title="Text color"
            aria-label="Text color"
            aria-haspopup="dialog"
            aria-expanded={openMenu === 'color'}
            className={iconBtn(openMenu === 'color')}
          >
            <Palette className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Highlight */}
        <div className="relative">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={(e) => togglePopover('highlight', e.currentTarget)}
            title="Highlight"
            aria-label="Highlight"
            aria-haspopup="dialog"
            aria-expanded={openMenu === 'highlight'}
            className={iconBtn(openMenu === 'highlight')}
          >
            <Highlighter className="h-3.5 w-3.5" />
          </button>
        </div>

        <span className="mx-1.5 h-4 w-px bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />

        {/* Lists & Quote */}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onToggleList('ul')}
          title="Bullet list"
          aria-label="Bullet list"
          className={iconBtn(false)}
        >
          <List className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onToggleList('ol')}
          title="Numbered list"
          aria-label="Numbered list"
          className={iconBtn(false)}
        >
          <ListOrdered className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() =>
            onBlockChange(activeMarks.blockTag === 'blockquote' ? 'p' : 'blockquote')
          }
          title="Blockquote"
          aria-label="Blockquote"
          className={iconBtn(activeMarks.blockTag === 'blockquote')}
        >
          <Quote className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onInsertFootnote}
          title="Insert footnote (⌘⇧F)"
          aria-label="Insert footnote"
          className={iconBtn(false)}
        >
          <Superscript className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={onClearFormatting}
          title="Clear formatting"
          aria-label="Clear formatting"
          className={iconBtn(false)}
        >
          <Eraser className="h-3.5 w-3.5" />
        </button>

        <span className="mx-1.5 h-4 w-px bg-zinc-200 dark:bg-zinc-800" aria-hidden="true" />

        {/* Translate selection */}
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => togglePopover('translate', e.currentTarget)}
          disabled={!hasSelection}
          title={hasSelection ? 'Translate selected text' : 'Select text to translate'}
          aria-label="Translate selection"
          aria-haspopup="dialog"
          aria-expanded={openMenu === 'translate'}
          className={`${iconBtn(openMenu === 'translate')} disabled:opacity-30 disabled:pointer-events-none`}
        >
          <Languages className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Right utilities: Typeface dropdown, Paste, Clear */}
      <div className="flex items-center gap-1 shrink-0">
        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => togglePopover('font', e.currentTarget)}
          title={`Font style (${SHEET_FONTS.find((f) => f.id === sheetFont)?.label ?? sheetFont})`}
          aria-label="Font style"
          aria-haspopup="menu"
          aria-expanded={openMenu === 'font'}
          className={`flex h-8 shrink-0 items-center gap-1 rounded-md px-2 transition-colors ${
            openMenu === 'font'
              ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
              : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100'
          }`}
        >
          <Type className="h-3.5 w-3.5" />
          <ChevronDown
            className={`h-3 w-3 opacity-70 transition-transform duration-150 ${
              openMenu === 'font' ? 'rotate-180' : ''
            }`}
          />
        </button>

        <button
          type="button"
          onClick={onPasteClick}
          title="Paste from clipboard"
          aria-label="Paste"
          className="flex h-8 items-center gap-1.5 rounded-md px-2.5 text-xs font-medium text-zinc-600 whitespace-nowrap shrink-0 transition-colors hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
        >
          <ClipboardPaste className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onClearDoc}
          disabled={isEmpty}
          title="Clear page"
          aria-label="Clear page"
          className={`${iconBtn(false)} disabled:opacity-30 disabled:pointer-events-none`}
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>

      </div>

      {openMenu &&
        createPortal(
          openMenu === 'translate' ? (
            <div
              ref={popoverRef}
              data-toolbar-popover="true"
              role="dialog"
              aria-label="Translate selected text"
              style={{ left: popoverCoords.left, top: popoverCoords.top }}
              className="no-print recto-pop fixed z-50 w-[288px] rounded-xl border border-zinc-200 bg-white p-3 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.22)] dark:border-zinc-700 dark:bg-zinc-900 dark:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.75)]"
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitTranslate();
                }}
                className="flex flex-col gap-2.5"
              >
                <LanguageInput
                  label="From"
                  placeholder="Detected language"
                  value={sourceInput}
                  inputRef={sourceInputRef}
                  isDetecting={isDetectingLanguage && !sourceEdited}
                  suggestions={suggestField === 'from' ? activeSuggestions : []}
                  suggestionsOpen={suggestField === 'from'}
                  activeIndex={suggestIndex}
                  listboxId={suggestListboxId}
                  onChange={(val) => {
                    setSourceEdited(true);
                    setSourceInput(val);
                  }}
                  onOpenSuggestions={() => {
                    setSuggestField('from');
                    setSuggestIndex(0);
                  }}
                  onCloseSuggestions={() => {
                    setSuggestField((cur) => (cur === 'from' ? null : cur));
                  }}
                  onMoveIndex={(delta) => {
                    if (activeSuggestions.length === 0) return;
                    setSuggestIndex(
                      (prev) =>
                        (prev + delta + activeSuggestions.length) %
                        activeSuggestions.length
                    );
                  }}
                  onPickLanguage={(name) => {
                    setSourceEdited(true);
                    setSourceInput(name);
                    setSuggestField(null);
                    setSuggestIndex(0);
                    if (!isTargetValid) {
                      targetInputRef.current?.focus();
                    }
                  }}
                  onSubmitReady={submitTranslate}
                />

                <LanguageInput
                  label="To"
                  placeholder="Target language"
                  value={targetInput}
                  inputRef={targetInputRef}
                  suggestions={suggestField === 'to' ? activeSuggestions : []}
                  suggestionsOpen={suggestField === 'to'}
                  activeIndex={suggestIndex}
                  listboxId={suggestListboxId}
                  onChange={(val) => setTargetInput(val)}
                  onOpenSuggestions={() => {
                    setSuggestField('to');
                    setSuggestIndex(0);
                  }}
                  onCloseSuggestions={() => {
                    setSuggestField((cur) => (cur === 'to' ? null : cur));
                  }}
                  onMoveIndex={(delta) => {
                    if (activeSuggestions.length === 0) return;
                    setSuggestIndex(
                      (prev) =>
                        (prev + delta + activeSuggestions.length) %
                        activeSuggestions.length
                    );
                  }}
                  onPickLanguage={(name) => {
                    setTargetInput(name);
                    setSuggestField(null);
                    setSuggestIndex(0);
                    if (isSourceValid) {
                      runTranslate(sourceInput, name);
                    } else {
                      sourceInputRef.current?.focus();
                    }
                  }}
                  onSubmitReady={submitTranslate}
                />

                {suggestField && activeSuggestions.length > 0 && (
                  <ul
                    id={suggestListboxId}
                    role="listbox"
                    aria-label="Language suggestions"
                    className="max-h-32 overflow-y-auto rounded-lg border border-zinc-200 bg-zinc-50/80 p-1 dark:border-zinc-700 dark:bg-zinc-800/80"
                  >
                    {activeSuggestions.map((lang, idx) => {
                      const isHighlighted = idx === suggestIndex;
                      return (
                        <li
                          key={lang.code}
                          role="option"
                          aria-selected={isHighlighted}
                        >
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              if (suggestField === 'from') {
                                setSourceEdited(true);
                                setSourceInput(lang.name);
                                setSuggestField(null);
                                setSuggestIndex(0);
                                if (!isTargetValid) {
                                  targetInputRef.current?.focus();
                                }
                              } else {
                                setTargetInput(lang.name);
                                setSuggestField(null);
                                setSuggestIndex(0);
                                if (isSourceValid) {
                                  runTranslate(sourceInput, lang.name);
                                } else {
                                  sourceInputRef.current?.focus();
                                }
                              }
                            }}
                            onMouseEnter={() => setSuggestIndex(idx)}
                            className={`flex w-full items-center justify-between rounded-md px-2 py-1 text-left text-xs transition-colors ${
                              isHighlighted
                                ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                                : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-200 dark:hover:bg-zinc-700/70'
                            }`}
                          >
                            <span>{lang.name}</span>
                            <span className="font-mono text-[10px] uppercase text-zinc-400 dark:text-zinc-500">
                              {lang.code}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {translateError && (
                  <p className="rounded-md bg-rose-50 px-2.5 py-1.5 text-[11px] leading-snug text-rose-700 dark:bg-rose-950/50 dark:text-rose-300">
                    {translateError}
                  </p>
                )}

                {canShowTranslateAction ? (
                  <button
                    type="submit"
                    disabled={isTranslating}
                    className="mt-0.5 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-900 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800 disabled:pointer-events-none disabled:opacity-40 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
                  >
                    {isTranslating ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Translating…</span>
                      </>
                    ) : (
                      <>
                        <Languages className="h-3.5 w-3.5" />
                        <span>Translate</span>
                      </>
                    )}
                  </button>
                ) : (
                  isTranslating && (
                    <div className="mt-0.5 flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-zinc-100 px-3 text-xs font-medium text-zinc-600 dark:bg-zinc-800 dark:text-zinc-300">
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Translating…</span>
                    </div>
                  )
                )}
              </form>
            </div>
          ) : openMenu === 'font' ? (
            <div
              ref={popoverRef}
              role="menu"
              aria-label="Font style"
              onMouseDown={(e) => e.preventDefault()}
              style={{ left: popoverCoords.left, top: popoverCoords.top }}
              className="no-print recto-pop fixed z-50 w-[148px] rounded-xl border border-zinc-200 bg-white p-1 shadow-[0_12px_32px_-10px_rgba(0,0,0,0.2)] dark:border-zinc-700 dark:bg-zinc-900 dark:shadow-[0_14px_36px_-10px_rgba(0,0,0,0.7)]"
            >
              {SHEET_FONTS.map((f) => {
                const active = sheetFont === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    onClick={() => {
                      onSheetFontChange(f.id);
                      setOpenMenu(null);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                      active
                        ? 'bg-zinc-100 font-medium text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100'
                        : 'text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
                    }`}
                  >
                    <span className={f.previewClass}>{f.label}</span>
                    {active && (
                      <Check className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              ref={popoverRef}
              role="dialog"
              aria-label={openMenu === 'color' ? 'Text color' : 'Highlight color'}
              onMouseDown={(e) => e.preventDefault()}
              style={{ left: popoverCoords.left, top: popoverCoords.top }}
              className="no-print recto-pop fixed z-50 flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-white p-2 shadow-[0_12px_32px_-10px_rgba(0,0,0,0.2)] dark:border-zinc-700 dark:bg-zinc-900 dark:shadow-[0_14px_36px_-10px_rgba(0,0,0,0.7)]"
            >
              {openMenu === 'color'
                ? TEXT_COLORS.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      title={c.label}
                      aria-label={c.label}
                      onClick={() => {
                        onApplyColor(c.value);
                        setOpenMenu(null);
                      }}
                      className="h-5 w-5 rounded-full border border-zinc-300 transition-transform hover:scale-110 dark:border-zinc-600"
                      style={{ backgroundColor: c.swatch }}
                    />
                  ))
                : HIGHLIGHT_COLORS.map((c) => (
                    <button
                      key={c.label}
                      type="button"
                      title={c.label}
                      aria-label={c.label}
                      onClick={() => {
                        onApplyHighlight(c.value);
                        setOpenMenu(null);
                      }}
                      className="relative h-5 w-5 rounded-full border border-zinc-300 transition-transform hover:scale-110 dark:border-zinc-600"
                      style={{ backgroundColor: c.swatch }}
                    >
                      {!c.value && (
                        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-zinc-500">
                          /
                        </span>
                      )}
                    </button>
                  ))}
            </div>
          ),
          document.body
        )}
    </div>
  );
}
