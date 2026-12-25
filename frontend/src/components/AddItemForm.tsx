import { useState, useRef } from 'react';
import { useList } from '../context/ListContext';
import { useI18n } from '../context/I18nContext';
import AutocompleteDropdown from './AutocompleteDropdown';
import autocompleteService from '../services/autocomplete';
import { withViewTransition } from '../utils/viewTransition';

// Only show the character counter when the limit is getting close, to keep the mobile bar compact
const COUNTER_VISIBLE_FROM = 400;

const AddItemForm = () => {
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const blurTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { addItem } = useList();
  const { t } = useI18n();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const trimmedText = text.trim();
    if (!trimmedText || isSubmitting) return;

    // Focus before any await so mobile keyboards stay open
    inputRef.current?.focus();

    setIsSubmitting(true);
    setError(null);
    setText('');
    setShowDropdown(false);
    
    try {
      // The optimistic update runs inside a view transition so the new row animates in
      await new Promise<void>((resolve, reject) => {
        withViewTransition(() => {
          addItem(trimmedText).then(resolve, reject);
        });
      });
      autocompleteService.addItem(trimmedText);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Failed to add item';
      setError(message);
      // Don't overwrite anything typed while saving
      setText(current => current || text);
      console.error('Failed to add item:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newText = e.target.value;
    setText(newText);
    if (error) setError(null); // Clear error when user starts typing
    
    // Show dropdown if text length >= 1, otherwise hide
    if (newText.length >= 1) {
      const sug = autocompleteService.getSuggestions(newText);
      setSuggestions(sug);
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  };

  const handleSuggestionSelect = (selectedText: string) => {
    setText(selectedText);
    setShowDropdown(false);
    inputRef.current?.focus();
  };

  const handleDismiss = () => {
    setShowDropdown(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      setShowDropdown(false);
    }
  };

  const handleBlur = () => {
    // Delay to allow suggestion click to register before dropdown hides
    blurTimeoutRef.current = setTimeout(() => {
      setShowDropdown(false);
    }, 150);
  };

  const handleInputMouseDown = () => {
    // Clear blur timeout if user clicks on input while blur was pending
    if (blurTimeoutRef.current) {
      clearTimeout(blurTimeoutRef.current);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="flex-1 relative" onMouseDown={handleInputMouseDown}>
          <input
            ref={inputRef}
            type="text"
            value={text}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            onMouseDown={handleInputMouseDown}
            placeholder={t('placeholders.addNewItem')}
            className={`w-full px-4 py-3 md:px-3.5 md:py-2.5 bg-white dark:bg-gray-700/80 text-gray-900 dark:text-gray-100 border rounded-xl focus:outline-hidden focus:ring-2 transition-all text-base md:text-sm shadow-xs ${
              error 
                ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                : 'border-gray-300 dark:border-gray-600 focus:ring-blue-500 focus:border-transparent'
            }`}
            maxLength={500}
            enterKeyHint="done"
            autoComplete="off"
            data-testid="add-item-input"
          />
          <AutocompleteDropdown
            suggestions={suggestions}
            onSelect={handleSuggestionSelect}
            onDismiss={handleDismiss}
            visible={showDropdown}
            highlightPrefix={text}
          />
        </div>
        <button
          type="submit"
          disabled={!text.trim() || isSubmitting}
          onMouseDown={(e) => e.preventDefault()}
          className="px-5 py-3 md:px-4 md:py-2.5 bg-linear-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 active:from-blue-800 active:to-blue-900 disabled:from-gray-400 disabled:to-gray-400 dark:disabled:from-gray-600 dark:disabled:to-gray-600 text-white font-semibold rounded-xl shadow-xs hover:shadow-lift disabled:shadow-none transition-all flex items-center gap-2 text-base md:text-sm"
          data-testid="add-item-button"
        >
          {isSubmitting && (
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
          )}
{isSubmitting ? t('buttons.creating') : t('buttons.addItem')}
        </button>
      </form>
      
      {error && (
        <div className="mt-2 p-2 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-md">
          <p className="text-sm text-red-800 dark:text-red-300">{error}</p>
        </div>
      )}
      
      {text.length >= COUNTER_VISIBLE_FROM && (
        <div className="mt-1 text-xs text-gray-500 dark:text-gray-500" aria-live="polite">
          {text.length}/500 {t('messages.characters', {}, 'characters')}
        </div>
      )}
    </div>
  );
};

export default AddItemForm;