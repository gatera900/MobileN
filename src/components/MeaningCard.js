/**
 * MeaningCard — one part-of-speech block with numbered definitions.
 * Shows per-definition synonyms/antonyms plus meaning-level synonym chips.
 */
import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { FONTS, SPACING, RADIUS, POS_BADGE } from '../constants/theme';

const getPosStyle = (pos) => {
  const key = pos?.toLowerCase();
  return POS_BADGE[key] || POS_BADGE.default;
};

const ChipList = ({ label, items, chipStyle, textStyle, labelStyle }) => {
  if (!items?.length) return null;
  return (
    <View style={chipStyles.wrap}>
      <Text style={labelStyle}>{label}</Text>
      <View style={chipStyles.row}>
        {items.slice(0, 5).map((item, i) => (
          <View key={`${item}-${i}`} style={chipStyle}>
            <Text style={textStyle}>{item}</Text>
          </View>
        ))}
      </View>
    </View>
  );
};

const chipStyles = StyleSheet.create({
  wrap: { marginTop: SPACING.xs },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
});

const MeaningCard = ({ meaning }) => {
  const { colors } = useTheme();
  const posStyle = getPosStyle(meaning.partOfSpeech);

  const styles = useMemo(
    () =>
      StyleSheet.create({
        row: {
          paddingVertical: SPACING.md,
          borderBottomWidth: 1,
          borderBottomColor: colors.divider,
        },
        header: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: SPACING.sm,
          marginBottom: SPACING.sm,
        },
        badge: {
          backgroundColor: posStyle.bg,
          paddingHorizontal: SPACING.sm,
          paddingVertical: 3,
          borderRadius: RADIUS.full,
        },
        badgeText: {
          fontSize: FONTS.sizes.xs,
          fontWeight: '700',
          color: posStyle.text,
          textTransform: 'capitalize',
        },
        defItem: {
          flexDirection: 'row',
          marginBottom: SPACING.sm,
          gap: SPACING.sm,
        },
        number: {
          fontSize: FONTS.sizes.sm,
          fontWeight: '700',
          color: colors.primary,
          width: 20,
          marginTop: 2,
        },
        defContent: {
          flex: 1,
          minWidth: 0,
        },
        definition: {
          fontSize: FONTS.sizes.base,
          color: colors.text.primary,
          lineHeight: 22,
          flexShrink: 1,
        },
        example: {
          fontSize: FONTS.sizes.sm,
          color: colors.text.secondary,
          fontStyle: 'italic',
          marginTop: SPACING.xs,
          lineHeight: 20,
        },
        chipLabel: {
          fontSize: FONTS.sizes.xs,
          color: colors.text.muted,
          fontWeight: '600',
        },
        synonymChip: {
          backgroundColor: colors.tag.bg,
          paddingHorizontal: 8,
          paddingVertical: 3,
          borderRadius: RADIUS.full,
        },
        synonymText: {
          fontSize: FONTS.sizes.xs,
          color: colors.tag.text,
        },
        antonymChip: {
          backgroundColor: colors.errorLight,
          paddingHorizontal: 8,
          paddingVertical: 3,
          borderRadius: RADIUS.full,
        },
        antonymText: {
          fontSize: FONTS.sizes.xs,
          color: colors.error,
        },
        globalSection: {
          marginTop: SPACING.sm,
          paddingTop: SPACING.sm,
          borderTopWidth: 1,
          borderTopColor: colors.divider,
        },
        globalLabel: {
          fontSize: FONTS.sizes.xs,
          color: colors.text.muted,
          fontWeight: '600',
          textTransform: 'uppercase',
          letterSpacing: 0.5,
          marginBottom: SPACING.xs,
        },
      }),
    [colors, posStyle]
  );

  return (
    <View style={styles.row}>
      <View style={styles.header}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{meaning.partOfSpeech}</Text>
        </View>
      </View>

      {meaning.definitions.map((def, i) => (
        <View key={i} style={styles.defItem}>
          <Text style={styles.number}>{i + 1}.</Text>
          <View style={styles.defContent}>
            <Text style={styles.definition}>{def.definition}</Text>
            {def.example ? <Text style={styles.example}>"{def.example}"</Text> : null}
            <ChipList
              label="Synonyms:"
              items={def.synonyms}
              chipStyle={styles.synonymChip}
              textStyle={styles.synonymText}
              labelStyle={styles.chipLabel}
            />
            <ChipList
              label="Antonyms:"
              items={def.antonyms}
              chipStyle={styles.antonymChip}
              textStyle={styles.antonymText}
              labelStyle={styles.chipLabel}
            />
          </View>
        </View>
      ))}

      {meaning.synonyms?.length > 0 ? (
        <View style={styles.globalSection}>
          <Text style={styles.globalLabel}>Common synonyms</Text>
          <View style={chipStyles.row}>
            {meaning.synonyms.slice(0, 8).map((s, i) => (
              <View key={i} style={styles.synonymChip}>
                <Text style={styles.synonymText}>{s}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}

      {meaning.antonyms?.length > 0 ? (
        <View style={styles.globalSection}>
          <Text style={styles.globalLabel}>Common antonyms</Text>
          <View style={chipStyles.row}>
            {meaning.antonyms.slice(0, 8).map((a, i) => (
              <View key={i} style={styles.antonymChip}>
                <Text style={styles.antonymText}>{a}</Text>
              </View>
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
};

export default MeaningCard;
