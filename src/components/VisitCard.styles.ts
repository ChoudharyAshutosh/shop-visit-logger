import { StyleSheet } from 'react-native';
import { colors } from '../theme';

export const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  heading: { flex: 1 },
  shopName: { color: colors.ink, fontSize: 17, fontWeight: '700' },
  time: { color: colors.muted, fontSize: 12, marginTop: 4 },
  outcome: {
    backgroundColor: '#f0f3ee',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  outcomeText: { color: colors.ink, fontSize: 11, fontWeight: '600' },
  note: { color: colors.muted, fontSize: 14, lineHeight: 20, marginTop: 14 },
  statusRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  retry: { color: colors.red, fontSize: 13, fontWeight: '700', padding: 4 },
  retryDisabled: { opacity: 0.5 },
  error: { color: colors.red, fontSize: 12, marginTop: 8 },
});
