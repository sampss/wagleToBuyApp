// src/components/Layout.tsx
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import screenTitleMap from '../utils/ScreenTitleMap';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children, darkMode, setDarkMode }) {
  const route = useRoute();

  return (
    <View style={styles.safeArea}>
      <Header
        title={screenTitleMap[route.name] || route.name} // custom title map
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onMenuPress={() => console.log('Hamburger pressed')}
      />

      <View style={styles.container}>{children}</View>

      {<Footer currentRoute={route.name} />
        }
    </View>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  container: { flex: 1 },
});