import { StyleSheet } from 'react-native';
import { colors } from '../theme';

export const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, paddingBottom: 38 },
  intro: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginBottom: 25,
  },
  field: { marginBottom: 23 },
  label: {
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 9,
  },
  required: { color: colors.red },
  input: {
    minHeight: 52,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 13,
    backgroundColor: colors.surface,
    color: colors.ink,
    fontSize: 15,
    paddingHorizontal: 14,
  },
  noteHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optional: {
    color: colors.muted,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 9,
  },
  noteInput: { height: 120, paddingTop: 13 },
  characterCount: {
    color: colors.muted,
    fontSize: 11,
    textAlign: 'right',
    marginTop: 5,
  },
  error: { color: colors.red, fontSize: 13, lineHeight: 18, marginBottom: 14 },
  localHint: {
    color: colors.muted,
    fontSize: 12,
    textAlign: 'center',
    marginTop: 12,
  },
});
