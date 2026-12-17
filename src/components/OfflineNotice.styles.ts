import { StyleSheet } from 'react-native';
import { colors } from '../theme';

export const styles = StyleSheet.create({
  notice: {
    backgroundColor: colors.amberSoft,
    paddingHorizontal: 18,
    paddingVertical: 10,
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  icon: { color: colors.amber, fontSize: 10 },
  text: { color: colors.amber, fontSize: 12, fontWeight: '600' },
});
