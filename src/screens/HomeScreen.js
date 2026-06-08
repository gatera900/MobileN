/**
 * HomeScreen — primary search UI, recent history preview, and word suggestions.
 * Passes navigation.navigate to searchWord only when input is non-empty so
 * validation errors stay on Home instead of pushing WordDetail.
 */
import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { useDictionary } from '../context/DictionaryContext';
import { useTheme } from '../context/ThemeContext';
import { useDrawerUI } from '../context/DrawerUIContext';
import SearchBar from '../components/SearchBar';
import BottomNav from '../components/BottomNav';
import { FONTS, SPACING, RADIUS, POS_BADGE } from '../constants/theme';

const SAMPLE_WORDS = [
  { word: 'serendipity', pos: 'noun', defs: 3, isNew: true },
  { word: 'ephemeral', pos: 'adjective', defs: 2, isNew: false },
  { word: 'eloquent', pos: 'adjective', defs: 2, isNew: true },
  { word: 'resilience', pos: 'noun', defs: 4, isNew: false },
  { word: 'innovation', pos: 'noun', defs: 3, isNew: false },
  { word: 'metamorphosis', pos: 'noun', defs: 2, isNew: false },
];

const WORD_OF_DAY_POOL = [
  { word: 'petrichor', pos: 'noun', defs: 1, hint: 'The earthy scent after rain' },
  { word: 'luminous', pos: 'adjective', defs: 2, hint: 'Radiating light or brilliance' },
  { word: 'wanderlust', pos: 'noun', defs: 1, hint: 'A strong desire to travel' },
  { word: 'equanimity', pos: 'noun', defs: 2, hint: 'Calm composure under stress' },
];

const VOCAB_TIPS = [
  'Tap any card to look it up instantly',
  'Use the drawer for your full search history',
  'Try an obscure word — audio may surprise you',
];

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

const getWordOfDay = () => WORD_OF_DAY_POOL[new Date().getDate() % WORD_OF_DAY_POOL.length];

const getPosAccent = (pos) => POS_BADGE[pos?.toLowerCase()] || POS_BADGE.default;

const SectionHeader = ({ icon, label, colors }) => (
  <View style={sectionHeaderStyles(colors).row}>
    <View style={sectionHeaderStyles(colors).iconWrap}>
      <MaterialIcons name={icon} size={16} color={colors.primary} />
    </View>
    <Text style={sectionHeaderStyles(colors).label}>{label}</Text>
  </View>
);

const sectionHeaderStyles = (colors) =>
  StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: SPACING.sm,
      marginBottom: SPACING.md,
    },
    iconWrap: {
      width: 28,
      height: 28,
      borderRadius: 8,
      backgroundColor: colors.surfaceAlt,
      alignItems: 'center',
      justifyContent: 'center',
    },
    label: {
      fontSize: 15,
      fontWeight: '700',
      color: colors.text.primary,
    },
  });

const WordCard = ({ item, onPress, colors, shadows }) => {
  const accent = getPosAccent(item.pos);
  return (
    <TouchableOpacity
      style={[wordCardStyles(colors, shadows, accent).card]}
      onPress={() => onPress(item.word)}
      activeOpacity={0.7}
    >
      <View style={wordCardStyles(colors, shadows, accent).stripe} />
      <Text style={wordCardStyles(colors, shadows, accent).word} numberOfLines={1}>
        {item.word}
      </Text>
      <Text style={wordCardStyles(colors, shadows, accent).meta}>
        {item.pos} · {item.defs} defs
      </Text>
      <View style={wordCardStyles(colors, shadows, accent).footer}>
        {item.isNew ? (
          <View style={wordCardStyles(colors, shadows, accent).newBadge}>
            <Text style={wordCardStyles(colors, shadows, accent).newText}>new</Text>
          </View>
        ) : (
          <View />
        )}
        <MaterialIcons name="arrow-forward" size={14} color={colors.primaryLight} />
      </View>
    </TouchableOpacity>
  );
};

const wordCardStyles = (colors, shadows, accent) =>
  StyleSheet.create({
    card: {
      width: 118,
      height: 108,
      backgroundColor: colors.surface,
      borderRadius: RADIUS.lg,
      padding: SPACING.sm,
      paddingLeft: SPACING.md + 4,
      marginRight: SPACING.sm,
      justifyContent: 'space-between',
      overflow: 'hidden',
      ...shadows.card,
    },
    stripe: {
      position: 'absolute',
      left: 0,
      top: 0,
      bottom: 0,
      width: 4,
      backgroundColor: accent.text,
      borderTopLeftRadius: RADIUS.lg,
      borderBottomLeftRadius: RADIUS.lg,
    },
    word: {
      fontSize: 14,
      fontWeight: '700',
      color: colors.text.primary,
      textTransform: 'capitalize',
    },
    meta: {
      fontSize: 11,
      color: colors.text.muted,
      textTransform: 'capitalize',
    },
    footer: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    newBadge: {
      backgroundColor: colors.newBadge,
      paddingHorizontal: 6,
      paddingVertical: 2,
      borderRadius: RADIUS.full,
    },
    newText: {
      fontSize: 10,
      color: colors.text.white,
      fontWeight: '600',
    },
  });

const FeaturedWordCard = ({ item, onPress, colors, shadows, isDark }) => (
  <TouchableOpacity onPress={() => onPress(item.word)} activeOpacity={0.85}>
    <LinearGradient
      colors={isDark ? ['#5A4FD1', '#7B6EF6', '#9B6BFF'] : ['#7B6EF6', '#9B8FFF', '#FF6584']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={[featuredStyles(colors, shadows).card]}
    >
      <View style={featuredStyles(colors, shadows).blob} />
      <View style={featuredStyles(colors, shadows).blob2} />
      <View style={featuredStyles(colors, shadows).badge}>
        <MaterialIcons name="auto-awesome" size={12} color={colors.text.white} />
        <Text style={featuredStyles(colors, shadows).badgeText}>Word of the Day</Text>
      </View>
      <Text style={featuredStyles(colors, shadows).word}>{item.word}</Text>
      <Text style={featuredStyles(colors, shadows).hint}>{item.hint}</Text>
      <View style={featuredStyles(colors, shadows).cta}>
        <Text style={featuredStyles(colors, shadows).ctaText}>Explore definition</Text>
        <MaterialIcons name="arrow-forward" size={16} color={colors.text.white} />
      </View>
    </LinearGradient>
  </TouchableOpacity>
);

const featuredStyles = (colors, shadows) =>
  StyleSheet.create({
    card: {
      borderRadius: RADIUS.xl,
      padding: SPACING.lg,
      overflow: 'hidden',
      minHeight: 148,
      justifyContent: 'center',
      ...shadows.card,
    },
    blob: {
      position: 'absolute',
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: 'rgba(255,255,255,0.12)',
      top: -30,
      right: -20,
    },
    blob2: {
      position: 'absolute',
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: 'rgba(255,255,255,0.08)',
      bottom: -20,
      left: 20,
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      alignSelf: 'flex-start',
      backgroundColor: 'rgba(255,255,255,0.2)',
      paddingHorizontal: SPACING.sm,
      paddingVertical: 4,
      borderRadius: RADIUS.full,
      marginBottom: SPACING.sm,
    },
    badgeText: {
      fontSize: 11,
      fontWeight: '600',
      color: colors.text.white,
    },
    word: {
      fontSize: 28,
      fontWeight: '800',
      color: colors.text.white,
      textTransform: 'capitalize',
      letterSpacing: -0.5,
    },
    hint: {
      fontSize: FONTS.sizes.sm,
      color: 'rgba(255,255,255,0.85)',
      marginTop: SPACING.xs,
      fontStyle: 'italic',
    },
    cta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 4,
      marginTop: SPACING.md,
    },
    ctaText: {
      fontSize: FONTS.sizes.sm,
      fontWeight: '600',
      color: colors.text.white,
    },
  });

const HomeScreen = ({ navigation }) => {
  const { searchWord, loading, searchHistory, error, clearError } = useDictionary();
  const { openDrawerTo } = useDrawerUI();
  const { colors, shadows, isDark } = useTheme();
  const [localQuery, setLocalQuery] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(16)).current;

  const wordOfDay = useMemo(() => getWordOfDay(), []);
  const tipIndex = new Date().getDate() % VOCAB_TIPS.length;

  const styles = useMemo(
    () =>
      StyleSheet.create({
        flex: { flex: 1, backgroundColor: colors.background },
        bgDecor: {
          ...StyleSheet.absoluteFillObject,
          overflow: 'hidden',
          pointerEvents: 'none',
        },
        blobTop: {
          position: 'absolute',
          width: 220,
          height: 220,
          borderRadius: 110,
          backgroundColor: colors.primary,
          opacity: isDark ? 0.06 : 0.07,
          top: -80,
          right: -60,
        },
        blobBottom: {
          position: 'absolute',
          width: 160,
          height: 160,
          borderRadius: 80,
          backgroundColor: colors.accent,
          opacity: isDark ? 0.05 : 0.06,
          bottom: 120,
          left: -50,
        },
        container: {
          paddingHorizontal: SPACING.base,
          paddingTop: SPACING.sm,
          paddingBottom: SPACING.md,
        },
        searchSection: { marginBottom: SPACING.md },
        welcomeCard: {
          borderRadius: RADIUS.xl,
          padding: SPACING.base,
          marginBottom: SPACING.xl,
          overflow: 'hidden',
          ...shadows.card,
        },
        welcomeRow: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        },
        welcomeText: {
          flex: 1,
        },
        greeting: {
          fontSize: FONTS.sizes.lg,
          fontWeight: '800',
          color: colors.text.white,
          letterSpacing: -0.3,
        },
        subGreeting: {
          fontSize: FONTS.sizes.sm,
          color: 'rgba(255,255,255,0.85)',
          marginTop: 4,
          lineHeight: 18,
        },
        statPill: {
          backgroundColor: 'rgba(255,255,255,0.22)',
          borderRadius: RADIUS.lg,
          paddingHorizontal: SPACING.md,
          paddingVertical: SPACING.sm,
          alignItems: 'center',
          minWidth: 72,
        },
        statNumber: {
          fontSize: 22,
          fontWeight: '800',
          color: colors.text.white,
        },
        statLabel: {
          fontSize: 10,
          color: 'rgba(255,255,255,0.8)',
          fontWeight: '600',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
        },
        validationBanner: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.sm,
          backgroundColor: colors.surface,
          borderRadius: RADIUS.lg,
          padding: SPACING.md,
          marginBottom: SPACING.xl,
          borderWidth: 1,
          borderColor: colors.border,
        },
        validationTitle: {
          fontSize: FONTS.sizes.sm,
          fontWeight: '700',
          color: colors.text.primary,
        },
        validationMessage: {
          fontSize: FONTS.sizes.sm,
          color: colors.text.secondary,
          marginTop: 2,
        },
        section: { marginBottom: SPACING.xl },
        scrollRow: { paddingRight: SPACING.base },
        emptyRecent: {
          alignItems: 'center',
          paddingVertical: SPACING.xl,
          backgroundColor: colors.surface,
          borderRadius: RADIUS.lg,
          borderWidth: 1,
          borderColor: colors.border,
          borderStyle: 'dashed',
        },
        emptyIcon: { fontSize: 36, marginBottom: SPACING.sm, opacity: 0.4 },
        emptyText: {
          fontSize: FONTS.sizes.sm,
          color: colors.text.muted,
        },
        moreWordsLabel: {
          fontSize: FONTS.sizes.sm,
          color: colors.text.muted,
          marginTop: SPACING.md,
          marginBottom: SPACING.sm,
        },
      }),
    [colors, shadows, isDark]
  );

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.spring(slideAnim, { toValue: 0, friction: 8, tension: 60, useNativeDriver: true }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const handleSearch = async (word) => {
    const q = word ?? localQuery;
    const trimmed = q?.trim();
    // null navigate on empty/invalid keeps user here; non-empty goes to WordDetail
    const ok = await searchWord(q, trimmed ? navigation.navigate : null);
    if (ok && trimmed) setLocalQuery('');
  };

  const handleChangeQuery = (text) => {
    if (error?.type === 'validation') clearError();
    setLocalQuery(text);
  };

  const handleNav = (tab) => {
    setActiveTab(tab);
    if (tab === 'history') {
      openDrawerTo('history');
      navigation.openDrawer();
    } else if (tab === 'settings') {
      openDrawerTo('settings');
      navigation.openDrawer();
    } else if (tab === 'search') {
      setLocalQuery('');
    } else if (tab === 'home') {
      navigation.navigate('Home');
    }
  };

  const recentItems = searchHistory.slice(0, 10).map((word) => ({
    word,
    pos: 'noun',
    defs: 1,
    isNew: false,
  }));

  const otherWords = WORD_OF_DAY_POOL.filter((w) => w.word !== wordOfDay.word);

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.bgDecor}>
        <View style={styles.blobTop} />
        <View style={styles.blobBottom} />
      </View>

      <Animated.View
        style={[styles.flex, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}
      >
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.searchSection}>
            <SearchBar
              value={localQuery}
              onChangeText={handleChangeQuery}
              onSearch={handleSearch}
              loading={loading}
              placeholder="Search for a word..."
            />
          </View>

          <LinearGradient
            colors={isDark ? ['#3D3580', '#5A4FD1'] : ['#7B6EF6', '#A89AF9']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.welcomeCard}
          >
            <View style={styles.welcomeRow}>
              <View style={styles.welcomeText}>
                <Text style={styles.greeting}>{getGreeting()} 👋</Text>
                <Text style={styles.subGreeting}>{VOCAB_TIPS[tipIndex]}</Text>
              </View>
              <View style={styles.statPill}>
                <Text style={styles.statNumber}>{searchHistory.length}</Text>
                <Text style={styles.statLabel}>Saved</Text>
              </View>
            </View>
          </LinearGradient>

          {error?.type === 'validation' ? (
            <View style={styles.validationBanner}>
              <MaterialIcons name="edit" size={22} color={colors.primary} />
              <View style={{ flex: 1 }}>
                <Text style={styles.validationTitle}>{error.title}</Text>
                <Text style={styles.validationMessage}>{error.message}</Text>
              </View>
            </View>
          ) : null}

          <View style={styles.section}>
            <SectionHeader icon="history" label="Recent Searches" colors={colors} />
            {recentItems.length === 0 ? (
              <View style={styles.emptyRecent}>
                <Text style={styles.emptyIcon}>📂</Text>
                <Text style={styles.emptyText}>No recent searches yet</Text>
              </View>
            ) : (
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.scrollRow}
              >
                {recentItems.map((item) => (
                  <WordCard
                    key={item.word}
                    item={item}
                    onPress={handleSearch}
                    colors={colors}
                    shadows={shadows}
                  />
                ))}
              </ScrollView>
            )}
          </View>

          <View style={styles.section}>
            <SectionHeader icon="bolt" label="Try These Words" colors={colors} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.scrollRow}
            >
              {SAMPLE_WORDS.map((item) => (
                <WordCard
                  key={item.word}
                  item={item}
                  onPress={handleSearch}
                  colors={colors}
                  shadows={shadows}
                />
              ))}
            </ScrollView>
          </View>

          <View style={styles.section}>
            <FeaturedWordCard
              item={wordOfDay}
              onPress={handleSearch}
              colors={colors}
              shadows={shadows}
              isDark={isDark}
            />
            <Text style={styles.moreWordsLabel}>More picks</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.scrollRow}
            >
              {otherWords.map((item) => (
                <WordCard
                  key={item.word}
                  item={item}
                  onPress={handleSearch}
                  colors={colors}
                  shadows={shadows}
                />
              ))}
            </ScrollView>
          </View>
        </ScrollView>
        <BottomNav active={activeTab} onPress={handleNav} />
      </Animated.View>
    </KeyboardAvoidingView>
  );
};

export default HomeScreen;
