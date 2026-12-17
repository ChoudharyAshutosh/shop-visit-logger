import { StyleSheet } from 'react-native';
import { colors } from '../theme';

export const styles = StyleSheet.create({
  list: { paddingHorizontal: 18, paddingTop: 10, paddingBottom: 120 },
  emptyList: { flexGrow: 1, paddingHorizontal: 28, paddingBottom: 80 },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { fontSize: 42, marginBottom: 14 },
  emptyTitle: {
    color: colors.ink,
    fontSize: 20,
    fontWeight: '700',
    textAlign: 'center',
  },
  emptyCopy: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    textAlign: 'center',
    maxWidth: 260,
  },
});
