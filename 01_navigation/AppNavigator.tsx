// src/navigation/AppNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { MD3Theme } from 'react-native-paper';

import PurchaseList from '../02_modules/screens/PurchaseList';
import Layout from '../02_modules/components/Layout';


type AppNavigatorProps = {
  darkMode: boolean;
  setDarkMode: React.Dispatch<React.SetStateAction<boolean>>;
  theme: MD3Theme;
};

const Stack = createNativeStackNavigator();

export default function AppNavigator({
  darkMode,
  setDarkMode,
  theme,
}: AppNavigatorProps) {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="Home"
        children={() => (
            <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
                <PurchaseList />
            </Layout>    
        )}
      />
    </Stack.Navigator>
  );
}