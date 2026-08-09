'use client';

import { useRef, useState, useEffect, useId, useCallback } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';

export interface SelectOption {
  value: string;
  label: string;
}

interface CustomSelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  'aria-label'?: string;
  className?: string;
  width?: string; // e.g. 'w-52'
}

/**
 * CustomSelect — brand-consistent dropdown replacing native <select>.
 * Fully keyboard navigable: Arrow keys move focus, Enter selects, Escape closes.
 * Uses Framer Motion for the open/close transition (150ms — matches micro-interaction standard).
 * All hover/selected states use design tokens: no browser-default OS blue.
 */
export function CustomSelect({
  id,
  value,
  onChange,
  options,
  placeholder,
  'aria-label': ariaLabel,
  className = '',
  width = 'w-full',
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const uid = useId();
  const buttonId = id ?? `custom-select-${uid}`;
  const listId = `${buttonId}-listbox`;

  const selectedOption = options.find((o) => o.value === value);
  const displayLabel = selectedOption?.label ?? placeholder ?? options[0]?.label ?? '';

  // Close on outside click or focus leaving container
  useEffect(() => {
    if (!open) return;
    function handler(e: MouseEvent | FocusEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setFocusedIndex(-1);
      }
    }
    document.addEventListener('mousedown', handler);
    document.addEventListener('focusin', handler);
    return () => {
      document.removeEventListener('mousedown', handler);
      document.removeEventListener('focusin', handler);
    };
  }, [open]);

  // Scroll focused item into view
  useEffect(() => {
    if (!open || focusedIndex < 0) return;
    const item = listRef.current?.children[focusedIndex] as HTMLElement | undefined;
    item?.scrollIntoView({ block: 'nearest' });
  }, [focusedIndex, open]);

  // Seed focusedIndex when opening
  const handleToggle = useCallback(() => {
    setOpen((prev) => {
      if (!prev) {
        const idx = options.findIndex((o) => o.value === value);
        setFocusedIndex(idx >= 0 ? idx : 0);
      } else {
        setFocusedIndex(-1);
      }
      return !prev;
    });
  }, [options, value]);

  function handleKeyDown(e: React.KeyboardEvent) {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleToggle();
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      setOpen(false);
      setFocusedIndex(-1);
      containerRef.current?.querySelector<HTMLButtonElement>('[role="combobox"]')?.focus();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusedIndex((i) => Math.min(i + 1, options.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusedIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (focusedIndex >= 0) {
        onChange(options[focusedIndex].value);
        setOpen(false);
        setFocusedIndex(-1);
      }
    } else if (e.key === 'Home') {
      e.preventDefault();
      setFocusedIndex(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setFocusedIndex(options.length - 1);
    }
  }

  return (
    <div
      ref={containerRef}
      className={`relative ${width} ${className}`}
      onKeyDown={handleKeyDown}
    >
      {/* ── Trigger button ── */}
      <button
        id={buttonId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={ariaLabel}
        aria-activedescendant={focusedIndex >= 0 ? `${listId}-opt-${focusedIndex}` : undefined}
        onClick={handleToggle}
        className={[
          'flex items-center justify-between gap-2 h-11 pl-4 pr-3 rounded-xl',
          'border border-card-border bg-canvas text-sm text-primary',
          'cursor-pointer transition-colors duration-150 w-full text-left',
          'focus:outline-none focus:border-deep-green focus:ring-2 focus:ring-deep-green/15',
          open ? 'border-deep-green ring-2 ring-deep-green/15' : '',
        ].join(' ')}
      >
        <span className="truncate">{displayLabel}</span>
        <ChevronDown
          className={`w-4 h-4 text-muted shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {/* ── Dropdown panel ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="absolute z-50 mt-1.5 w-full min-w-[11rem] rounded-xl border border-card-border bg-canvas shadow-lg overflow-hidden"
            style={{ boxShadow: 'var(--shadow-md)' }}
          >
            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              aria-label={ariaLabel}
              className="max-h-60 overflow-y-auto py-1 focus:outline-none"
              tabIndex={-1}
            >
              {options.map((opt, idx) => {
                const isSelected = opt.value === value;
                const isFocused = idx === focusedIndex;
                return (
                  <li
                    key={opt.value}
                    id={`${listId}-opt-${idx}`}
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setFocusedIndex(idx)}
                    onMouseLeave={() => setFocusedIndex(-1)}
                    onClick={() => {
                      onChange(opt.value);
                      setOpen(false);
                      setFocusedIndex(-1);
                    }}
                    className={[
                      'flex items-center justify-between gap-2 px-4 py-2.5 text-sm cursor-pointer transition-colors duration-100 select-none',
                      isSelected ? 'text-deep-green font-medium' : 'text-primary',
                      isFocused ? 'bg-soft-stone' : '',
                    ].join(' ')}
                  >
                    <span>{opt.label}</span>
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-deep-green shrink-0" aria-hidden="true" />
                    )}
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
