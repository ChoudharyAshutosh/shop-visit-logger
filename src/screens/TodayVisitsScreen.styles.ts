import { StyleSheet } from 'react-native';
import { colors } from '../theme';

export const styles = StyleSheet.create({
  screen: { flex: 1 },
  summary: {
    marginHorizontal: 18,
    marginTop: 20,
    marginBottom: 8,
    padding: 20,
    minHeight: 132,
    backgroundColor: '#e9f1e9',
    borderRadius: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  eyebrow: {
    color: colors.green,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.1,
  },
  heading: { color: colors.ink, fontSize: 23, fontWeight: '800', marginTop: 9 },
  subheading: { color: colors.muted, fontSize: 13, marginTop: 5 },
  countBubble: {
    height: 60,
    width: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  count: { color: colors.ink, fontSize: 21, fontWeight: '800', lineHeight: 25 },
  countLabel: {
    color: colors.muted,
    fontSize: 8,
    fontWeight: '800',
    letterSpacing: 0.6,
  },
  action: { position: 'absolute', left: 18, right: 18, bottom: 18 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', gap: 10 },
  loading: { color: colors.muted, fontSize: 13 },
  errorState: {
    flex: 1,
    paddingHorizontal: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorTitle: {
    color: colors.ink,
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  errorCopy: {
    color: colors.muted,
    fontSize: 13,
    textAlign: 'center',
    marginTop: 8,
  },
  retryLoad: {
    color: colors.green,
    fontWeight: '700',
    marginTop: 16,
    padding: 8,
  },
});
