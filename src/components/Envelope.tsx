import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Path } from 'react-native-svg';
import { colors, fonts } from '../theme';

type Props = { title: string; favorite: boolean; cols: 2 | 3; k: number; onPress: () => void };

const EDGE = '#EBCFD6';

export default function Envelope({ title, favorite, cols, k, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Abrir cartinha: ${title}`}
      onPress={onPress}
      style={[styles.wrap, { width: cols === 3 ? '31.5%' : '48%' }]}
    >
      <Svg style={StyleSheet.absoluteFill} viewBox="0 0 160 112">
        <Path d="M1,13 Q1,1 13,1 L147,1 Q159,1 159,13 L159,99 Q159,111 147,111 L13,111 Q1,111 1,99 Z" fill={colors.cream} stroke={EDGE} strokeWidth={1.5} />
        <Path d="M2,110 L62,60 M158,110 L98,60" stroke="#F0D9DD" strokeWidth={1.5} fill="none" />
        <Path d="M1,13 Q1,1 13,1 L147,1 Q159,1 159,13 L80,68 Z" fill={colors.roseSoft} stroke={EDGE} strokeWidth={1.5} />
        <Circle cx={80} cy={60} r={10} fill={colors.roseDeep} />
        <Path d="M80,66 C73,61 75,55 80,58 C85,55 87,61 80,66 Z" fill={colors.cream} />
      </Svg>
      {favorite && <Ionicons name="heart" size={16 * k} color={colors.roseDeep} style={styles.fav} />}
      <View style={styles.label}>
        <Text numberOfLines={2} style={[styles.text, { fontSize: 12.5 * k }]}>{title}</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrap: {
    aspectRatio: 160 / 112,
    marginBottom: 12,
    borderRadius: 13,
    shadowColor: '#7A3F52',
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  fav: { position: 'absolute', top: 8, right: 10 },
  label: { position: 'absolute', left: 10, right: 10, bottom: 6, top: '66%', justifyContent: 'center' },
  text: { fontFamily: fonts.title, fontWeight: '700', color: colors.ink, textAlign: 'center' },
});
