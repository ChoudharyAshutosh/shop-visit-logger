import React, { useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { OutcomePicker } from '../components/OutcomePicker';
import { PrimaryButton } from '../components/PrimaryButton';
import { useSaveVisit } from '../data/visitQueries';
import type { RootStackParamList } from '../navigation/types';
import type { VisitOutcome } from '../types/visit';
import { styles } from './LogVisitScreen.styles';

type Props = NativeStackScreenProps<RootStackParamList, 'LogVisit'>;

export function LogVisitScreen({ navigation }: Props) {
  const [shopName, setShopName] = useState('');
  const [outcome, setOutcome] = useState<VisitOutcome>('sale');
  const [note, setNote] = useState('');
  const [validationError, setValidationError] = useState('');
  const submitLock = useRef(false);
  const lastSubmitAt = useRef(0);
  const saveVisit = useSaveVisit();

  const handleSave = async () => {
    const now = Date.now();
    if (submitLock.current || now - lastSubmitAt.current < 600) return;
    lastSubmitAt.current = now;
    const cleanShopName = shopName.trim();
    if (!cleanShopName) {
      setValidationError('Enter the shop name to save this visit.');
      return;
    }

    submitLock.current = true;
    setValidationError('');
    try {
      await saveVisit.mutateAsync({
        shopName: cleanShopName,
        outcome,
        note: note.trim(),
      });
      navigation.goBack();
    } catch (error) {
      submitLock.current = false;
      setValidationError(
        error instanceof Error
          ? error.message
          : 'The visit could not be saved. Please try again.',
      );
    }
  };

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.intro}>
            Capture the important details while they’re fresh. Your visit is
            saved on this phone first.
          </Text>

          <View style={styles.field}>
            <Text style={styles.label}>
              Shop name <Text style={styles.required}>*</Text>
            </Text>
            <TextInput
              accessibilityLabel="Shop name"
              value={shopName}
              onChangeText={value => {
                setShopName(value);
                setValidationError('');
              }}
              placeholder="e.g. Sharma General Store"
              placeholderTextColor="#98a198"
              autoCapitalize="words"
              returnKeyType="next"
              maxLength={100}
              style={styles.input}
            />
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Visit outcome</Text>
            <OutcomePicker value={outcome} onChange={setOutcome} />
          </View>

          <View style={styles.field}>
            <View style={styles.noteHeading}>
              <Text style={styles.label}>Note</Text>
              <Text style={styles.optional}>OPTIONAL</Text>
            </View>
            <TextInput
              accessibilityLabel="Visit note"
              value={note}
              onChangeText={setNote}
              placeholder="Anything to remember for next time?"
              placeholderTextColor="#98a198"
              multiline
              maxLength={500}
              textAlignVertical="top"
              style={[styles.input, styles.noteInput]}
            />
            <Text style={styles.characterCount}>{note.length}/500</Text>
          </View>

          {validationError ? (
            <Text accessibilityRole="alert" style={styles.error}>
              {validationError}
            </Text>
          ) : null}

          <PrimaryButton
            label="Save visit"
            onPress={handleSave}
            loading={saveVisit.isPending}
          />
          <Text style={styles.localHint}>
            Saved locally before any sync attempt
          </Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
