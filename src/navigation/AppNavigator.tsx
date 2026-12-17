import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TodayVisitsScreen } from '../screens/TodayVisitsScreen';
import { LogVisitScreen } from '../screens/LogVisitScreen';
import type { RootStackParamList } from './types';
import { colors } from '../theme';

const Stack = createNativeStackNavigator<RootStackParamList>();

export function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="TodayVisits"
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.ink,
        headerTitleStyle: { fontWeight: '700' },
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen
        name="TodayVisits"
        component={TodayVisitsScreen}
        options={{ title: 'Today’s visits' }}
      />
      <Stack.Screen
        name="LogVisit"
        component={LogVisitScreen}
        options={{ title: 'Log a visit', presentation: 'modal' }}
      />
    </Stack.Navigator>
  );
}
