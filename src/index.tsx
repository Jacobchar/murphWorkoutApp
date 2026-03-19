import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';

import {StartingScreen, WorkoutScreen, HistoryScreen} from './screens';
import {StackParamList} from './navigation/types';

// #13: Navigator is typed with StackParamList so route names are type-checked
const Stack = createNativeStackNavigator<StackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="HomePage"
        screenOptions={{headerShown: false}}>
        <Stack.Screen name="HomePage" component={StartingScreen} />
        <Stack.Screen name="WorkoutPage" component={WorkoutScreen} />
        <Stack.Screen name="HistoryPage" component={HistoryScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
