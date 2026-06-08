/**
 * Client-side input validation (Activity 1 & 5).
 *
 * Runs BEFORE any HTTP request. Returns an error object shaped like API errors
 * so HomeScreen and ErrorView can display it consistently.
 *
 * Check order matters: empty → multiple words → digits → symbols.
 */
export const validateSearchInput = (word) => {
  const trimmed = word?.trim();

  // Empty Search
  if (!trimmed) {
    return {
      title: 'Empty Search',
      message: 'Please enter a word to search.',
      icon: 'edit',
      type: 'validation',
    };
  }

  // Reject sentences like "hello world"
  const tokens = trimmed.split(/\s+/).filter(Boolean);
  if (tokens.length > 1) {
    return {
      title: 'Invalid Search',
      message: 'Please search for one word, not a sentence.',
      icon: 'edit',
      type: 'validation',
    };
  }

  // Reject numbers e.g. "42", "hello123"
  if (/\d/.test(trimmed)) {
    return {
      title: 'Invalid Search',
      message: 'Please search for a word instead of numbers.',
      icon: 'edit',
      type: 'validation',
    };
  }

  // Allow letters, hyphens, and apostrophes (e.g. well-being, don't)
  if (/[^a-zA-Z'-]/.test(trimmed)) {
    return {
      title: 'Invalid Search',
      message: 'Please search for a word instead of numbers.',
      icon: 'edit',
      type: 'validation',
    };
  }

  return null;
};
