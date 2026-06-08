/**
 * DrawerContent — search history, theme settings, and destructive actions.
 *
 * Uses ConfirmDialog instead of Alert.alert (web + drawer safe).
 * History row and remove button are separate touch targets.
 */
import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { MaterialIcons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDictionary } from '../context/DictionaryContext';
import { useDrawerUI } from '../context/DrawerUIContext';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from './ThemeToggle';
import ConfirmDialog from './ConfirmDialog';
import { FONTS, SPACING, RADIUS } from '../constants/theme';

const DrawerContent = ({ navigation }) => {
  const { searchHistory, removeFromHistory, clearHistory, searchWord } = useDictionary();
  const { drawerSection } = useDrawerUI();
  const { colors } = useTheme();
  const [activeNav, setActiveNav] = useState('history');
  const [confirmState, setConfirmState] = useState(null);

  useEffect(() => {
    setActiveNav(drawerSection);
  }, [drawerSection]);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        container: { flex: 1, backgroundColor: colors.background },
        header: {
          backgroundColor: colors.headerBg,
          paddingHorizontal: SPACING.base,
          paddingTop: SPACING.md,
          paddingBottom: SPACING.lg,
        },
        headerTop: {
          flexDirection: 'row',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
        },
        appName: {
          fontSize: FONTS.sizes.lg,
          fontWeight: '700',
          color: colors.text.white,
        },
        appSub: {
          fontSize: FONTS.sizes.xs,
          color: 'rgba(255,255,255,0.7)',
          marginTop: 4,
        },
        closeBtn: {
          width: 32,
          height: 32,
          borderRadius: 16,
          backgroundColor: 'rgba(255,255,255,0.15)',
          alignItems: 'center',
          justifyContent: 'center',
        },
        navSection: { backgroundColor: colors.surface },
        navItem: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.md,
          paddingHorizontal: SPACING.base,
          paddingVertical: SPACING.md,
          borderBottomWidth: 1,
          borderBottomColor: colors.divider,
          position: 'relative',
        },
        navItemActive: { backgroundColor: colors.surfaceAlt },
        activeBar: {
          position: 'absolute',
          left: 0,
          top: 8,
          bottom: 8,
          width: 3,
          backgroundColor: colors.primary,
          borderRadius: 2,
        },
        navLabel: {
          fontSize: 15,
          fontWeight: '600',
          color: colors.text.primary,
        },
        historySection: { flex: 1, paddingTop: SPACING.base },
        historyHeader: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingHorizontal: SPACING.base,
          marginBottom: SPACING.sm,
        },
        historyTitleRow: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.sm,
        },
        historyTitle: {
          fontSize: 15,
          fontWeight: '700',
          color: colors.text.primary,
        },
        countBadge: {
          backgroundColor: colors.primary,
          paddingHorizontal: 8,
          paddingVertical: 2,
          borderRadius: RADIUS.full,
        },
        countText: {
          fontSize: 11,
          color: colors.text.white,
          fontWeight: '700',
        },
        clearAllText: {
          fontSize: FONTS.sizes.sm,
          color: colors.newBadge || colors.error,
          fontWeight: '600',
        },
        historyItem: {
          flexDirection: 'row',
          alignItems: 'center',
          height: 56,
          paddingRight: SPACING.base,
          backgroundColor: colors.surface,
          borderBottomWidth: 1,
          borderBottomColor: colors.divider,
        },
        historyItemMain: {
          flex: 1,
          flexDirection: 'row',
          alignItems: 'center',
          paddingLeft: SPACING.base,
          height: 56,
          gap: SPACING.md,
        },
        indexCircle: {
          width: 24,
          height: 24,
          borderRadius: 12,
          backgroundColor: colors.tag?.bg || colors.overlay,
          alignItems: 'center',
          justifyContent: 'center',
        },
        indexText: {
          fontSize: 11,
          fontWeight: '700',
          color: colors.primary,
        },
        historyWord: {
          flex: 1,
          fontSize: FONTS.sizes.base,
          fontWeight: '600',
          color: colors.text.primary,
          textTransform: 'capitalize',
        },
        removeBtn: { padding: SPACING.xs },
        emptyHistory: {
          alignItems: 'center',
          paddingTop: SPACING.xxl,
          paddingHorizontal: SPACING.xl,
        },
        emptyTitle: {
          fontSize: FONTS.sizes.md,
          fontWeight: '700',
          color: colors.text.primary,
          marginBottom: SPACING.xs,
        },
        emptyText: {
          fontSize: FONTS.sizes.sm,
          color: colors.text.muted,
          textAlign: 'center',
        },
        footer: {
          borderTopWidth: 1,
          borderTopColor: colors.border,
          paddingVertical: SPACING.md,
          alignItems: 'center',
        },
        footerText: {
          fontSize: FONTS.sizes.xs,
          color: colors.text.muted,
        },
      }),
    [colors]
  );

  // Stack lives inside the "Main" drawer screen — nested navigate required
  const navigateToWordDetail = () => {
    navigation.navigate('Main', { screen: 'WordDetail' });
  };

  const handleWordPress = async (word) => {
    navigation.closeDrawer();
    await searchWord(word, navigateToWordDetail);
  };

  const closeConfirm = () => setConfirmState(null);

  const handleRemove = (word) => {
    setConfirmState({
      title: 'Remove from History',
      message: `Remove "${word}" from your search history?`,
      confirmLabel: 'Remove',
      destructive: true,
      onConfirm: () => removeFromHistory(word),
    });
  };

  const handleClearAll = () => {
    if (searchHistory.length === 0) return;
    setConfirmState({
      title: 'Clear History',
      message: 'Are you sure you want to clear all search history?',
      confirmLabel: 'Clear All',
      destructive: true,
      onConfirm: () => clearHistory(),
    });
  };

  const handleConfirm = () => {
    confirmState?.onConfirm?.();
    closeConfirm();
  };

  // Row tap re-searches; X button only removes — avoids accidental deletes
  const renderItem = ({ item, index }) => (
    <View style={styles.historyItem}>
      <TouchableOpacity
        style={styles.historyItemMain}
        onPress={() => handleWordPress(item)}
        activeOpacity={0.7}
      >
        <View style={styles.indexCircle}>
          <Text style={styles.indexText}>{index + 1}</Text>
        </View>
        <Text style={styles.historyWord} numberOfLines={1}>
          {item}
        </Text>
        <MaterialIcons name="volume-up" size={20} color={colors.text.muted} />
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => handleRemove(item)}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
        activeOpacity={0.7}
        style={styles.removeBtn}
      >
        <MaterialIcons name="close" size={18} color={colors.text.muted} />
      </TouchableOpacity>
    </View>
  );

  const NavItem = ({ id, icon, label, onPress }) => {
    const active = activeNav === id;
    return (
      <TouchableOpacity
        style={[styles.navItem, active && styles.navItemActive]}
        onPress={() => {
          setActiveNav(id);
          onPress();
        }}
        activeOpacity={0.7}
      >
        {active && <View style={styles.activeBar} />}
        <MaterialIcons name={icon} size={20} color={colors.primary} />
        <Text style={styles.navLabel}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'bottom']}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.appName}>LexiTech Dictionary</Text>
            <Text style={styles.appSub}>Kigali, Rwanda</Text>
          </View>
          <TouchableOpacity
            style={styles.closeBtn}
            onPress={() => navigation.closeDrawer()}
            activeOpacity={0.7}
          >
            <MaterialIcons name="close" size={20} color={colors.text.white} />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.navSection}>
        <NavItem
          id="home"
          icon="home"
          label="Home"
          onPress={() => {
            navigation.closeDrawer();
            navigation.navigate('Main', { screen: 'Home' });
          }}
        />
        <NavItem
          id="last"
          icon="menu-book"
          label="Last Result"
          onPress={() => {
            navigation.closeDrawer();
            navigation.navigate('Main', { screen: 'WordDetail' });
          }}
        />
        <NavItem
          id="settings"
          icon="settings"
          label="Settings"
          onPress={() => setActiveNav('settings')}
        />
      </View>

      {activeNav === 'settings' ? (
        <ThemeToggle />
      ) : (
        <View style={styles.historySection}>
          <View style={styles.historyHeader}>
            <View style={styles.historyTitleRow}>
              <Text style={styles.historyTitle}>Search History</Text>
              {searchHistory.length > 0 && (
                <View style={styles.countBadge}>
                  <Text style={styles.countText}>{searchHistory.length}</Text>
                </View>
              )}
            </View>
            {searchHistory.length > 0 && (
              <TouchableOpacity onPress={handleClearAll} activeOpacity={0.7}>
                <Text style={styles.clearAllText}>Clear All</Text>
              </TouchableOpacity>
            )}
          </View>

          {searchHistory.length === 0 ? (
            <View style={styles.emptyHistory}>
              <Text style={{ fontSize: 48, opacity: 0.35, marginBottom: SPACING.md }}>📂</Text>
              <Text style={styles.emptyTitle}>No history yet</Text>
              <Text style={styles.emptyText}>
                Words you search will appear here for quick access.
              </Text>
            </View>
          ) : (
            <FlatList
              data={searchHistory}
              keyExtractor={(item, i) => `${item}-${i}`}
              renderItem={renderItem}
              showsVerticalScrollIndicator={false}
              nestedScrollEnabled
              keyboardShouldPersistTaps="handled"
            />
          )}
        </View>
      )}

      <View style={styles.footer}>
        <Text style={styles.footerText}>LexiTech Dictionary v1.0.0</Text>
      </View>

      <ConfirmDialog
        visible={!!confirmState}
        title={confirmState?.title}
        message={confirmState?.message}
        confirmLabel={confirmState?.confirmLabel}
        cancelLabel="Cancel"
        destructive={confirmState?.destructive}
        onConfirm={handleConfirm}
        onCancel={closeConfirm}
      />
    </SafeAreaView>
  );
};

export default DrawerContent;
