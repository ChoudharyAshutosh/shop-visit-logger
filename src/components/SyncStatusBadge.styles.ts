import { StyleSheet } from 'react-native';
import { colors } from '../theme';

export const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    borderRadius: 20,
    paddingHorizontal: 9,
    paddingVertical: 5,
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  label: { fontSize: 11, fontWeight: '700' },
  pending: { backgroundColor: colors.amberSoft },
  syncing: { backgroundColor: colors.greenSoft },
  synced: { backgroundColor: colors.greenSoft },
  failed: { backgroundColor: colors.redSoft },
  pendingDot: { backgroundColor: colors.amber },
  syncingDot: { backgroundColor: colors.green },
  syncedDot: { backgroundColor: colors.green },
  failedDot: { backgroundColor: colors.red },
  pendingText: { color: colors.amber },
  syncingText: { color: colors.green },
  syncedText: { color: colors.green },
  failedText: { color: colors.red },
});
