import { StyleSheet } from 'react-native';
import { colors } from '../theme';

export const styles = StyleSheet.create({
  options: { gap: 9 },
  option: {
    minHeight: 48,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    paddingHorizontal: 15,
  },
  selected: { borderColor: colors.green, backgroundColor: colors.greenSoft },
  label: { color: colors.ink, fontSize: 14, fontWeight: '600' },
  selectedLabel: { color: colors.green, fontWeight: '700' },
});
