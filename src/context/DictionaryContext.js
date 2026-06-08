/**
 * DictionaryContext — global app state for LexiTech Dictionary.
 *
 * Owns: current word result, loading/error flags, search query, and history.
 * All screens read/write dictionary data through useDictionary() — never call
 * the API directly from UI components.
 *
 * Data flow: UI → searchWord() → validate → axios → parseWordData → setCurrentWord
 */
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useRef,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  fetchWordDefinition,
  parseWordData,
  getErrorInfo,
} from '../services/dictionaryService';
import { validateSearchInput } from '../utils/searchValidation';

const DictionaryContext = createContext(null);

const MAX_HISTORY = 50;
const HISTORY_STORAGE_KEY = 'searchHistory';

export const DictionaryProvider = ({ children }) => {
  const [currentWord, setCurrentWord] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchHistory, setSearchHistory] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  // Prevents saving [] to AsyncStorage before we've loaded stored history on cold start
  const historyHydratedRef = useRef(false);

  // Activity 4: restore search history when the app launches
  useEffect(() => {
    const loadHistory = async () => {
      try {
        const stored = await AsyncStorage.getItem(HISTORY_STORAGE_KEY);
        if (stored) setSearchHistory(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to load history', e);
      } finally {
        historyHydratedRef.current = true;
      }
    };
    loadHistory();
  }, []);

  // Persist history whenever the in-memory list changes (add / remove / clear)
  useEffect(() => {
    if (!historyHydratedRef.current) return;

    const saveHistory = async () => {
      try {
        await AsyncStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(searchHistory));
      } catch (e) {
        console.error('Failed to save history', e);
      }
    };
    saveHistory();
  }, [searchHistory]);

  /**
   * Add a word to history (no duplicates, newest first)
   */
  const addToHistory = useCallback((word) => {
    setSearchHistory((prev) => {
      const filtered = prev.filter(
        (item) => item.toLowerCase() !== word.toLowerCase()
      );
      const updated = [word, ...filtered];
      return updated.slice(0, MAX_HISTORY);
    });
  }, []);

  /**
   * Remove a word from history
   */
  const removeFromHistory = useCallback((word) => {
    setSearchHistory((prev) =>
      prev.filter((item) => item.toLowerCase() !== word.toLowerCase())
    );
  }, []);

  /**
   * Clear all search history
   */
  const clearHistory = useCallback(() => {
    setSearchHistory([]);
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  /**
   * Central search entry point (Activity 1).
   *
   * @param {string} word - Raw input from SearchBar or history tap
   * @param {Function|null} navigate - Stack navigate fn; pass null when already on WordDetail
   * @returns {boolean} true if lookup succeeded
   *
   * Note: validation runs before any network call. History is only updated on success.
   * On API errors we still navigate when `navigate` is provided so ErrorView can show.
   */
  const searchWord = useCallback(
    async (word, navigate) => {
      const validationError = validateSearchInput(word);
      if (validationError) {
        setError(validationError);
        return false; // No API request — keeps user on current screen when navigate is null
      }

      const trimmed = word.trim();

      setLoading(true);
      setError(null);
      setSearchQuery(trimmed);

      try {
        const rawData = await fetchWordDefinition(trimmed);
        let parsed;
        try {
          parsed = parseWordData(rawData);
        } catch (parseErr) {
          // Malformed JSON shape — map to a user-friendly INVALID_DATA message
          throw parseErr instanceof Error ? parseErr : new Error('INVALID_DATA');
        }
        setCurrentWord(parsed);
        addToHistory(parsed.word); // Activity 4: only successful lookups enter history
        setLoading(false);
        if (navigate) navigate('WordDetail');
        return true;
      } catch (err) {
        const errorInfo = getErrorInfo(
          err instanceof Error ? err : new Error('REQUEST_SETUP_ERROR')
        );
        setError(errorInfo);
        setCurrentWord(null);
        setLoading(false);
        if (navigate) navigate('WordDetail'); // Activity 5: show error UI on detail screen
        return false;
      }
    },
    [addToHistory]
  );

  return (
    <DictionaryContext.Provider
      value={{
        currentWord,
        loading,
        error,
        searchHistory,
        searchQuery,
        setSearchQuery,
        searchWord,
        addToHistory,
        removeFromHistory,
        clearHistory,
        clearError,
      }}
    >
      {children}
    </DictionaryContext.Provider>
  );
};

export const useDictionary = () => {
  const ctx = useContext(DictionaryContext);
  if (!ctx) {
    throw new Error('useDictionary must be used within a DictionaryProvider');
  }
  return ctx;
};
