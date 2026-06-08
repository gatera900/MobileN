/**
 * WordDetailScreen — definitions, UK/US pronunciations, and error states.
 * Already on this screen, so searchWord is called with navigate=null.
 */
import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useDictionary } from '../context/DictionaryContext';
import { useTheme } from '../context/ThemeContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorView from '../components/ErrorView';
import MeaningCard from '../components/MeaningCard';
import AudioButton from '../components/AudioButton';
import SearchBar from '../components/SearchBar';
import useAudioPlayer from '../utils/useAudioPlayer';
import { FONTS, SPACING, RADIUS } from '../constants/theme';

const WordDetailScreen = ({ navigation }) => {
  const { currentWord, loading, error, searchWord, searchQuery, clearError } = useDictionary();
  const { colors, shadows } = useTheme();
  const [localQuery, setLocalQuery] = useState('');
  const {
    isPlaying,
    isPaused,
    isLoading: audioLoading,
    error: audioError,
    toggleAudio,
    stopAudio,
    isActiveUrl,
  } = useAudioPlayer();

  // Prefer parsed variants from dictionaryService; fall back to raw phonetics
  const pronunciationVariants =
    currentWord?.pronunciationVariants?.length > 0
      ? currentWord.pronunciationVariants
      : (currentWord?.phonetics || [])
          .filter((p) => p.audio?.trim())
          .map((p, index) => ({
            label: p.text || `Pronunciation ${index + 1}`,
            text: p.text || '',
            audio: p.audio,
          }));

  const hasMultiplePronunciations = pronunciationVariants.length > 1;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        flex: { flex: 1, backgroundColor: colors.background },
        topSearch: {
          backgroundColor: colors.background,
          paddingHorizontal: SPACING.base,
          paddingVertical: SPACING.sm,
        },
        scrollContent: {
          paddingHorizontal: SPACING.base,
          paddingBottom: 80,
        },
        heroWrap: { marginBottom: SPACING.lg },
        heroCard: {
          backgroundColor: colors.primary,
          borderRadius: RADIUS.xl,
          minHeight: 200,
          overflow: 'hidden',
          paddingHorizontal: SPACING.base,
          paddingVertical: SPACING.lg,
        },
        heroBlob: {
          position: 'absolute',
          width: 180,
          height: 180,
          borderRadius: 90,
          backgroundColor: 'rgba(255,255,255,0.08)',
          top: -40,
          right: -30,
        },
        heroTopRow: {
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: SPACING.md,
          zIndex: 1,
        },
        iconCircle: {
          width: 36,
          height: 36,
          borderRadius: 18,
          backgroundColor: colors.heroGlass,
          alignItems: 'center',
          justifyContent: 'center',
        },
        heroContent: {
          alignItems: 'center',
          zIndex: 1,
          paddingHorizontal: SPACING.sm,
        },
        wordText: {
          fontSize: FONTS.sizes.display,
          fontWeight: '700',
          color: colors.text.white,
          textAlign: 'center',
          textTransform: 'capitalize',
          flexShrink: 1,
        },
        phoneticText: {
          fontSize: FONTS.sizes.base,
          color: 'rgba(255,255,255,0.75)',
          fontStyle: 'italic',
          marginTop: SPACING.xs,
        },
        originText: {
          fontSize: FONTS.sizes.sm,
          color: 'rgba(255,255,255,0.65)',
          marginTop: SPACING.sm,
          textAlign: 'center',
        },
        multiAudioRow: { marginTop: SPACING.md, gap: SPACING.xs },
        pronunciationItem: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'rgba(255,255,255,0.15)',
          borderRadius: RADIUS.md,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.sm,
        },
        pronunciationLabel: {
          fontSize: 11,
          fontWeight: '700',
          color: colors.text.white,
          backgroundColor: 'rgba(255,255,255,0.2)',
          paddingHorizontal: 8,
          paddingVertical: 2,
          borderRadius: RADIUS.full,
          overflow: 'hidden',
        },
        pronunciationText: {
          fontSize: FONTS.sizes.sm,
          color: 'rgba(255,255,255,0.85)',
          flex: 1,
          fontStyle: 'italic',
          marginLeft: SPACING.sm,
        },
        multiAudioTitle: {
          fontSize: FONTS.sizes.xs,
          color: 'rgba(255,255,255,0.7)',
          fontWeight: '600',
          marginBottom: SPACING.xs,
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        },
        statsRow: {
          flexDirection: 'row',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: colors.surface,
          borderRadius: RADIUS.full,
          minHeight: 40,
          marginTop: -12,
          marginHorizontal: SPACING.lg,
          paddingHorizontal: SPACING.lg,
          paddingVertical: SPACING.sm,
          ...shadows.card,
          zIndex: 2,
        },
        statText: {
          fontSize: FONTS.sizes.sm,
          color: colors.text.secondary,
        },
        statNumber: { fontWeight: '700', color: colors.primary },
        statDivider: { marginHorizontal: SPACING.sm, color: colors.divider },
        section: { marginTop: SPACING.lg },
        sectionTitle: {
          fontSize: 15,
          fontWeight: '700',
          color: colors.text.primary,
          marginBottom: SPACING.md,
        },
        meaningsList: {
          backgroundColor: colors.surface,
          borderRadius: RADIUS.xl,
          paddingHorizontal: SPACING.base,
          ...shadows.card,
        },
        sourceSection: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.xs,
          paddingVertical: SPACING.md,
        },
        sourceText: {
          fontSize: FONTS.sizes.xs,
          color: colors.text.muted,
          flex: 1,
        },
        emptyState: {
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: SPACING.xxl,
        },
        emptyTitle: {
          fontSize: FONTS.sizes.xl,
          fontWeight: '700',
          color: colors.text.primary,
          marginTop: SPACING.md,
          marginBottom: SPACING.sm,
        },
        emptyText: {
          fontSize: FONTS.sizes.base,
          color: colors.text.secondary,
          textAlign: 'center',
          marginBottom: SPACING.xl,
        },
        homeBtn: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.xs,
          backgroundColor: colors.primary,
          paddingHorizontal: SPACING.xl,
          height: 46,
          borderRadius: RADIUS.full,
          ...shadows.button,
        },
        homeBtnText: {
          color: colors.text.white,
          fontSize: FONTS.sizes.base,
          fontWeight: '600',
        },
      }),
    [colors, shadows]
  );

  useEffect(() => {
    if (audioError) Alert.alert('Audio Error', audioError);
  }, [audioError]);

  // Stop playback when navigating to a different word result
  useEffect(() => {
    stopAudio();
  }, [currentWord?.word, stopAudio]);

  const handleSearch = async (word) => {
    const q = word ?? localQuery;
    await stopAudio();
    const ok = await searchWord(q, null); // already on WordDetail — no stack push
    if (ok && q?.trim()) setLocalQuery('');
  };

  const handleChangeQuery = (text) => {
    if (error?.type === 'validation') clearError();
    setLocalQuery(text);
  };

  const handlePlayAudio = (url) => {
    const audioUrl = url || currentWord?.audioUrl;
    if (audioUrl) toggleAudio(audioUrl);
  };

  const handleRetry = () => {
    if (searchQuery) searchWord(searchQuery, null);
  };

  const defCount =
    currentWord?.meanings?.reduce((acc, m) => acc + m.definitions.length, 0) || 0;
  const meaningCount = currentWord?.meanings?.length || 0;

  if (loading) {
    return <LoadingSpinner message={`Looking up "${searchQuery}"...`} />;
  }

  if (error) {
    return (
      <View style={styles.flex}>
        <View style={styles.topSearch}>
          <SearchBar
            value={localQuery}
            onChangeText={handleChangeQuery}
            onSearch={handleSearch}
            loading={loading}
            placeholder="Search another word..."
          />
        </View>
        <ErrorView
          error={error}
          onRetry={error.type !== 'validation' ? handleRetry : null}
          word={searchQuery}
        />
      </View>
    );
  }

  if (!currentWord) {
    return (
      <View style={styles.flex}>
        <View style={styles.topSearch}>
          <SearchBar
            value={localQuery}
            onChangeText={handleChangeQuery}
            onSearch={handleSearch}
            loading={loading}
            placeholder="Search a word..."
          />
        </View>
        <View style={styles.emptyState}>
          <MaterialIcons name="search" size={64} color={colors.text.muted} />
          <Text style={styles.emptyTitle}>Search for a Word</Text>
          <Text style={styles.emptyText}>
            Use the search bar above or go back to the home screen.
          </Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('Home')}
            activeOpacity={0.7}
            style={styles.homeBtn}
          >
            <MaterialIcons name="home" size={18} color={colors.text.white} />
            <Text style={styles.homeBtnText}>Go to Home</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <View style={styles.topSearch}>
        <SearchBar
          value={localQuery}
          onChangeText={handleChangeQuery}
          onSearch={handleSearch}
          loading={loading}
          placeholder="Search another word..."
        />
      </View>

      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.heroWrap}>
          <View style={styles.heroCard}>
            <View style={styles.heroBlob} />
            <View style={styles.heroTopRow}>
              <TouchableOpacity style={styles.iconCircle} activeOpacity={0.7}>
                <MaterialIcons name="bookmark-border" size={20} color={colors.text.white} />
              </TouchableOpacity>
              {currentWord.audioUrl ? (
                <AudioButton
                  audioUrl={currentWord.audioUrl}
                  onPress={() => handlePlayAudio(currentWord.audioUrl)}
                  onStop={stopAudio}
                  isPlaying={isPlaying}
                  isPaused={isPaused}
                  isActive={isActiveUrl(currentWord.audioUrl)}
                  isLoading={audioLoading}
                  showStop={isActiveUrl(currentWord.audioUrl)}
                  size="large"
                  variant="hero"
                />
              ) : (
                <View style={{ width: 40 }} />
              )}
            </View>
            <View style={styles.heroContent}>
              <Text style={styles.wordText}>{currentWord.word}</Text>
              {currentWord.phonetic ? (
                <Text style={styles.phoneticText}>{currentWord.phonetic}</Text>
              ) : null}
              {currentWord.origin ? (
                <Text style={styles.originText} numberOfLines={2}>
                  {currentWord.origin}
                </Text>
              ) : null}
            </View>
            {hasMultiplePronunciations ? (
              <View style={styles.multiAudioRow}>
                <Text style={styles.multiAudioTitle}>Pronunciations</Text>
                {pronunciationVariants.map((variant, index) => (
                  <View key={`${variant.audio}-${index}`} style={styles.pronunciationItem}>
                    <Text style={styles.pronunciationLabel}>{variant.label}</Text>
                    {variant.text && variant.label !== variant.text ? (
                      <Text style={styles.pronunciationText} numberOfLines={1}>
                        {variant.text}
                      </Text>
                    ) : (
                      <View style={{ flex: 1 }} />
                    )}
                    <AudioButton
                      audioUrl={variant.audio}
                      onPress={() => handlePlayAudio(variant.audio)}
                      onStop={stopAudio}
                      isPlaying={isPlaying}
                      isPaused={isPaused}
                      isActive={isActiveUrl(variant.audio)}
                      isLoading={audioLoading && isActiveUrl(variant.audio)}
                      showStop={isActiveUrl(variant.audio)}
                      size="small"
                      variant="hero"
                    />
                  </View>
                ))}
              </View>
            ) : null}
          </View>

          <View style={styles.statsRow}>
            <Text style={styles.statText}>
              <Text style={styles.statNumber}>{meaningCount}</Text> meanings
            </Text>
            <Text style={styles.statDivider}>|</Text>
            <Text style={styles.statText}>
              <Text style={styles.statNumber}>{defCount}</Text> definitions
            </Text>
            <Text style={styles.statDivider}>|</Text>
            <Text style={styles.statText}>
              Audio{' '}
              <Text style={styles.statNumber}>
                {pronunciationVariants.length > 1
                  ? `${pronunciationVariants.length}`
                  : currentWord.audioUrl
                    ? '✓'
                    : '✗'}
              </Text>
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Meanings & Definitions</Text>
          <View style={styles.meaningsList}>
            {currentWord.meanings?.map((meaning, i) => (
              <MeaningCard key={i} meaning={meaning} index={i} />
            ))}
          </View>
        </View>

        {currentWord.sourceUrls?.length > 0 && (
          <View style={styles.sourceSection}>
            <MaterialIcons name="link" size={14} color={colors.text.muted} />
            <Text style={styles.sourceText}>Source: {currentWord.sourceUrls[0]}</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default WordDetailScreen;
