/**
 * dictionaryService — Free Dictionary API integration (Activity 1 & 2).
 *
 * Responsibilities:
 *  - HTTP GET via axios (required by project spec)
 *  - Normalize API/transport errors into typed Error messages
 *  - Transform raw JSON into a flat object the UI can render
 *
 * Endpoint: GET https://api.dictionaryapi.dev/api/v2/entries/en/{word}
 */
import axios from 'axios';

const BASE_URL = 'https://api.dictionaryapi.dev/api/v2/entries/en';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log(`[API] GET ${config.baseURL}/${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Map axios failures to stable error codes consumed by getErrorInfo() (Activity 5)
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with a status outside 2xx
      const status = error.response.status;
      if (status === 404) {
        throw new Error('WORD_NOT_FOUND');
      } else {
        throw new Error(`SERVER_ERROR_${status}`);
      }
    } else if (error.request) {
      // Request was made but no response received
      throw new Error('NETWORK_ERROR');
    } else {
      throw new Error('REQUEST_SETUP_ERROR');
    }
  }
);

/**
 * Fetch word definition from the Free Dictionary API
 * @param {string} word - The word to search for
 * @returns {Promise<Array>} - Array of word entries
 */
export const fetchWordDefinition = async (word) => {
  if (!word || typeof word !== 'string' || word.trim() === '') {
    throw new Error('INVALID_INPUT');
  }

  const cleanWord = word.trim().toLowerCase();

  try {
    const response = await apiClient.get(`/${encodeURIComponent(cleanWord)}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

/**
 * Activity 3: label multiple audio URLs (e.g. route-uk.mp3 / route-us.mp3).
 * Falls back to phonetic text or "Pronunciation N" when region cannot be inferred.
 */
const inferPronunciationLabel = (audioUrl, text, existingVariants) => {
  const url = (audioUrl || '').toLowerCase();
  let base = null;

  if (url.includes('-uk.') || url.includes('_uk.') || url.includes('/uk-')) {
    base = 'UK';
  } else if (url.includes('-us.') || url.includes('_us.') || url.includes('/us-')) {
    base = 'US';
  } else if (url.includes('-au.') || url.includes('_au.')) {
    base = 'AU';
  }

  if (!base) {
    const textLower = (text || '').toLowerCase();
    if (/\buk\b/.test(textLower)) base = 'UK';
    else if (/\bus\b/.test(textLower) || textLower.includes('american')) base = 'US';
  }

  if (base) {
    const duplicates = existingVariants.filter((v) => v.label === base || v.label.startsWith(`${base} `));
    return duplicates.length > 0 ? `${base} ${duplicates.length + 1}` : base;
  }

  if (text?.trim()) return text.trim();
  return `Pronunciation ${existingVariants.length + 1}`;
};

/**
 * Build deduplicated pronunciation variants with labels
 */
const buildPronunciationVariants = (phonetics) => {
  const seen = new Set();
  const variants = [];

  (phonetics || []).forEach((p) => {
    const audio = p.audio?.trim();
    if (!audio || seen.has(audio)) return;

    seen.add(audio);
    variants.push({
      label: inferPronunciationLabel(audio, p.text, variants),
      text: p.text || '',
      audio,
      sourceUrl: p.sourceUrl || '',
    });
  });

  return variants;
};

/**
 * Parse the API response into a structured format for display
 * @param {Array} data - Raw API response array
 * @returns {Object} - Parsed word data
 */
export const parseWordData = (data) => {
  if (!data || !Array.isArray(data) || data.length === 0) {
    throw new Error('INVALID_DATA');
  }

  const entry = data[0];

  // Extract word
  const word = entry.word || '';

  // Extract phonetics (filter for ones with audio or text)
  const phonetics = (entry.phonetics || []).map((p) => ({
    text: p.text || '',
    audio: p.audio || '',
    sourceUrl: p.sourceUrl || '',
  }));

  // Get the best phonetic text (first non-empty)
  const phoneticText =
    phonetics.find((p) => p.text)?.text ||
    entry.phonetic ||
    '';

  // Hero speaker uses the first available URL; full list lives in pronunciationVariants
  const audioUrl =
    phonetics.find((p) => p.audio && p.audio.trim() !== '')?.audio || '';

  const pronunciationVariants = buildPronunciationVariants(phonetics);

  const allAudioUrls = pronunciationVariants.map((v) => v.audio);

  // Extract meanings
  const meanings = (entry.meanings || []).map((meaning) => ({
    partOfSpeech: meaning.partOfSpeech || '',
    definitions: (meaning.definitions || []).map((def) => ({
      definition: def.definition || '',
      example: def.example || '',
      synonyms: def.synonyms || [],
      antonyms: def.antonyms || [],
    })),
    synonyms: meaning.synonyms || [],
    antonyms: meaning.antonyms || [],
  }));

  // Extract source URLs
  const sourceUrls = entry.sourceUrls || [];

  return {
    word,
    phonetic: phoneticText,
    phonetics,
    pronunciationVariants,
    audioUrl,
    allAudioUrls,
    meanings,
    sourceUrls,
    origin: entry.origin || '',
    rawData: data,
  };
};

/**
 * Map Error.message codes to UI-friendly objects (Activity 5).
 * Used for API failures (WORD_NOT_FOUND, NETWORK_ERROR) and parse errors (INVALID_DATA).
 * Validation errors from searchValidation.js use the same shape via type: 'validation'.
 */
export const getErrorInfo = (error) => {
  const message = error?.message || '';

  switch (message) {
    case 'WORD_NOT_FOUND':
      return {
        title: 'Word Not Found',
        message:
          'Sorry, we couldn\'t find a definition for that word. Please check the spelling and try again.',
        icon: 'search-off',
        type: 'notFound',
      };
    case 'NETWORK_ERROR':
      return {
        title: 'No Internet Connection',
        message:
          'Please check your internet connection and try again.',
        icon: 'wifi-off',
        type: 'network',
      };
    case 'INVALID_INPUT':
      return {
        title: 'Empty Search',
        message: 'Please enter a word to search.',
        icon: 'edit',
        type: 'validation',
      };
    case 'REQUEST_SETUP_ERROR':
      return {
        title: 'Request Failed',
        message: 'Something went wrong while setting up your request. Please try again.',
        icon: 'error-outline',
        type: 'error',
      };
    case 'INVALID_DATA':
      return {
        title: 'Invalid Response',
        message:
          'The dictionary returned data we could not read. Please try again or search for a different word.',
        icon: 'error-outline',
        type: 'error',
      };
    default:
      if (message.startsWith('SERVER_ERROR_')) {
        return {
          title: 'Server Error',
          message: 'The server encountered an error. Please try again later.',
          icon: 'cloud-off',
          type: 'server',
        };
      }
      return {
        title: 'Unexpected Error',
        message: 'An unexpected error occurred. Please try again.',
        icon: 'error-outline',
        type: 'error',
      };
  }
};
