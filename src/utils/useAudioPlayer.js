/**
 * useAudioPlayer — expo-av wrapper for pronunciation playback (Activity 3).
 *
 * Tracks activeUrl so multiple UK/US buttons know which one is playing.
 * WordDetailScreen shows Alert when error is set; user can tap again to retry.
 */
import { useState, useEffect, useRef, useCallback } from 'react';
import { Audio } from 'expo-av';

const useAudioPlayer = () => {
  const soundRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  // Which pronunciation URL is loaded — needed when word has UK + US variants
  const [activeUrl, setActiveUrl] = useState(null);

  // Release native audio resources when the hook unmounts
  useEffect(() => {
    return () => {
      if (soundRef.current) {
        soundRef.current.unloadAsync().catch(() => {});
      }
    };
  }, []);

  const onPlaybackStatusUpdate = useCallback((status) => {
    if (status.isLoaded) {
      setIsPlaying(status.isPlaying);
      setIsPaused(!status.isPlaying && status.positionMillis > 0 && !status.didJustFinish);
      if (status.didJustFinish) {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveUrl(null);
      }
    } else if (status.error) {
      setError('Playback error: ' + status.error);
      setIsPlaying(false);
      setIsPaused(false);
      setIsLoading(false);
      setActiveUrl(null);
    }
  }, []);

  const playAudio = useCallback(
    async (url) => {
      if (!url) {
        setError('No audio URL provided');
        return;
      }

      try {
        setError(null);
        setIsLoading(true);

        if (soundRef.current) {
          await soundRef.current.unloadAsync();
          soundRef.current = null;
        }

        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          shouldDuckAndroid: true,
          staysActiveInBackground: false,
        });

        const { sound } = await Audio.Sound.createAsync(
          { uri: url },
          { shouldPlay: true },
          onPlaybackStatusUpdate
        );

        soundRef.current = sound;
        setActiveUrl(url);
        setIsLoading(false);
        setIsPlaying(true);
        setIsPaused(false);
      } catch (err) {
        console.error('[Audio] Error:', err);
        setError('Failed to play audio. Please try again.');
        setIsPlaying(false);
        setIsPaused(false);
        setIsLoading(false);
        setActiveUrl(null);
      }
    },
    [onPlaybackStatusUpdate]
  );

  const pauseAudio = useCallback(async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.pauseAsync();
        setIsPlaying(false);
        setIsPaused(true);
      } catch (err) {
        console.error('[Audio] Pause error:', err);
        setError('Failed to pause audio.');
      }
    }
  }, []);

  const resumeAudio = useCallback(async () => {
    if (soundRef.current) {
      try {
        setError(null);
        await soundRef.current.playAsync();
        setIsPlaying(true);
        setIsPaused(false);
      } catch (err) {
        console.error('[Audio] Resume error:', err);
        setError('Failed to resume audio. Please try again.');
      }
    }
  }, []);

  const stopAudio = useCallback(async () => {
    if (soundRef.current) {
      try {
        await soundRef.current.stopAsync();
        await soundRef.current.unloadAsync();
        soundRef.current = null;
      } catch (err) {
        console.error('[Audio] Stop error:', err);
      }
    }
    setIsPlaying(false);
    setIsPaused(false);
    setActiveUrl(null);
  }, []);

  const toggleAudio = useCallback(
    async (url) => {
      if (!url) return;

      if (activeUrl === url) {
        if (isPlaying) {
          await pauseAudio();
        } else if (isPaused) {
          await resumeAudio();
        } else {
          await playAudio(url);
        }
      } else {
        await playAudio(url);
      }
    },
    [activeUrl, isPlaying, isPaused, playAudio, pauseAudio, resumeAudio]
  );

  const isActiveUrl = useCallback(
    (url) => activeUrl === url && (isPlaying || isPaused),
    [activeUrl, isPlaying, isPaused]
  );

  return {
    isPlaying,
    isPaused,
    isLoading,
    error,
    activeUrl,
    playAudio,
    pauseAudio,
    resumeAudio,
    stopAudio,
    toggleAudio,
    isActiveUrl,
  };
};

export default useAudioPlayer;
