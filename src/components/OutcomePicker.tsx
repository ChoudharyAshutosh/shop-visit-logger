import React from 'react';
import { Pressable, Text, View } from 'react-native';
import type { VisitOutcome } from '../types/visit';
import { OUTCOME_LABELS } from '../types/visit';
import { styles } from './OutcomePicker.styles';

const outcomes: VisitOutcome[] = ['sale', 'follow_up', 'no_order'];

export function OutcomePicker({
  value,
  onChange,
}: {
  value: VisitOutcome;
  onChange: (value: VisitOutcome) => void;
}) {
  return (
    <View style={styles.options}>
      {outcomes.map(outcome => (
        <Pressable
          accessibilityRole="radio"
          accessibilityState={{ selected: value === outcome }}
          key={outcome}
          onPress={() => onChange(outcome)}
          style={[styles.option, value === outcome && styles.selected]}
        >
          <Text
            style={[styles.label, value === outcome && styles.selectedLabel]}
          >
            {OUTCOME_LABELS[outcome]}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}
